require('dotenv').config();
const postgres = require('postgres').default;
const client = postgres(process.env.DATABASE_URL,{ssl:'require'});
(async () => {
  try {
    const dbNameRes = await client`SELECT current_database();`;
    console.log('Current DB:', dbNameRes[0].current_database);
    const tablesRes = await client`SELECT tablename FROM pg_catalog.pg_tables WHERE schemaname='public' ORDER BY tablename;`;
    console.log('Tables:', tablesRes.map(r=>r.tablename).join(', '));
    const usuariosRes = await client`SELECT column_name, data_type FROM information_schema.columns WHERE table_schema='public' AND table_name='usuarios';`;
    console.log('usuarios columns:', usuariosRes);
  } catch (e) {
    console.error('Error:', e.message);
  } finally {
    await client.end();
  }
})();
