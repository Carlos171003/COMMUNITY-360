import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../db/schema";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env", override: false });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Falta configurar DATABASE_URL para conectar con Neon.");

const client = postgres(connectionString, { ssl: "require", max: 10, idle_timeout: 20, connect_timeout: 10 });
export const db = drizzle(client, { schema });
export { client };
export { sql } from "drizzle-orm";
