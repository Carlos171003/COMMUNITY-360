import 'dotenv/config';
import postgres from 'postgres';
const sql = postgres(process.env.DATABASE_URL, { ssl: 'require' });
(async () => {
  try {
    const cols = await sql`SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'usuarios'
      ORDER BY ordinal_position`;
    console.log('Schema columns:', JSON.stringify(cols, null, 2));
    const countRes = await sql`SELECT COUNT(*) AS total FROM usuarios`;
    console.log('Total rows:', JSON.stringify(countRes, null, 2));
  } catch (e) {
    console.error('Error executing query:', e);
  } finally {
    await sql.end();
  }
})();
