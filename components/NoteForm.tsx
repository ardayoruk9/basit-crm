"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/customers/actions";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
};

export default function NoteForm({ action }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="note-form">
      {state.error && <p className="alert">{state.error}</p>}
      <textarea
        name="content"
        required
        maxLength={2000}
        rows={3}
        placeholder="Örn: Telefonla görüştük, teklif gönderilecek."
      />
      <button type="submit" className="btn primary" disabled={pending}>
        {pending ? "Ekleniyor..." : "Not Ekle"}
      </button>
    </form>
  );
}
