#  TELEFERIC HOUSE E-Commerce Frontend

Modern ve kullanıcı dostu bir e-ticaret frontend uygulaması. Next.js 16, React 19, Redux Toolkit ve Tailwind CSS ile geliştirilmiştir.

 Teknolojiler

- **Next.js 16** - React framework (App Router)
- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **Tailwind CSS 4** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Bildirimler
- **JWT Decode** - Token yönetimi

##  Özellikler

###  Kullanıcı Özellikleri
-  Kullanıcı kayıt ve giriş
-  Ürün listeleme ve detay görüntüleme
-  Kategoriye göre ürün filtreleme
-  Sepet yönetimi (ekleme, çıkarma, temizleme)
-  Adres yönetimi (ekleme, düzenleme, silme)
-  Çoklu adres desteği
-  Ödeme işlemleri (Iyzico entegrasyonu)
-  Sipariş oluşturma ve takibi
-  Responsive tasarım (mobil, tablet, desktop)

###  Admin Özellikleri
- Role-based güvenli admin paneli
-  Kategori yönetimi (CRUD)
-  Ürün yönetimi (CRUD)
-  Çoklu ürün resmi yükleme
-  Stok yönetimi

##  Proje Yapısı

```
frontend/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Ana sayfa
│   ├── login/             # Giriş sayfası
│   ├── register/          # Kayıt sayfası
│   ├── products/          # Ürün sayfaları
│   ├── basket/            # Sepet
│   ├── checkout/          # Ödeme
│   ├── orders/            # Siparişler
│   └── admin/             # Admin paneli
├── components/            # Reusable components
├── lib/
│   ├── redux/            # Redux store & slices
│   ├── services/         # API servisleri
│   └── type.ts           # TypeScript types
└── public/               # Static assets
```

##  Kurulum

### Gereksinimler
- Node.js 20+
- npm veya yarn

### Adımlar

```bash
# Bağımlılıkları yükle
npm install

# Environment variables oluştur
# .env.local dosyası oluşturup içine ekleyin:
NEXT_PUBLIC_API_BASE_URL=http://localhost:5205/api

# Geliştirme sunucusunu başlat
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

##  API Bağlantısı

Bu frontend uygulama, backend API ile çalışmaktadır. Backend projesinin çalışıyor olması gerekmektedir.

- **Backend URL:** `http://localhost:5205/api`
- **HTTPS URL:** `https://localhost:7191/api`

##  Kullanım

### Kullanıcı İşlemleri

1. **Kayıt Olma:** `/register` sayfasından yeni hesap oluşturun
2. **Giriş Yapma:** `/login` sayfasından giriş yapın
3. **Ürün İnceleme:** Ana sayfada veya `/products` sayfasında ürünleri görüntüleyin
4. **Sepete Ekleme:** Ürün detay sayfasından sepete ekleyin
5. **Ödeme:** `/basket` sayfasından "Siparişi Tamamla" ile ödeme sayfasına gidin
6. **Adres Ekleme:** Checkout sayfasında teslimat adresinizi ekleyin
7. **Ödeme Yapma:** Kart bilgilerinizi girerek siparişi tamamlayın

### Admin İşlemleri

1. Admin rolüne sahip kullanıcı ile giriş yapın
2. Navbar'dan "Admin Panel" linkine tıklayın
3. Kategori veya Ürün yönetimi sayfasına gidin
4. CRUD işlemlerini gerçekleştirin

##  Test Bilgileri

**Test Kredi Kartı (Iyzico):**
- Kart No: `5528790000000008`
- Son Kullanma: `12/30`
- CVV: `123`

##  Ekran Görüntüleri

- **Ana Sayfa:** Hero section, kategoriler ve öne çıkan ürünler
- **Ürün Listesi:** Grid layout ile ürün kartları
- **Ürün Detay:** Resim galerisi, açıklama, sepete ekleme
- **Sepet:** Sepet özeti ve ödeme butonu
- **Checkout:** İki adımlı ödeme süreci (Adres → Ödeme)
- **Admin Panel:** Tablo görünümü ile yönetim paneli

##  Güvenlik

- JWT token-based authentication
- Role-based access control (Admin/User)
- Protected routes (Admin paneli için)
- Secure token storage (localStorage)
- Automatic token injection (Axios interceptors)
- 401 handling ve otomatik logout

##  State Management

Redux Toolkit ile merkezi state yönetimi:

- **Auth:** Kullanıcı kimlik doğrulama
- **Product:** Ürün işlemleri
- **Category:** Kategori işlemleri
- **Basket:** Sepet yönetimi
- **Address:** Adres yönetimi
- **Order:** Sipariş işlemleri

##  Build ve Deploy

```bash
# Production build
npm run build

# Production'ı başlat
npm start

# Lint kontrol
npm run lint
```

##  Sorun Giderme

### Backend'e bağlanamıyorum
- Backend projesinin çalıştığından emin olun
- `.env.local` dosyasındaki URL'i kontrol edin
- CORS ayarlarının yapıldığından emin olun

### Redux hatası alıyorum
- Sayfayı yenileyin (F5)
- LocalStorage'ı temizleyin
- Tarayıcı cache'ini temizleyin

### Resimler görünmüyor
- Backend'in resim servis ettiğinden emin olun
- URL'lerin doğru olduğunu kontrol edin

##  Geliştirici Notları

- Tüm sayfalar `'use client'` direktifi ile client-side rendering
- Redux async thunks API çağrıları için kullanılıyor
- Tailwind CSS utility classes ile styling
- TypeScript strict mode aktif
- Toast notifications tüm işlemler için mevcut

##  Lisans

Bu proje özel kullanım içindir.

---

**Not:** Backend API'nin çalıştığından emin olun. Backend kurulumu için backend README'sini kontrol edin.
