# Kozmik Analiz - Astroloji ve Numeroloji Hesaplama Portalı

Bu web uygulaması, Node.js ve Express.js kullanılarak geliştirilmiş, veri tabanı bağımlılığı olmayan, hızlı, durumsuz (stateless) çalışan bir "Astroloji ve Numeroloji Hesaplama" portalıdır. 

Proje, tamamen **MVC (Model-View-Controller)** mimari yapısına uygun olarak tasarlanmış ve kod tabanının tamamı (değişkenler, fonksiyonlar, yorumlar ve dosyalar) Türkçe olarak yazılmıştır.

## 🌟 Özellikler

- **Kişisel Analiz**: Doğum tarihine göre Güneş burcunu (element, nitelik, gezegen) tespit eder ve isimden kader sayısı (1-9 veya 11, 22) ile ruh güdüsü sayısı analizlerini çıkarır.
- **Kozmik Uyum Analizi**: İki kişi arasındaki astrolojik element tabiatını ve isimlerin numerolojik titreşimlerini (Kader ve Ruh Güdüsü sayılarını) hesaplayıp genel bir kozmik uyum yüzdesi çıkarır.
- **Modüler Yapı**: "Kişisel Analiz" ve "Kozmik Uyum" sekmeleri olarak iki ayrı modüle ve form sayfasına bölünmüştür.
- **Kozmik Tasarım**: Cam morfizmi (glassmorphism), karanlık/gece uzay teması, navigasyon menüsü (navbar), dairesel SVG grafikler ve responsive mobil uyumlu premium arayüz sunar.

## 📂 Klasör Yapısı

```text
burc/
├── denetleyiciler/
│   └── hesaplamaDenetleyicisi.js      # Bireysel ve uyum hesaplama algoritmaları
├── modeller/
│   └── veriModeli.js                  # JSON verilerini okuyan model katmanı
├── yonlendiriciler/
│   └── hesaplamaYonlendiricisi.js      # Modüler GET/POST rotalarını yöneten router
├── veriler/
│   ├── burclar.json                   # Detaylı burç verileri
│   ├── numeroloji.json                # Kader ve Ruh Güdüsü sayı açıklamaları
│   └── uyum.json                      # Element ve numeroloji uyum kuralları
├── gorunumler/
│   ├── parcalar/
│   │   ├── baslik.ejs                 # HTML üst şablonu, Navbar ve Google Fonts
│   │   └── altbilgi.ejs               # HTML alt şablonu ve footer
│   ├── anasayfa.ejs                   # Tek kişilik kişisel analiz giriş formu
│   ├── sonuc.ejs                      # Tek kişilik analiz raporu
│   ├── uyum.ejs                       # İki kişilik uyum giriş formu
│   └── uyum-sonuc.ejs                 # İki kişilik uyum analizi sonuç raporu
├── public/
│   └── css/
│       └── stil.css                   # Kozmik cam morfizmi ve navbar CSS dosyası
├── app.js                             # Sunucu ana giriş noktası
├── package.json                       # Bağımlılıklar ve start scripti
└── README.md                          # Proje dokümantasyonu
```

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v14 veya üzeri)

### Adımlar
1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
2. Uygulamayı başlatın:
   ```bash
   npm start
   ```
3. Tarayıcınızdan şu adreslere gidin:
   - **Kişisel Analiz**: `http://localhost:3000/`
   - **Kozmik Uyum Sekmesi**: `http://localhost:3000/uyum`
