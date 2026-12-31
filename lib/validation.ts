import { STATUSES, type CustomerInput, type Status } from "./types";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+()\-\s]{7,20}$/;

function text(raw: Record<string, unknown>, key: string): string {
  const value = raw[key];
  return typeof value === "string" ? value.trim() : "";
}

export function parseCustomerInput(raw: Record<string, unknown>): Result<CustomerInput> {
  const name = text(raw, "name");
  const email = text(raw, "email");
  const phone = text(raw, "phone");
  const company = text(raw, "company");
  const status = text(raw, "status") || "potansiyel";

  if (!name) return { ok: false, error: "İsim zorunlu." };
  if (name.length > 100) return { ok: false, error: "İsim en fazla 100 karakter olabilir." };
  if (email && !EMAIL_RE.test(email)) return { ok: false, error: "Geçerli bir e-posta adresi gir." };
  if (phone && !PHONE_RE.test(phone)) return { ok: false, error: "Telefon numarası geçersiz." };
  if (company.length > 100) return { ok: false, error: "Şirket adı en fazla 100 karakter olabilir." };
  if (!(STATUSES as readonly string[]).includes(status)) return { ok: false, error: "Geçersiz durum." };

  return {
    ok: true,
    data: {
      name,
      email: email || null,
      phone: phone || null,
      company: company || null,
      status: status as Status,
    },
  };
}

export function parseNoteInput(raw: Record<string, unknown>): Result<string> {
  const content = text(raw, "content");
  if (!content) return { ok: false, error: "Not boş olamaz." };
  if (content.length > 2000) return { ok: false, error: "Not en fazla 2000 karakter olabilir." };
  return { ok: true, data: content };
}
