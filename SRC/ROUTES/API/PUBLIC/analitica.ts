import { createFileRoute } from "@tanstack/react-router";
import { count, desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { etlBitacora, interaccionesCuarentena, usuarios } from "@/db/schema";
import { json, preflight, requireUser } from "@/lib/api-auth.server";
import { analisisHistorico, type UsuarioResumen } from "@/lib/analytics";

export const Route = createFileRoute("/API/PUBLIC/analitica")({
  server: {
    handlers: {
      OPTIONS: preflight,
      GET: async ({ request }) => {
        const auth = await requireUser(request);
        if ("error" in auth) return auth.error;

        try {
          const rows = await db.select({
            id_usuario: usuarios.idUsuario,
            alias: usuarios.alias,
            estado: usuarios.estado,
            pais: usuarios.pais,
            rango_edad: usuarios.rangoEdad,
            interes_principal: usuarios.interesPrincipal,
            plataforma_principal: usuarios.plataformaPrincipal,
            es_artista: usuarios.esArtista,
            mensajes_30d: usuarios.mensajes30d,
            eventos_asistidos: usuarios.eventosAsistidos,
            sentimiento_promedio: usuarios.sentimientoPromedio,
            ultima_actividad: usuarios.ultimaActividad,
            estatus: usuarios.estatus,
            consentimiento_datos: usuarios.consentimientoDatos,
          }).from(usuarios).orderBy(usuarios.idUsuario);
          const [bitacora, cuarentena, quarantineCount] = await Promise.all([
            db.select().from(etlBitacora).orderBy(desc(etlBitacora.id)).limit(10),
            db.select({ id_interaccion: interaccionesCuarentena.idInteraccion, motivo: interaccionesCuarentena.motivo, createdAt: interaccionesCuarentena.createdAt }).from(interaccionesCuarentena).orderBy(desc(interaccionesCuarentena.createdAt)).limit(50),
            db.select({ total: count() }).from(interaccionesCuarentena),
          ]);

          const resumen: UsuarioResumen[] = rows.map((row) => ({
            ...row,
            sentimiento_promedio: row.sentimiento_promedio == null ? null : Number(row.sentimiento_promedio),
            ultima_actividad: row.ultima_actividad,
          }));
          const usuariosDashboard = resumen.map(({ estado: _estado, pais: _pais, ...user }) => user);
          return json({ ...analisisHistorico(resumen), usuarios: usuariosDashboard, bitacora, cuarentena, cuarentena_total: quarantineCount[0]?.total ?? 0 });
        } catch (error) {
          console.error("Neon analytics query failed", error);
          return json({ error: "No se pudo consultar el resumen histórico de Neon." }, 503);
        }
      },
    },
  },
});
