import dotenv from "dotenv";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env", override: false });

const configuredUrl = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!configuredUrl) throw new Error("Falta configurar DATABASE_URL para Neon.");
const migrationUrl = process.env.DATABASE_URL_UNPOOLED ?? configuredUrl.replace("-pooler.", ".");
const client = postgres(migrationUrl, { ssl: "require", max: 1, connect_timeout: 15 });

try {
  await migrate(drizzle(client), { migrationsFolder: "./drizzle/migrations" });
  console.log("Esquema de Neon actualizado.");
} finally {
  await client.end();
}
