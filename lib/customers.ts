import { pool } from "./db";
import type { Customer, CustomerInput, Note, Stats } from "./types";

export async function listCustomers(search?: string): Promise<Customer[]> {
  const term = search?.trim();
  if (term) {
    const { rows } = await pool.query<Customer>(
      `SELECT * FROM customers
       WHERE name ILIKE $1 OR email ILIKE $1 OR phone ILIKE $1 OR company ILIKE $1
       ORDER BY created_at DESC`,
      [`%${term}%`],
    );
    return rows;
  }
  const { rows } = await pool.query<Customer>("SELECT * FROM customers ORDER BY created_at DESC");
  return rows;
}

export async function getCustomer(id: number): Promise<Customer | null> {
  const { rows } = await pool.query<Customer>("SELECT * FROM customers WHERE id = $1", [id]);
  return rows[0] ?? null;
}

export async function createCustomer(input: CustomerInput): Promise<number> {
  const { rows } = await pool.query<{ id: number }>(
    `INSERT INTO customers (name, email, phone, company, status)
     VALUES ($1, $2, $3, $4, $5) RETURNING id`,
    [input.name, input.email, input.phone, input.company, input.status],
  );
  return rows[0].id;
}

export async function updateCustomer(id: number, input: CustomerInput): Promise<void> {
  await pool.query(
    `UPDATE customers SET name = $1, email = $2, phone = $3, company = $4, status = $5
     WHERE id = $6`,
    [input.name, input.email, input.phone, input.company, input.status, id],
  );
}

export async function deleteCustomer(id: number): Promise<void> {
  await pool.query("DELETE FROM customers WHERE id = $1", [id]);
}

export async function listNotes(customerId: number): Promise<Note[]> {
  const { rows } = await pool.query<Note>(
    "SELECT * FROM notes WHERE customer_id = $1 ORDER BY created_at DESC",
    [customerId],
  );
  return rows;
}

export async function addNote(customerId: number, content: string): Promise<void> {
  await pool.query("INSERT INTO notes (customer_id, content) VALUES ($1, $2)", [customerId, content]);
}

export async function deleteNote(id: number): Promise<void> {
  await pool.query("DELETE FROM notes WHERE id = $1", [id]);
}

export async function getStats(): Promise<Stats> {
  const { rows } = await pool.query<Stats>(
    `SELECT
       (SELECT count(*) FROM customers)::int                          AS total,
       (SELECT count(*) FROM customers WHERE status = 'aktif')::int    AS active,
       (SELECT count(*) FROM customers WHERE status = 'potansiyel')::int AS leads,
       (SELECT count(*) FROM notes)::int                              AS notes`,
  );
  return rows[0];
}

export async function recentCustomers(limit = 5): Promise<Customer[]> {
  const { rows } = await pool.query<Customer>(
    "SELECT * FROM customers ORDER BY created_at DESC LIMIT $1",
    [limit],
  );
  return rows;
}
