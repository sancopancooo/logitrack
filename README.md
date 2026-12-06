# LogiTrack — Lojistik & Sevkiyat Takip Paneli

Modern web geliştirme ve yapay zeka destekli geliştirme prensipleriyle hazırlanmış, lojistik operasyonlarını ve sevkiyat süreçlerini yönetmeyi sağlayan etkileşimli web uygulaması.

## Canlı Demo
> Projeyi Netlify veya Vercel üzerinden yayınladıktan sonra canlı bağlantıyı buraya ekleyin:
- **Canlı Link:** `https://logitrack-demo.netlify.app` *(örnek — kendi yayın linkinizle güncelleyin)*

## Ekran Görüntüsü
> Uygulama çalışırken (`npm run dev`) ekran görüntüsü alıp `screenshots/dashboard.png` olarak kaydedin.
![LogiTrack Ana Paneli](./screenshots/dashboard.png)

## Özellikler
- **KPI Özet Kartları:** Toplam sevkiyat sayısı, aktif/yolda olan araçlar, teslim edilme oranı, toplam yük tonajı ve toplam navlun tutarını anlık hesaplar.
- **Çift Görünüm Modu (Kanban & Tablo):** Sevkiyatları `Hazırlanıyor`, `Yolda` ve `Teslim Edildi` sütunlarında Kanban kartları olarak veya detaylı tablo görünümünde yönetme.
- **Tek Tıkla Durum Güncelleme:** Kanban kartlarında `İlerle` / `Geri` butonlarıyla, tablo görünümünde ise durum seçicisiyle sevkiyat aşamasını güncelleme.
- **Yeni Sevkiyat Ekleme Formu:** Otomatik takip kodu üretimi ve form doğrulamasıyla yeni yük/araç kaydı oluşturma.
- **Anlık Arama ve Kategori Filtreleme:** Takip kodu, çıkış/varış şehri, plaka, sürücü adı ve yük kategorisine göre filtreleme.
- **LocalStorage Kalıcılığı:** Tüm veriler tarayıcı `localStorage` alanında saklanır; sayfa yenilense bile kaybolmaz.
- **Örnek Veri Sıfırlama:** Tek tıkla başlangıç verilerine dönme imkanı.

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
