import dotenv from "dotenv";
import postgres from "postgres";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env", override: false });
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL no configurada");

const client = postgres(process.env.DATABASE_URL, { ssl: "require", max: 1, connect_timeout: 10 });
try {
  const [{ database }] = await client.unsafe("select current_database() as database");
  const tables = await client.unsafe(
    "select table_name from information_schema.tables where table_schema = 'public' and table_type = 'BASE TABLE' order by table_name",
  );
  const counts = [];
  for (const { table_name } of tables) {
    const identifier = `\"${table_name.replaceAll('"', '\"\"')}\"`;
    const [{ count }] = await client.unsafe(`select count(*)::int as count from public.${identifier}`);
    counts.push({ table: table_name, rows: count });
  }
  console.log(JSON.stringify({ database, tables: counts }));
} finally {
  await client.end();
}
