require('dotenv/config');
const postgres = require('postgres');
const sql = postgres(process.env.DATABASE_URL, { ssl: 'require' });
(async () => {
  const rows = await sql`SELECT column_name, data_type, is_nullable, column_default
    FROM information_schema.columns
    WHERE table_name = 'usuarios'
    ORDER BY ordinal_position`;
  console.log(JSON.stringify(rows, null, 2));
  await sql.end();
})();
