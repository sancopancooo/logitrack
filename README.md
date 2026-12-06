# LogiTrack — Lojistik & Sevkiyat Takip Paneli

Modern web geliştirme ve yapay zeka destekli geliştirme prensipleriyle hazırlanmış, lojistik operasyonlarını ve sevkiyat süreçlerini yönetmeyi sağlayan etkileşimli web uygulaması.

## Canlı Demo
- **Canlı Link:** https://logitrack-ten-eta.vercel.app/

## Ekran Görüntüsü
![LogiTrack Ana Paneli](./screenshots/dashboard.png)

## Özellikler
- **Canlı Türkiye Rota & Filo Haritası:** Sevkiyat güzergahlarını stilize Türkiye haritası üzerinde eğrisel rotalarla gösterir; aktif (`Yolda`) araçlar rota boyunca canlı animasyonla ilerler.
- **Özel Üretilmiş SVG Lojistik İkonları:** Özel LogiTrack marka logosu, kategori bazlı vektörel kargo ikonları (Elektronik, Soğuk Zincir, Tekstil, Medikal, Sanayi) ve durum ikonları.
- **KPI Özet Kartları:** Toplam sevkiyat sayısı, aktif/yolda olan araçlar, teslim edilme oranı, toplam yük tonajı ve toplam navlun tutarını anlık hesaplar.
- **Sürükle-Bırak (Drag & Drop) Kanban & Tablo Görünümü:** Sevkiyatları `Hazırlanıyor`, `Yolda` ve `Teslim Edildi` sütunları arasında sürükleyip bırakarak veya tablo üzerinden yönetme.
- **Detay & Düzenleme Çekmecesi (Drawer) ve Zaman Çizelgesi:** Herhangi bir sevkiyata tıklayarak bilgileri düzenleme, operasyon notu ekleme ve durum geçmişi zaman çizelgesini görüntüleme.
- **Öncelik Seviyeleri:** `Normal`, `Acil` ve `Hassas Yük` rozetleri ile kritik sevkiyatları öne çıkarma.
- **Analiz Paneli & Sıralama:** Kategori bazlı navlun dağılımı, operasyon aşamaları özeti ve navlun/ağırlık/tarih bazlı sıralama.
- **CSV Dışa Aktarma & Yazdırılabilir Sevk İrsaliyesi:** Filtrelenmiş listeyi Excel uyumlu `.csv` olarak indirme veya tek tıkla yazdırılabilir sevk irsaliyesi alma.
- **Karanlık Mod (Dark Mode) & Toast Bildirimleri:** Kalıcı tema seçimi ve silme işlemlerinde *"Geri Al"* destekli anlık bildirimler.
- **LocalStorage Kalıcılığı:** Tüm veriler tarayıcı `localStorage` alanında saklanır; sayfa yenilense bile kaybolmaz.

## Kullanılan Teknolojiler
- **React 19** & **Vite** — Hızlı geliştirme ve modüler bileşen mimarisi
- **Tailwind CSS v4** — Utility-first modern ve responsive arayüz tasarımı
- **Lucide React** — Vektörel ikon seti
- **LocalStorage API** — İstemci taraflı kalıcı veri saklama

## Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

```bash
# 1. Bağımlılıkları yükleyin
npm install

# 2. Geliştirme sunucusunu başlatın
npm run dev

# 3. Üretim (production) derlemesi alın
npm run build
```

## Yapay Zeka Kullanım Süreci
Bu proje geliştirilirken **Antigravity (Gemini)** yapay zeka asistanından aşağıdaki aşamalarda aktif olarak yararlanıldı:

1. **Planlama ve Veri Modeli Tasarımı:**
   - Lojistik alanına uygun `Shipment` veri şeması (`trackingCode`, `origin`, `destination`, `category`, `weightKg`, `cost`, `vehicle`, `driver`, `status`) ve kullanıcı akışları yapay zeka ile planlandı.
2. **Ortam Kurulumu:**
   - Vite + React şablonu ve Tailwind CSS v4 Vite eklentisinin yapılandırılması gerçekleştirildi.
3. **Bileşen Üretimi:**
   - `useLocalStorage` özel hook'u, `SummaryCards`, `FilterBar`, `KanbanBoard`, `ShipmentTable` ve `ShipmentModal` bileşenleri modüler yapıda üretildi.
4. **Hata Ayıklama ve Doğrulama:**
   - Form doğrulama kontrolleri ve `npm run build` üretim derlemesi doğrulandı.
5. **Dokümantasyon:**
   - Kurulum adımlarını, proje mimarisini ve yapay zeka kullanımını özetleyen `README.md` dokümanı oluşturuldu.
