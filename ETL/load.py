"""Carga archivos depurados a Neon a través del endpoint protegido.
Uso: API_URL=http://localhost:9090 TOKEN=<token-Neon-Auth> python ETL/load.py
"""
import json, os, math
from pathlib import Path
import pandas as pd, requests

ROOT = Path(__file__).resolve().parent.parent / "DATA/CLEAN"
API = os.environ.get("API_URL", "http://localhost:9090").rstrip("/")
token = os.environ.get("TOKEN")
if not token:
    raise SystemExit("Falta TOKEN: inicia sesión con Neon Auth y pasa el accessToken de la sesión.")

INT = {"mensajes_30d", "reacciones_30d", "eventos_asistidos", "comisiones_compradas", "longitud_texto", "reacciones_recibidas"}
def records(name, drop=()):
    df = pd.read_csv(ROOT / name, dtype=str, keep_default_na=False)
    out = []
    for r in df.to_dict("records"):
        d = {}
        for k, v in r.items():
            if k in drop: continue
            if v == "": d[k] = None
            elif k in INT: d[k] = int(float(v))
            elif k in {"latitud", "longitud", "sentimiento", "sentimiento_promedio"}: d[k] = float(v)
            elif k in {"es_artista", "consentimiento_datos"}: d[k] = v == "True"
            elif k == "etiquetas": d[k] = v.split("|")
            else: d[k] = v
        out.append(d)
    return out

bit = json.loads((ROOT / "bitacora.json").read_text())
payload = {"usuarios": records("usuarios_limpios.csv"), "interacciones": records("interacciones_limpias.csv"),
           "cuarentena": records("cuarentena_interacciones.csv"), "bitacora": bit}
r = requests.post(f"{API}/API/PUBLIC/ETL/cargar", json=payload, headers={"Authorization": f"Bearer {token}"}, timeout=120)
print(r.status_code, r.text[:500])
