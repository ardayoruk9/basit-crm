import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { listCustomers } from "@/lib/customers";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function CustomersPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const customers = await listCustomers(q);

  return (
    <>
      <div className="page-head">
        <h1>Müşteriler</h1>
        <Link href="/customers/new" className="btn primary">
          + Yeni Müşteri
        </Link>
      </div>

      <form className="search" action="/customers">
        <input name="q" defaultValue={q} placeholder="İsim, e-posta, telefon veya şirket ara..." />
        <button type="submit" className="btn">
          Ara
        </button>
        {q && (
          <Link href="/customers" className="btn">
            Temizle
          </Link>
        )}
      </form>

      <div className="card table-wrap">
        {customers.length === 0 ? (
          <p className="empty">{q ? `"${q}" için sonuç bulunamadı.` : "Henüz müşteri eklenmedi."}</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>İsim</th>
                <th>Şirket</th>
                <th>E-posta</th>
                <th>Telefon</th>
                <th>Durum</th>
                <th>Eklenme</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>
                    <Link href={`/customers/${c.id}`}>{c.name}</Link>
                  </td>
                  <td>{c.company ?? "-"}</td>
                  <td>{c.email ?? "-"}</td>
                  <td>{c.phone ?? "-"}</td>
                  <td>
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="muted">{formatDate(c.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
