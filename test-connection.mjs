import "dotenv/config";
import postgres from "postgres";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("⚠️ DATABASE_URL no está configurada en .env");
  process.exit(1);
}

// cliente con SSL requerido por Neon
const client = postgres(DATABASE_URL, { ssl: "require" });

(async () => {
  try {
    const result = await client`SELECT 1 AS resultado`;
    console.log("✅ Conexión exitosa – resultado:", result);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error al conectar a Neon:", err);
    process.exit(1);
  } finally {
    if (typeof client.end === "function") {
      await client.end();
    }
  }
})();
