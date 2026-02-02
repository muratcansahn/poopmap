# Supabase Kurulum Rehberi

## 1. Supabase Projesi Oluşturma

1. [Supabase](https://supabase.com) sitesine gidin ve ücretsiz hesap açın
2. "New Project" butonuna tıklayın
3. Proje adı, veritabanı şifresi ve bölge seçin
4. Projenin oluşmasını bekleyin (1-2 dakika)

## 2. Database Schema Kurulumu

1. Supabase Dashboard'da **SQL Editor** sekmesine gidin
2. `supabase/schema.sql` dosyasının içeriğini kopyalayın
3. SQL Editor'e yapıştırın ve **Run** butonuna tıklayın

## 3. API Keys Alma

1. Supabase Dashboard'da **Project Settings** > **API** sekmesine gidin
2. Aşağıdaki değerleri kopyalayın:
   - **Project URL** (`URL` altında)
   - **anon public** key (`Project API keys` altında)

## 4. Environment Variables Ayarlama

`.env.local` dosyasını açın ve şu değerleri güncelleyin:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 5. Authentication Ayarları (Opsiyonel)

Supabase Dashboard'da **Authentication** > **Providers** sekmesinde:
- Email authentication'ı aktif edin
- İsterseniz Google, GitHub gibi OAuth provider'ları da ekleyebilirsiniz

## 6. Uygulamayı Başlatma

```bash
npm run dev
```

Uygulama http://localhost:3000 adresinde çalışacak.

## Real-time Subscription Aktifleştirme

Database değişikliklerini gerçek zamanlı takip etmek için:

1. **Database** > **Replication** sekmesine gidin
2. `posts` tablosunu bulun ve `REALTIME` özelliğini aktif edin

Artık yeni postlar anında tüm kullanıcılara görünecek!
