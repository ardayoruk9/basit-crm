// Tarayıcı ve sunucu tarafında ortak kullanılan tipler (pg içermez).

export const STATUSES = ["potansiyel", "aktif", "pasif"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABELS: Record<Status, string> = {
  potansiyel: "Potansiyel",
  aktif: "Aktif",
  pasif: "Pasif",
};

export type Customer = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: Status;
  created_at: Date;
};

export type CustomerInput = Omit<Customer, "id" | "created_at">;

export type Note = {
  id: number;
  customer_id: number;
  content: string;
  created_at: Date;
};

export type Stats = {
  total: number;
  active: number;
  leads: number;
  notes: number;
};

/** URL'deki id'yi güvenli şekilde sayıya çevirir; geçersizse null. */
export function parseId(value: string): number | null {
  if (!/^\d+$/.test(value)) return null;
  const id = Number(value);
  return id > 0 && id <= 2147483647 ? id : null;
}
