import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { getStats, recentCustomers } from "@/lib/customers";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, recent] = await Promise.all([getStats(), recentCustomers(5)]);

  const cards = [
    { label: "Toplam Müşteri", value: stats.total },
    { label: "Aktif Müşteri", value: stats.active },
    { label: "Potansiyel Müşteri", value: stats.leads },
    { label: "Toplam Not", value: stats.notes },
  ];

  return (
    <>
      <div className="page-head">
        <h1>Panel</h1>
      </div>

      <section className="stats">
        {cards.map((c) => (
          <div key={c.label} className="card stat">
            <div className="muted">{c.label}</div>
            <div className="stat-value">{c.value}</div>
          </div>
        ))}
      </section>

      <section className="card">
        <div className="page-head">
          <h2>Son Eklenen Müşteriler</h2>
          <Link href="/customers">Tümünü gör →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="empty">
            Henüz müşteri yok. <Link href="/customers/new">İlk müşteriyi ekle</Link>
          </p>
        ) : (
          <ul className="notes">
            {recent.map((c) => (
              <li key={c.id} className="note">
                <div>
                  <Link href={`/customers/${c.id}`}>{c.name}</Link>
                  {c.company && <span className="muted"> · {c.company}</span>}
                  <br />
                  <small>{formatDate(c.created_at)}</small>
                </div>
                <StatusBadge status={c.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
