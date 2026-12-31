import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteButton from "@/components/DeleteButton";
import NoteForm from "@/components/NoteForm";
import StatusBadge from "@/components/StatusBadge";
import { getCustomer, listNotes } from "@/lib/customers";
import { formatDate } from "@/lib/format";
import { parseId } from "@/lib/types";
import { addNoteAction, deleteCustomerAction, deleteNoteAction } from "../actions";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function CustomerDetailPage({ params }: Props) {
  const id = parseId((await params).id);
  if (id === null) notFound();

  const [customer, notes] = await Promise.all([getCustomer(id), listNotes(id)]);
  if (!customer) notFound();

  return (
    <>
      <div className="page-head">
        <div>
          <Link href="/customers">← Müşteriler</Link>
          <h1>{customer.name}</h1>
        </div>
        <div className="actions">
          <Link href={`/customers/${id}/edit`} className="btn">
            Düzenle
          </Link>
          <DeleteButton
            action={deleteCustomerAction.bind(null, id)}
            label="Sil"
            confirmText={`${customer.name} ve tüm notları silinsin mi?`}
          />
        </div>
      </div>

      <section className="card">
        <dl className="details">
          <dt>Durum</dt>
          <dd>
            <StatusBadge status={customer.status} />
          </dd>
          <dt>Şirket</dt>
          <dd>{customer.company ?? "-"}</dd>
          <dt>E-posta</dt>
          <dd>{customer.email ? <a href={`mailto:${customer.email}`}>{customer.email}</a> : "-"}</dd>
          <dt>Telefon</dt>
          <dd>{customer.phone ? <a href={`tel:${customer.phone}`}>{customer.phone}</a> : "-"}</dd>
          <dt>Eklenme</dt>
          <dd>{formatDate(customer.created_at)}</dd>
        </dl>
      </section>

      <section className="card">
        <h2>Notlar ({notes.length})</h2>
        <NoteForm action={addNoteAction.bind(null, id)} />
        {notes.length === 0 ? (
          <p className="empty">Bu müşteri için henüz not yok.</p>
        ) : (
          <ul className="notes">
            {notes.map((n) => (
              <li key={n.id} className="note">
                <div>
                  <p>{n.content}</p>
                  <small>{formatDate(n.created_at)}</small>
                </div>
                <DeleteButton
                  action={deleteNoteAction.bind(null, n.id, id)}
                  label="Sil"
                  confirmText="Bu not silinsin mi?"
                  small
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
