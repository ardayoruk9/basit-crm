# Basit CRM

Next.js + PostgreSQL (Neon) ile yazılmış basit bir müşteri yönetim sistemi. Vercel'de çalışır, GitHub Actions ile otomatik test edilir ve deploy edilir.

## Özellikler

- **Panel:** toplam / aktif / potansiyel müşteri sayısı, toplam not, son eklenen müşteriler
- **Müşteriler:** ekleme, listeleme, arama (isim, e-posta, telefon, şirket), düzenleme, silme
- **Durum takibi:** Potansiyel · Aktif · Pasif
- **Notlar:** her müşteriye görüşme notu ekleme ve silme
- **CI/CD:** her push'ta test + build, `main`'e push'ta Neon'a şema uygulama + Vercel'e deploy

## Teknolojiler

| Katman | Teknoloji |
|---|---|
| Arayüz + sunucu | Next.js (App Router, Server Actions), React, TypeScript |
| Veritabanı | PostgreSQL — Neon üzerinde (`pg` sürücüsü) |
| Hosting | Vercel |
| CI/CD | GitHub Actions |
| Test | Vitest |

## Mimari

```mermaid
flowchart LR
  Dev["Geliştirici"] -->|git push| GH["GitHub"]
  GH --> CI["GitHub Actions: test + build"]
  CI -->|main| MIG["Şemayı Neon'a uygula"]
  MIG --> DEP["Vercel'e deploy"]
  User["Kullanıcı"] --> V["Vercel: Next.js"]
  V -->|SQL| N[("Neon PostgreSQL")]
```

## Proje Yapısı

```
app/
  page.tsx                  Panel (istatistikler)
  customers/page.tsx        Müşteri listesi + arama
  customers/new/page.tsx    Yeni müşteri formu
  customers/[id]/page.tsx   Müşteri detayı + notlar
  customers/[id]/edit/      Müşteri düzenleme
  customers/actions.ts      Server Actions (ekle/güncelle/sil)
components/                 Form ve buton bileşenleri
lib/
  db.ts                     PostgreSQL bağlantı havuzu
  customers.ts              SQL sorguları
  validation.ts             Form doğrulama (+ testleri)
db/schema.sql               Tablolar
scripts/migrate.mjs         Şemayı veritabanına uygular
.github/workflows/ci.yml    GitHub Actions
```

---

## Kurulum

### 1. Neon veritabanı

1. https://neon.tech adresinden ücretsiz hesap aç, yeni proje oluştur.
2. **Connection string**'i kopyala (pooled olanı, `-pooler` içeren).
3. Proje klasöründe `.env.example` dosyasını `.env.local` olarak kopyala ve `DATABASE_URL`'i yapıştır.

### 2. Bilgisayarında çalıştır

```bash
npm install
npm run db:migrate:local   # tabloları oluşturur
npm run dev                # http://localhost:3000
```

### 3. GitHub'a yükle

```bash
git init
git add .
git commit -m "Basit CRM"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/basit-crm.git
git push -u origin main
```

### 4. Vercel projesi

1. https://vercel.com hesabı aç.
2. Terminalde `npx vercel link` çalıştır, yeni proje oluştur. Bu komut `.vercel/project.json` dosyasına `orgId` ve `projectId` yazar.
3. Vercel panelinde **Settings → Environment Variables** kısmına `DATABASE_URL` ekle (Production).
4. https://vercel.com/account/tokens adresinden bir **token** oluştur.

> `vercel.json` içinde Vercel'in kendi Git otomatik deploy'u kapalı. Böylece deploy'u sadece GitHub Actions yapar (testler geçmeden yayına çıkmaz).

### 5. GitHub Secrets

GitHub reposunda **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Nereden |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `VERCEL_TOKEN` | Vercel token sayfası |
| `VERCEL_ORG_ID` | `.vercel/project.json` → `orgId` |
| `VERCEL_PROJECT_ID` | `.vercel/project.json` → `projectId` |

Bundan sonra `main`'e her push'ta **Actions** sekmesinde iş akışı çalışır: test → build → şema → deploy.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm test` | Doğrulama testleri |
| `npm run build` | Production build |
| `npm run db:migrate:local` | `.env.local`'deki veritabanına şemayı uygular |
| `npm run db:migrate` | `DATABASE_URL` ortam değişkenindeki veritabanına şemayı uygular (CI'da kullanılır) |
