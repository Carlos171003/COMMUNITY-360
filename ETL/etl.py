"""COMMUNITY 360 - Proceso ETL reproducible.
Uso: python ETL/etl.py
Entrada : DATA/RAW/*.csv
Salida  : DATA/CLEAN/*.csv, DATA/CLEAN/cuarentena_interacciones.csv,
          DATA/CLEAN/bitacora.json, ETL/seed.sql
"""
import json, re, unicodedata
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RAW, OUT = ROOT / "DATA/RAW", ROOT / "DATA/CLEAN"
OUT.mkdir(parents=True, exist_ok=True)
GEO_U = ["pais", "estado", "ciudad", "latitud", "longitud", "zona_horaria"]
GEO_I = ["pais", "estado", "ciudad"]
log = []

def read(name):
    path = RAW / name
    if not path.exists():
        path = RAW / f"{Path(name).stem} (1){Path(name).suffix}"
    return pd.read_csv(path, dtype=str, encoding="utf-8-sig", keep_default_na=False)

def blank_to_none(df):
    return df.apply(lambda s: s.map(lambda v: None if v is None or str(v).strip().lower() in ("", "nan", "null", "none", "n/a", "-") else str(v).strip()))

def quality(df):
    return {"filas": int(len(df)), "duplicados_id": int(df.iloc[:, 0].duplicated().sum()),
            "duplicados_exactos": int(df.duplicated().sum()), "nulos": {c: int(v) for c, v in df.isna().sum().items() if v}}

def to_int(s, lo=0, hi=None):
    n = pd.to_numeric(s, errors="coerce")
    bad = n.isna() & s.notna() | (n < lo) | ((n > hi) if hi is not None else False)
    return n.where(~bad).astype("Int64"), int(bad.sum())

# ---------------- USUARIOS ----------------
u = blank_to_none(read("comunidad_virtual_usuarios.csv"))
u_before = quality(u)
u = u.drop_duplicates().drop_duplicates(subset="id_usuario", keep="last")
u = u[u.id_usuario.str.match(r"^U\d{6}$", na=False)]
for c in ["fecha_ingreso", "ultima_actividad"]:
    u[c] = pd.to_datetime(u[c], format="%d/%m/%Y", errors="coerce").dt.strftime("%Y-%m-%d")
u["es_artista"] = u.es_artista.map({"1": True, "0": False})
u["consentimiento_datos"] = u.consentimiento_datos.str.lower().map({"si": True, "sí": True, "no": False})
invalid = {}
for c, hi in [("mensajes_30d", 5000), ("reacciones_30d", 1999), ("eventos_asistidos", 100), ("comisiones_compradas", 100)]:
    u[c], invalid[c] = to_int(u[c], 0, hi)   # 2026 en reacciones_30d = año filtrado por error de captura
for c in ["latitud", "longitud", "sentimiento_promedio"]:
    u[c] = pd.to_numeric(u[c], errors="coerce")
u.loc[(u.sentimiento_promedio < -1) | (u.sentimiento_promedio > 1), "sentimiento_promedio"] = None
u["estatus"] = u.estatus.str.lower().str.strip()
no_consent = u.consentimiento_datos == False
u.loc[no_consent, GEO_U] = None
consent = dict(zip(u.id_usuario, u.consentimiento_datos))
u.to_csv(OUT / "usuarios_limpios.csv", index=False)
log.append({"etapa": "usuarios", "archivo": "comunidad_virtual_usuarios.csv", "recibidos": u_before["filas"],
            "aceptados": int(len(u)), "transformados": int(len(u)), "rechazados": u_before["filas"] - int(len(u)),
            "detalle": {"antes": u_before, "despues": quality(u), "valores_invalidos_a_nulo": invalid,
                        "anonimizados_sin_consentimiento": int(no_consent.sum()),
                        "fechas_estandarizadas": "DD/MM/AAAA -> ISO 8601"}})

# ---------------- INTERACCIONES ----------------
i = blank_to_none(read("comunidad_virtual_1000_interacciones.csv"))
i_before = quality(i)
i = i.drop_duplicates().drop_duplicates(subset="id_interaccion", keep="last")
i["timestamp"] = pd.to_datetime(i.timestamp, utc=True, errors="coerce").dt.strftime("%Y-%m-%dT%H:%M:%SZ")
i["sentimiento"] = pd.to_numeric(i.sentimiento, errors="coerce")
i.loc[(i.sentimiento < -1) | (i.sentimiento > 1), "sentimiento"] = None
i["longitud_texto"], _ = to_int(i.longitud_texto)
i["reacciones_recibidas"], _ = to_int(i.reacciones_recibidas)
i["tipo"] = i.tipo.str.lower(); i["tema"] = i.tema.str.lower(); i["idioma"] = i.idioma.str.lower()
i["etiquetas"] = i.etiquetas.map(lambda v: "|".join(sorted({t.strip().lower() for t in v.split("|") if t.strip()})) if isinstance(v, str) and v else None)
reasons = pd.Series(None, index=i.index, dtype=object)
reasons[i.timestamp.isna()] = "timestamp_invalido"
reasons[~i.id_usuario.isin(consent.keys())] = "usuario_inexistente"
q = i[reasons.notna()].copy(); q["motivo"] = reasons[reasons.notna()]
ok = i[reasons.isna()].copy()
nc = ok.id_usuario.map(consent) == False
ok.loc[nc, GEO_I] = None
# Las interacciones en cuarentena tampoco conservan ubicación (no hay consentimiento verificable)
q[GEO_I] = None
ok.to_csv(OUT / "interacciones_limpias.csv", index=False)
q.to_csv(OUT / "cuarentena_interacciones.csv", index=False)
log.append({"etapa": "interacciones", "archivo": "comunidad_virtual_1000_interacciones.csv", "recibidos": i_before["filas"],
            "aceptados": int(len(ok)), "transformados": int(len(ok)), "rechazados": int(len(q)),
            "detalle": {"antes": i_before, "despues": quality(ok), "motivos_cuarentena": q.motivo.value_counts().to_dict(),
                        "anonimizadas_sin_consentimiento": int(nc.sum())}})
(OUT / "bitacora.json").write_text(json.dumps(log, ensure_ascii=False, indent=2, default=str))

# ---------------- SQL de carga ----------------
def lit(v):
    if v is None or (isinstance(v, float) and pd.isna(v)) or v is pd.NA: return "NULL"
    if isinstance(v, bool): return "true" if v else "false"
    if isinstance(v, (int, float)) or type(v).__name__.startswith(("int", "float")): return str(v)
    return "'" + str(v).replace("'", "''") + "'"
def arr(v): return "NULL" if not v else "ARRAY[" + ",".join(lit(x) for x in v.split("|")) + "]::text[]"
UC = ["id_usuario","alias","fecha_ingreso","pais","estado","ciudad","latitud","longitud","zona_horaria","rango_edad","especie_fursona","interes_principal","plataforma_principal","es_artista","mensajes_30d","reacciones_30d","eventos_asistidos","comisiones_compradas","sentimiento_promedio","ultima_actividad","estatus","consentimiento_datos"]
IC = ["id_interaccion","id_usuario","timestamp","canal","tipo","texto","tema","sentimiento","idioma","pais","estado","ciudad","dispositivo","longitud_texto","reacciones_recibidas"]
def rows(df, cols, extra=None):
    out = []
    for r in df.astype(object).where(df.notna(), None).itertuples(index=False):
        d = r._asdict(); vals = [lit(d[c]) for c in cols]
        if extra: vals += extra(d)
        out.append("(" + ",".join(vals) + ")")
    return ",\n".join(out)
sql = ["-- Generado por etl/etl.py", f"INSERT INTO public.usuarios ({','.join(UC)}) VALUES\n{rows(u, UC)};",
       f"INSERT INTO public.interacciones ({','.join(IC)},etiquetas) VALUES\n{rows(ok, IC, lambda d: [arr(d['etiquetas'])])};",
       f"INSERT INTO public.interacciones_cuarentena ({','.join(IC)},etiquetas,motivo) VALUES\n{rows(q, IC, lambda d: [arr(d['etiquetas']), lit(d['motivo'])])};"]
for e in log:
    sql.append(f"INSERT INTO public.etl_bitacora (etapa,archivo,recibidos,aceptados,transformados,rechazados,detalle) VALUES ({lit(e['etapa'])},{lit(e['archivo'])},{e['recibidos']},{e['aceptados']},{e['transformados']},{e['rechazados']},{lit(json.dumps(e['detalle'], ensure_ascii=False, default=str))}::jsonb);")
(ROOT / "ETL/seed.sql").write_text("\n".join(sql))
print(json.dumps([{k: v for k, v in e.items() if k != "detalle"} for e in log], ensure_ascii=False))
print(json.dumps(log[0]["detalle"]["valores_invalidos_a_nulo"]), log[1]["detalle"]["motivos_cuarentena"])
