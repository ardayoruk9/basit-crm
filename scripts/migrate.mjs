// db/schema.sql dosyasını DATABASE_URL'deki veritabanına uygular.
import { readFile } from "node:fs/promises";
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("HATA: DATABASE_URL tanımlı değil.");
  process.exit(1);
}

const sql = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
const client = new pg.Client({ connectionString: url });

await client.connect();
try {
  await client.query(sql);
  console.log("Veritabanı şeması hazır.");
} finally {
  await client.end();
}
