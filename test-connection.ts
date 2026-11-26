import { db, sql } from "./src/lib/db.ts";

async function main() {
  try {
    const result = await db.execute(sql`SELECT 1`);
    console.log("✅ Conexión exitosa – resultado:", result);
  } catch (err) {
    console.error("❌ Error al conectar a Neon:", err);
    process.exit(1);
  } finally {
    // cerrar cliente si el driver lo permite
    if (typeof (db as any).$client?.end === "function") {
      await (db as any).$client.end();
    }
  }
}

main();
