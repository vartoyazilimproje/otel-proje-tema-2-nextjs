# Koğ Suit Otel

Google Stitch HTML çıktılarındaki tasarım dili korunarak NextJS App Router, yerel Tailwind CSS ve PostgreSQL tabanlı yeniden geliştirilmiş otel sitesi.

## Tasarım Notları

- Renk dili: off-white zemin, lacivert metin/navigasyon, gold/bej CTA ve vurgu.
- Tipografi: başlıklarda Manrope yaklaşımı, gövde metinlerinde Inter yaklaşımı.
- Layout: 1200px merkez container, 24px gutter, geniş dikey boşluklar.
- Bileşenler: sticky header, koyu footer, oda kartları, galeri grid, SSS akordeon, rezervasyon ve iletişim formları.

## Sayfalar

- `/` Ana sayfa
- `/odalar` Odalar listesi
- `/odalar/[slug]` Oda detay
- `/galeri` Galeri
- `/hakkimizda` Hakkımızda
- `/iletisim` İletişim + SSS
- `/sss` Sık Sorulan Sorular
- `/rezervasyon` Rezervasyon formu
- `/rezervasyon/onay` Ön rezervasyon onayı

## Admin Panel

- `/admin/login` giriş
- Varsayılan yerel giriş: `admin` / `admin123`
- `/admin/odalar`: oda CRUD ve oda görsel yönetimi
- `/admin/icerik`: site ayarları, ayrıcalıklar, galeri, SSS CRUD
- `/admin/rezervasyonlar`: rezervasyon listeleme, durum güncelleme, silme
- `/admin/mesajlar`: iletişim mesajları, durum güncelleme, silme

Prod ortamında şu değişkenleri Coolify üzerinden tanımlayın:

```env
DATABASE_URL=postgresql://postgress:postgress@localhost:5432/kog_suit_otel
ADMIN_USERNAME=admin
ADMIN_PASSWORD=guclu-bir-sifre
ADMIN_SESSION_SECRET=uzun-rastgele-bir-deger
```

## Lokal Kurulum

```powershell
npm.cmd install
Copy-Item .env.example .env
npm.cmd run db:setup
npm.cmd run dev
```

Uygulama varsayılan olarak `http://localhost:3000` üzerinde çalışır.

PostgreSQL için beklenen yerel bilgiler:

```text
user: postgress
password: postgress
database: kog_suit_otel
```

Bu kullanıcı yerelde yoksa `.env` dosyasındaki `DATABASE_URL` değerini mevcut PostgreSQL kullanıcınıza göre değiştirin. `npm.cmd run db:setup` hedef database yoksa oluşturmaya çalışır, ardından `db/schema.sql` ve `db/seed.sql` dosyalarını çalıştırır.

## Doğrulama

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd audit --audit-level=moderate
```
