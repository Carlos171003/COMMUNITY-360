import { createFileRoute } from "@tanstack/react-router";
import { and, count, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { interacciones, usuarios } from "@/db/schema";
import { json, preflight, readJson, requireUser } from "@/lib/api-auth.server";
import { crearInteraccionSchema } from "@/lib/interaccion-schema";

function toApi(row: typeof interacciones.$inferSelect) {
  return {
    id_interaccion: row.idInteraccion,
    id_usuario: row.idUsuario,
    timestamp: row.timestamp.toISOString(),
    canal: row.canal,
    tipo: row.tipo,
    texto: row.texto,
    tema: row.tema,
    sentimiento: row.sentimiento == null ? null : Number(row.sentimiento),
    idioma: row.idioma,
    pais: row.pais,
    estado: row.estado,
    ciudad: row.ciudad,
    dispositivo: row.dispositivo,
    longitud_texto: row.longitudTexto,
    reacciones_recibidas: row.reaccionesRecibidas,
    etiquetas: row.etiquetas,
  };
}

export const Route = createFileRoute("/API/PUBLIC/INTERACCIONES/")({
  server: {
    handlers: {
      OPTIONS: preflight,
      GET: async ({ request }) => {
        const auth = await requireUser(request);
        if ("error" in auth) return auth.error;
        const url = new URL(request.url);
        const limit = Math.min(Math.max(Number(url.searchParams.get("limit") ?? 50) || 50, 1), 1000);
        const offset = Math.max(Number(url.searchParams.get("offset") ?? 0) || 0, 0);
        const filters = [
          url.searchParams.get("canal") ? eq(interacciones.canal, url.searchParams.get("canal")!) : undefined,
          url.searchParams.get("tipo") ? eq(interacciones.tipo, url.searchParams.get("tipo")!) : undefined,
          url.searchParams.get("tema") ? eq(interacciones.tema, url.searchParams.get("tema")!) : undefined,
          url.searchParams.get("id_usuario") ? eq(interacciones.idUsuario, url.searchParams.get("id_usuario")!) : undefined,
        ].filter((condition): condition is NonNullable<typeof condition> => condition !== undefined);

        try {
          const [rows, totals, channels, types] = await Promise.all([
            db.select().from(interacciones).where(filters.length ? and(...filters) : undefined)
              .orderBy(desc(interacciones.timestamp)).limit(limit).offset(offset),
            db.select({ total: count() }).from(interacciones).where(filters.length ? and(...filters) : undefined),
            db.selectDistinct({ value: interacciones.canal }).from(interacciones).orderBy(interacciones.canal),
            db.selectDistinct({ value: interacciones.tipo }).from(interacciones).orderBy(interacciones.tipo),
          ]);
          return json({
            total: totals[0]?.total ?? 0,
            limit,
            offset,
            filtros: { canales: channels.map(({ value }) => value), tipos: types.map(({ value }) => value) },
            datos: rows.map(toApi),
          });
        } catch (error) {
          console.error("Neon interactions query failed", error);
          return json({ error: "No se pudieron consultar las interacciones de Neon." }, 503);
        }
      },
      POST: async ({ request }) => {
        const auth = await requireUser(request);
        if ("error" in auth) return auth.error;
        const parsed = crearInteraccionSchema.safeParse(await readJson(request));
        if (!parsed.success) return json({ error: "Datos inválidos", detalles: parsed.error.flatten() }, 400);

        try {
          const [user] = await db.select({ id: usuarios.idUsuario }).from(usuarios)
            .where(eq(usuarios.idUsuario, parsed.data.id_usuario)).limit(1);
          if (!user) return json({ error: `El usuario ${parsed.data.id_usuario} no existe` }, 422);

          const [row] = await db.insert(interacciones).values({
            idInteraccion: parsed.data.id_interaccion,
            idUsuario: parsed.data.id_usuario,
            timestamp: parsed.data.timestamp ? new Date(parsed.data.timestamp) : undefined,
            canal: parsed.data.canal,
            tipo: parsed.data.tipo,
            texto: parsed.data.texto,
            tema: parsed.data.tema,
            sentimiento: parsed.data.sentimiento?.toString(),
            idioma: parsed.data.idioma,
            pais: parsed.data.pais,
            estado: parsed.data.estado,
            ciudad: parsed.data.ciudad,
            dispositivo: parsed.data.dispositivo,
            longitudTexto: parsed.data.texto?.length,
            reaccionesRecibidas: parsed.data.reacciones_recibidas,
            etiquetas: parsed.data.etiquetas ?? undefined,
          }).returning();
          return json(toApi(row!), 201);
        } catch (error) {
          console.error("Neon interaction insert failed", error);
          return json({ error: "No se pudo guardar la interacción en Neon." }, 500);
        }
      },
    },
  },
});
