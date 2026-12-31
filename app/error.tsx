"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="card">
      <h1>Bir şeyler ters gitti</h1>
      <p className="muted">
        Veritabanına bağlanılamamış olabilir. <code>DATABASE_URL</code> ayarını ve tabloların
        oluşturulduğunu (<code>npm run db:migrate</code>) kontrol et.
      </p>
      <button className="btn primary" onClick={reset}>
        Tekrar Dene
      </button>
    </div>
  );
}
