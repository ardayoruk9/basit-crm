-- Basit CRM veritabanı şeması
-- Tekrar tekrar çalıştırılabilir (IF NOT EXISTS), veri silmez.

CREATE TABLE IF NOT EXISTS customers (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT,
  phone       TEXT,
  company     TEXT,
  status      TEXT NOT NULL DEFAULT 'potansiyel'
              CHECK (status IN ('potansiyel', 'aktif', 'pasif')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notes (
  id           SERIAL PRIMARY KEY,
  customer_id  INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  content      TEXT NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS notes_customer_id_idx ON notes (customer_id);
