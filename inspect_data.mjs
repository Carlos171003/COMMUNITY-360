import 'dotenv/config';
import { db } from './src/lib/db.js';
import { usuarios } from './src/db/schema.js';
(async () => {
  const rows = await db.select().from(usuarios).limit(5);
  console.log('Rows sample:', JSON.stringify(rows, null, 2));
  const count = await db.select({cnt: db.count()}).from(usuarios);
  console.log('Count:', JSON.stringify(count, null, 2));
})();
