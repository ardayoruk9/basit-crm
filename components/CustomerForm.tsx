"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/customers/actions";
import { STATUSES, STATUS_LABELS, type Customer } from "@/lib/types";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  customer?: Customer;
  submitLabel: string;
};

export default function CustomerForm({ action, customer, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  // Hata olursa kullanıcının yazdıkları kaybolmasın
  const value = (key: keyof Customer) =>
    state.values?.[key] ?? (customer?.[key] as string | null | undefined) ?? "";

  return (
    <form action={formAction} className="card form">
      {state.error && <p className="alert">{state.error}</p>}

      <label>
        İsim Soyisim *
        <input name="name" required maxLength={100} defaultValue={value("name")} />
      </label>
      <label>
        E-posta
        <input name="email" type="email" defaultValue={value("email")} />
      </label>
      <label>
        Telefon
        <input name="phone" type="tel" defaultValue={value("phone")} />
      </label>
      <label>
        Şirket
        <input name="company" maxLength={100} defaultValue={value("company")} />
      </label>
      <label>
        Durum
        <select name="status" defaultValue={value("status") || "potansiyel"}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className="btn primary" disabled={pending}>
        {pending ? "Kaydediliyor..." : submitLabel}
      </button>
    </form>
  );
}
