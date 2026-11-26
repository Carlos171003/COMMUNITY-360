import { createFileRoute } from "@tanstack/react-router";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { interacciones, usuarios } from "@/db/schema";
import { json, preflight, readJson, requireUser } from "@/lib/api-auth.server";
import { actualizarInteraccionSchema } from "@/lib/interaccion-schema";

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

async function update(request: Request, id: string) {
  const auth = await requireUser(request);
  if ("error" in auth) return auth.error;
  const parsed = actualizarInteraccionSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: "Datos inválidos", detalles: parsed.error.flatten() }, 400);

  try {
    if (parsed.data.id_usuario) {
      const [user] = await db.select({ id: usuarios.idUsuario }).from(usuarios)
        .where(eq(usuarios.idUsuario, parsed.data.id_usuario)).limit(1);
      if (!user) return json({ error: `El usuario ${parsed.data.id_usuario} no existe` }, 422);
    }
    const patch = {
      idUsuario: parsed.data.id_usuario,
      timestamp: parsed.data.timestamp ? new Date(parsed.data.timestamp) : undefined,
      canal: parsed.data.canal,
      tipo: parsed.data.tipo,
      texto: parsed.data.texto,
      tema: parsed.data.tema,
      sentimiento: parsed.data.sentimiento === undefined ? undefined : parsed.data.sentimiento?.toString() ?? null,
      idioma: parsed.data.idioma,
      pais: parsed.data.pais,
      estado: parsed.data.estado,
      ciudad: parsed.data.ciudad,
      dispositivo: parsed.data.dispositivo,
      longitudTexto: parsed.data.texto?.length,
      reaccionesRecibidas: parsed.data.reacciones_recibidas,
      etiquetas: parsed.data.etiquetas === undefined ? undefined : parsed.data.etiquetas,
    };
    const values = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
    const [row] = await db.update(interacciones).set(values).where(eq(interacciones.idInteraccion, id)).returning();
    if (!row) return json({ error: "Interacción no encontrada" }, 404);
    return json(toApi(row));
  } catch (error) {
    console.error("Neon interaction update failed", error);
    return json({ error: "No se pudo actualizar la interacción en Neon." }, 500);
  }
}

export const Route = createFileRoute("/API/PUBLIC/INTERACCIONES/$id")({
  server: {
    handlers: {
      OPTIONS: preflight,
      GET: async ({ request, params }) => {
        const auth = await requireUser(request);
        if ("error" in auth) return auth.error;
        try {
          const [row] = await db.select().from(interacciones).where(eq(interacciones.idInteraccion, params.id)).limit(1);
          return row ? json(toApi(row)) : json({ error: "Interacción no encontrada" }, 404);
        } catch (error) {
          console.error("Neon interaction lookup failed", error);
          return json({ error: "No se pudo consultar la interacción en Neon." }, 503);
        }
      },
      PUT: ({ request, params }) => update(request, params.id),
      PATCH: ({ request, params }) => update(request, params.id),
      DELETE: async ({ request, params }) => {
        const auth = await requireUser(request);
        if ("error" in auth) return auth.error;
        try {
          const [row] = await db.delete(interacciones).where(eq(interacciones.idInteraccion, params.id)).returning();
          return row ? json({ eliminado: toApi(row) }) : json({ error: "Interacción no encontrada" }, 404);
        } catch (error) {
          console.error("Neon interaction delete failed", error);
          return json({ error: "No se pudo eliminar la interacción de Neon." }, 500);
        }
      },
    },
  },
});
