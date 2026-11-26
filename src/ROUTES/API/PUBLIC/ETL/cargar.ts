import { createFileRoute } from "@tanstack/react-router";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { etlBitacora, interacciones, interaccionesCuarentena, usuarios } from "@/db/schema";
import { json, preflight, readJson, requireUser } from "@/lib/api-auth.server";

type Row = Record<string, unknown>;
type Payload = { usuarios: Row[]; interacciones: Row[]; cuarentena?: Row[]; bitacora?: Row[] };

const stringOrNull = (value: unknown) => value == null || value === "" ? null : String(value);
const numberOrNull = (value: unknown) => value == null || value === "" ? null : Number(value);
const dateOrNull = (value: unknown) => value == null || value === "" ? null : new Date(String(value));
const booleanOrNull = (value: unknown) => value == null || value === "" ? null : value === true || value === "true" || value === "True";
const excluded = (column: string) => sql.raw(`excluded.${column}`);

function mapUser(row: Row) {
  return {
    idUsuario: String(row.id_usuario ?? ""),
    alias: String(row.alias ?? ""),
    fechaIngreso: stringOrNull(row.fecha_ingreso),
    pais: stringOrNull(row.pais),
    estado: stringOrNull(row.estado),
    ciudad: stringOrNull(row.ciudad),
    latitud: numberOrNull(row.latitud),
    longitud: numberOrNull(row.longitud),
    zonaHoraria: stringOrNull(row.zona_horaria),
    rangoEdad: stringOrNull(row.rango_edad),
    especieFursona: stringOrNull(row.especie_fursona),
    interesPrincipal: stringOrNull(row.interes_principal),
    plataformaPrincipal: stringOrNull(row.plataforma_principal),
    esArtista: booleanOrNull(row.es_artista),
    mensajes30d: numberOrNull(row.mensajes_30d),
    reacciones30d: numberOrNull(row.reacciones_30d),
    eventosAsistidos: numberOrNull(row.eventos_asistidos),
    comisionesCompradas: numberOrNull(row.comisiones_compradas),
    sentimientoPromedio: numberOrNull(row.sentimiento_promedio)?.toString() ?? null,
    ultimaActividad: stringOrNull(row.ultima_actividad),
    estatus: stringOrNull(row.estatus),
    consentimientoDatos: booleanOrNull(row.consentimiento_datos) ?? false,
  };
}

function mapInteraction(row: Row) {
  return {
    idInteraccion: String(row.id_interaccion ?? ""),
    idUsuario: String(row.id_usuario ?? ""),
    timestamp: dateOrNull(row.timestamp) ?? new Date(),
    canal: String(row.canal ?? ""),
    tipo: String(row.tipo ?? ""),
    texto: stringOrNull(row.texto),
    tema: String(row.tema ?? ""),
    sentimiento: numberOrNull(row.sentimiento)?.toString() ?? null,
    idioma: stringOrNull(row.idioma),
    pais: stringOrNull(row.pais),
    estado: stringOrNull(row.estado),
    ciudad: stringOrNull(row.ciudad),
    dispositivo: stringOrNull(row.dispositivo),
    longitudTexto: numberOrNull(row.longitud_texto),
    reaccionesRecibidas: numberOrNull(row.reacciones_recibidas),
    etiquetas: Array.isArray(row.etiquetas) ? row.etiquetas.map(String) : null,
  };
}

function mapQuarantine(row: Row) {
  return {
    ...mapInteraction(row),
    idUsuario: stringOrNull(row.id_usuario),
    timestamp: dateOrNull(row.timestamp),
    motivo: String(row.motivo ?? "registro en cuarentena"),
  };
}

export const Route = createFileRoute("/API/PUBLIC/ETL/cargar")({
  server: {
    handlers: {
      OPTIONS: preflight,
      POST: async ({ request }) => {
        const auth = await requireUser(request);
        if ("error" in auth) return auth.error;
        const body = await readJson(request) as Payload | undefined;
        if (!body || !Array.isArray(body.usuarios) || !Array.isArray(body.interacciones)) {
          return json({ error: "Formato inválido: se esperan listas de usuarios e interacciones." }, 400);
        }

        try {
          const userRows = body.usuarios.map(mapUser);
          const interactionRows = body.interacciones.map(mapInteraction);
          const quarantineRows = (body.cuarentena ?? []).map(mapQuarantine);
          await db.transaction(async (tx) => {
            for (let start = 0; start < userRows.length; start += 500) {
              const batch = userRows.slice(start, start + 500);
              if (!batch.length) continue;
              await tx.insert(usuarios).values(batch).onConflictDoUpdate({
                target: usuarios.idUsuario,
                set: {
                  alias: excluded("alias"),
                  fechaIngreso: excluded("fecha_ingreso"),
                  pais: excluded("pais"),
                  estado: excluded("estado"),
                  ciudad: excluded("ciudad"),
                  latitud: excluded("latitud"),
                  longitud: excluded("longitud"),
                  zonaHoraria: excluded("zona_horaria"),
                  rangoEdad: excluded("rango_edad"),
                  especieFursona: excluded("especie_fursona"),
                  interesPrincipal: excluded("interes_principal"),
                  plataformaPrincipal: excluded("plataforma_principal"),
                  esArtista: excluded("es_artista"),
                  mensajes30d: excluded("mensajes_30d"),
                  reacciones30d: excluded("reacciones_30d"),
                  eventosAsistidos: excluded("eventos_asistidos"),
                  comisionesCompradas: excluded("comisiones_compradas"),
                  sentimientoPromedio: excluded("sentimiento_promedio"),
                  ultimaActividad: excluded("ultima_actividad"),
                  estatus: excluded("estatus"),
                  consentimientoDatos: excluded("consentimiento_datos"),
                },
              });
            }
            for (let start = 0; start < interactionRows.length; start += 500) {
              const batch = interactionRows.slice(start, start + 500);
              if (!batch.length) continue;
              await tx.insert(interacciones).values(batch).onConflictDoUpdate({
                target: interacciones.idInteraccion,
                set: {
                  idUsuario: excluded("id_usuario"),
                  timestamp: excluded("timestamp"),
                  canal: excluded("canal"),
                  tipo: excluded("tipo"),
                  texto: excluded("texto"),
                  tema: excluded("tema"),
                  sentimiento: excluded("sentimiento"),
                  idioma: excluded("idioma"),
                  pais: excluded("pais"),
                  estado: excluded("estado"),
                  ciudad: excluded("ciudad"),
                  dispositivo: excluded("dispositivo"),
                  longitudTexto: excluded("longitud_texto"),
                  reaccionesRecibidas: excluded("reacciones_recibidas"),
                  etiquetas: excluded("etiquetas"),
                },
              });
            }
            for (let start = 0; start < quarantineRows.length; start += 500) {
              const batch = quarantineRows.slice(start, start + 500);
              if (!batch.length) continue;
              await tx.insert(interaccionesCuarentena).values(batch).onConflictDoUpdate({
                target: interaccionesCuarentena.idInteraccion,
                set: { motivo: excluded("motivo") },
              });
            }
            if (body.bitacora?.length) {
              await tx.insert(etlBitacora).values(body.bitacora.map((row) => ({
                etapa: String(row.etapa ?? "etl"),
                archivo: stringOrNull(row.archivo),
                recibidos: numberOrNull(row.recibidos),
                aceptados: numberOrNull(row.aceptados),
                transformados: numberOrNull(row.transformados),
                rechazados: numberOrNull(row.rechazados),
                detalle: row.detalle ?? null,
              })));
            }
          });
          return json({ cargados: {
            usuarios: userRows.length,
            interacciones: interactionRows.length,
            cuarentena: quarantineRows.length,
          } }, 201);
        } catch (error) {
          console.error("Neon ETL load failed", error);
          return json({ error: "No se pudo cargar el conjunto depurado en Neon." }, 500);
        }
      },
    },
  },
});
