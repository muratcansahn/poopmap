# 💩 Poop Map - Dünya Tuvalet Deneyimleri Haritası

Büyük tuvalete gittiğinizde dünyanın neresinde olduğunuzu haritada işaretleyin ve deneyimlerinizi başkalarıyla paylaşın! Gerçek zamanlı güncellemelerle tüm dünyadan gelen tuvalet deneyimlerini keşfedin.

## 🎯 Özellikler

- 🗺️ **İnteraktif Dünya Haritası** - Leaflet kullanarak gerçek zamanlı harita görünümü
- 🔐 **Kullanıcı Kimlik Doğrulama** - Supabase Auth ile güvenli giriş/kayıt
- 📍 **Konum İşaretleme** - Haritada istediğiniz yere tıklayarak deneyim paylaşın
- ⭐ **Puanlama Sistemi** - 1-5 yıldız arası deneyiminizi puanlayın
- 💬 **Yorum Yapma** - Detaylı deneyim açıklamaları ekleyin
- ⚡ **Real-time Güncellemeler** - Yeni paylaşımlar anında tüm kullanıcılara görünür
- 📱 **Responsive Tasarım** - Mobil ve masaüstünde mükemmel çalışır

## 🛠️ Teknolojiler

- **Next.js 15** - React framework
- **Supabase** - Backend ve veritabanı
  - PostgreSQL veritabanı
  - PostGIS coğrafi veri desteği
  - Real-time subscriptions
  - Row Level Security (RLS)
- **Leaflet & React-Leaflet** - Harita görselleştirme
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Styling
- **date-fns** - Tarih formatlama

## 🚀 Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Supabase Projesi Oluşturun

1. [Supabase](https://supabase.com) hesabı oluşturun
2. Yeni bir proje başlatın
3. SQL Editor'de `supabase/schema.sql` dosyasını çalıştırın
4. Authentication > Providers'da Email authentication'ı aktif edin
5. Database > Replication'da `posts` tablosu için REALTIME'ı aktif edin

Detaylı kurulum için [SETUP.md](SETUP.md) dosyasına bakın.

### 3. Environment Variables

`.env.local` dosyasını düzenleyin:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

Bu değerleri Supabase Dashboard'dan alın:
- Project Settings > API > Project URL
- Project Settings > API > anon public key

### 4. Uygulamayı Başlatın

```bash
npm run dev
```

Tarayıcınızda http://localhost:3000 adresine gidin.

## 📖 Kullanım

1. **Kayıt Ol/Giriş Yap** - Sağ üst köşeden hesap oluşturun
2. **Konum Seç** - Haritada istediğiniz yere tıklayın
3. **Deneyim Paylaş** - Açılan formda:
   - Puanınızı seçin (1-5 yıldız)
   - Yorumunuzu yazın
   - "Paylaş" butonuna tıklayın
4. **Keşfet** - Diğer kullanıcıların paylaşımlarını haritadaki 💩 işaretlerine tıklayarak görün

## 🗃️ Veritabanı Şeması

### `profiles` Tablosu
- `id` (UUID) - Kullanıcı ID'si (auth.users'a referans)
- `username` (TEXT) - Kullanıcı adı
- `avatar_url` (TEXT) - Avatar URL'i
- `created_at`, `updated_at` - Zaman damgaları

### `posts` Tablosu
- `id` (UUID) - Post ID'si
- `user_id` (UUID) - Kullanıcı referansı
- `latitude`, `longitude` (DOUBLE) - Koordinatlar
- `location` (GEOGRAPHY) - PostGIS coğrafi nokta
- `comment` (TEXT) - Kullanıcı yorumu
- `rating` (INTEGER 1-5) - Deneyim puanı
- `created_at` - Oluşturulma zamanı

## 🔒 Güvenlik

- Row Level Security (RLS) tüm tablolarda aktif
- Kullanıcılar sadece kendi profillerini güncelleyebilir
- Herkes postları görüntüleyebilir
- Sadece kimliği doğrulanmış kullanıcılar post oluşturabilir
- Kullanıcılar sadece kendi postlarını güncelleyebilir/silebilir

## 📝 API Endpoints

### `POST /api/posts`
Yeni post oluştur
```json
{
  "latitude": 41.0082,
  "longitude": 28.9784,
  "comment": "Harika bir deneyimdi!",
  "rating": 5
}
```

### `GET /api/posts`
Tüm postları getir (kullanıcı bilgileriyle birlikte)

## 🚢 Deployment

### Vercel'e Deploy

1. Supabase projenizi üretim (production) moduna alın
2. Vercel'e projeyi import edin
3. Environment variables ekleyin
4. Deploy edin!

```bash
npm run build
```

## 🙏 Teşekkürler

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Leaflet](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)

---

**Not:** Bu proje eğlence amaçlıdır. Lütfen paylaşımlarınızda saygılı olun! 💩🗺️

