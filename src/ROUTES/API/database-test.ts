import { createFileRoute } from "@tanstack/react-router";
import { db, sql } from "@/lib/db";

export const Route = createFileRoute("/API/database-test")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const [result] = await db.select({ now: sql`now()` });
          return Response.json({
            conectado: true,
            mensaje: "Conexión exitosa con Neon",
            resultado: result,
          });
        } catch (error) {
          console.error(error);
          return Response.json(
            { conectado: false, mensaje: "Error al conectar con Neon" },
            { status: 500 },
          );
        }
      },
    },
  },
});
