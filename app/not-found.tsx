import Link from "next/link";

export default function NotFound() {
  return (
    <div className="card">
      <h1>Bulunamadı</h1>
      <p className="muted">Aradığın sayfa ya da müşteri yok.</p>
      <Link href="/customers" className="btn">
        Müşterilere dön
      </Link>
    </div>
  );
}
