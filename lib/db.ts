import { Pool } from "pg";

// Geliştirme sırasında her kayıtta yeni bağlantı havuzu açılmasın diye global'de tutuyoruz.
const globalForPg = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  });

if (process.env.NODE_ENV !== "production") globalForPg.pgPool = pool;
