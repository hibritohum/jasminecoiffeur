# Jasmine Coiffeur – Web Sitesi

**Hair Design & Beauty Center · Kemer / Antalya**

4 dilli (TR · EN · RU · DE), mobil uyumlu, SEO altyapısı tam, GitHub Pages'te ücretsiz yayınlanan web sitesi.

- **Teknoloji:** Next.js 15 (statik dışa aktarım), React 19, TypeScript, Tailwind CSS
- **Sunucu gerekmez:** Site tamamen statik HTML olarak üretilir ve GitHub Pages'te çalışır.
- **Veritabanı ve şifreli yönetim paneli yoktur.** İçerik, `content/` klasöründeki JSON dosyalarında durur. Bu dosyalar GitHub'ın web arayüzünden ya da ücretsiz **Pages CMS** panelinden düzenlenir (bkz. Bölüm 4).

---

## 1. Sitede neler var?

| Sayfa | Adres (her dil için) |
|---|---|
| Ana sayfa (13 bölüm) | `/tr/` `/en/` `/ru/` `/de/` |
| Hakkımızda | `/tr/about/` |
| Hizmetlerimiz + 10 kategori sayfası | `/tr/services/`, `/tr/services/hair-coloring/` … |
| 11 öne çıkan hizmet sayfası (balyaj, ombre, röfle, keratin, saç botoksu, protez tırnak, manikür, pedikür, gelin saçı, kaş tasarımı, kirpik lifting) | `/tr/services/hair-coloring/balayage/` … |
| Galeri (12 kategori, lightbox) | `/tr/gallery/` |
| Fiyat Bilgisi (138 hizmet) | `/tr/prices/` |
| İletişim (harita + form) | `/tr/contact/` |
| Online Randevu | `/tr/appointment/` |
| Kemer mahalleleri + 12 mahalle sayfası | `/tr/kemer/`, `/tr/kemer/beldibi/` … |
| KVKK, Gizlilik ve Çerez Politikası | `/tr/privacy/` |

Toplam **169 sayfa** (11 öne çıkan hizmet için ayrı SEO sayfaları dahil). Kök adres (`/`), ziyaretçiyi tarayıcı diline göre ilgili dile yönlendirir.

**Randevu sistemi:** Form doğrulanır (zorunlu alanlar, telefon, geçmiş tarih, çalışma saati). Spam koruması olarak gizli alan ve süre kontrolü kullanılır. Gönderilen bilgiler hiçbir sunucuda saklanmaz. Form, yapılandırılmış bir WhatsApp mesajına dönüşür ve **905356275429** numarasına açılır. Müşteriye "talebiniz alındı, randevunuz salon onayıyla kesinleşir" bilgisi gösterilir. Yabancı müşterilerin mesajlarında hizmet adlarının Türkçesi de parantez içinde yer alır.

**Dürüstlük kuralları:**
- Uydurma fiyat, sahte yorum ya da sahte fotoğraf yoktur.
- Fotoğraf yüklenmemiş hizmetlerde "Fotoğraf yakında" yazılı zarif bir çizim görünür.
- Yorum listesi boşken ziyaretçi Google yorumlarına yönlendirilir.
- Mahalle sayfalarında, salonun tek adresinin Kemer Merkez olduğu açıkça yazar.

---

## 2. GitHub Pages'te yayına alma (ilk kurulum)

### Adım 1 – Depo oluşturun
1. https://github.com/new adresine gidin.
2. Depo adı örneği: `jasmine-coiffeur`. **Public** seçin (ücretsiz GitHub Pages için gereklidir).
3. "Create repository" düğmesine tıklayın.

### Adım 2 – Dosyaları yükleyin
**Kolay yol (tarayıcıdan):**
1. Zip dosyasını bilgisayarınızda açın.
2. Yeni deponuzda **"uploading an existing file"** bağlantısına tıklayın.
3. `jasmine-coiffeur` klasörünün **içindeki her şeyi** sürükleyip bırakın.
   - Gizli klasörler (`.github`, `.pages.yml`) da yüklenmelidir. Mac'te Finder'da gizli dosyaları göstermek için `Cmd + Shift + .` tuşlarına basın.
4. "Commit changes" düğmesine tıklayın.

**Komut satırıyla:**
```bash
cd jasmine-coiffeur
git init -b main
git add .
git commit -m "Jasmine Coiffeur web sitesi"
git remote add origin https://github.com/KULLANICI_ADINIZ/jasmine-coiffeur.git
git push -u origin main
```

### Adım 3 – GitHub Pages'i açın
1. Depoda **Settings → Pages** bölümüne gidin.
2. **Source** altında **"GitHub Actions"** seçin.
3. **Actions** sekmesinde "Siteyi yayınla" işinin bitmesini bekleyin (2–3 dakika).
4. Siteniz şu adreste yayında olur: `https://KULLANICI_ADINIZ.github.io/jasmine-coiffeur/`

Alt yol (`/jasmine-coiffeur`) ve site adresi **otomatik** algılanır. Ayar yapmanız gerekmez.

### Adım 4 – Kendi alan adınızı bağlayın (önerilir)
Google'ın `robots.txt` ve `sitemap.xml` dosyalarını doğru okuması için kendi alan adınız (ör. `jasminecoiffeur.com`) önemlidir.
1. Alan adı firmanızın DNS paneline şu kayıtları ekleyin:
   - `www` için **CNAME** → `KULLANICI_ADINIZ.github.io`
   - Kök alan (`@`) için **A** kayıtları → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
2. **Settings → Pages → Custom domain** alanına `www.jasminecoiffeur.com` yazıp kaydedin.
3. DNS doğrulandıktan sonra **Enforce HTTPS** kutusunu işaretleyin.
4. `content/site.json` dosyasındaki `customDomain` alanına alan adınızı yazın (ör. `jasminecoiffeur.com`). Site artık her derlemede bu alan adının köküne ve `https://` adresleriyle üretilir; GitHub'ın alt yolu kullanılmaz.

---

## 3. Yayın sonrası Google ayarları (yerel SEO)

1. **Google Search Console:** https://search.google.com/search-console adresinde sitenizi ekleyin ve `sitemap.xml` adresini gönderin.
2. **Google İşletme Profili:** Profildeki web sitesi alanına yeni site adresinizi yazın. Haritada ve "Kemer kuaför" aramalarında görünürlük için en önemli adım budur.
3. **Instagram, Facebook ve YouTube** biyografilerine site bağlantısını ekleyin.
4. Müşterilerinizden Google yorumu istemek için site, "Google yorumlarını gör" düğmesiyle işletme profilinize bağlanır.

Sitede hazır gelen SEO altyapısı:
- Her sayfaya, her dilde özgün `title` ve `description`
- Canonical adresler ve `hreflang` (tr, en, ru, de, x-default)
- `sitemap.xml` (dil alternatifleriyle) ve `robots.txt`
- Open Graph ve Twitter Card paylaşım görselleri
- Schema.org yapılandırılmış verileri: `BeautySalon` / `HairSalon` / `LocalBusiness` (adres, konum, çalışma saatleri, sosyal hesaplar), her hizmet için `Service` + `OfferCatalog`, `BreadcrumbList`
- 12 mahalle için yerel içerik sayfaları

---

## 3b. Google Analytics 4, Search Console, Yandex ve Bing

Doğrulama kodlarını ve ölçüm kimliğini `content/site.json` dosyasına (ya da Pages CMS → **İşletme Bilgileri** bölümüne) yazmanız yeterli. Kaydettiğinizde site otomatik güncellenir.

| Alan | Nereden alınır? | Örnek |
|---|---|---|
| `gtmContainerId` | tagmanager.google.com → kapsayıcı kimliği | `GTM-MN2M8232` (ayarlı) |
| `ga4MeasurementId` | analytics.google.com → Yönetici → Veri akışları → Web | `G-BWKNR9EETZ` (ayarlı) |
| `googleSiteVerification` | Search Console → "URL ön eki" mülkü → HTML etiketi yöntemi; yalnızca `content="..."` içindeki değer | `abc123...` |
| `yandexVerification` | webmaster.yandex.com → Meta etiket yöntemi | `1a2b3c...` |
| `bingVerification` | bing.com/webmasters → Meta etiket yöntemi (`msvalidate.01`) | `ABCDEF...` |

- **Mevcut kurulum:** Analytics (`G-BWKNR9EETZ`) siteye doğrudan bağlıdır ve WhatsApp, telefon ve randevu olaylarını kendisi gönderir. Bu yüzden Tag Manager içine **ayrıca Google etiketi (GA4) eklemeyin**; eklenirse ziyaretler iki kez sayılır. Tag Manager (`GTM-MN2M8232`) başka etiketler (ör. reklam dönüşümleri) için hazır bekler.
- **Tag Manager'a gelen olaylar:** `page_view` (sayfa içi geçişler), `whatsapp_click`, `phone_click`, `appointment_request` (randevu formu gönderimi). Bunları Tag Manager'da "Özel etkinlik" tetikleyicisiyle GA4 olaylarına bağlayabilirsiniz.
- **Analytics ve KVKK:** Google Tag Manager ve Google Analytics yalnızca ziyaretçi çerez bildiriminde **"Kabul et"** seçerse yüklenir. "Yalnızca gerekli" seçilirse hiçbir ölçüm yapılmaz. IP anonimleştirme açıktır.
- **Search Console:** "Alan adı" türünde bir mülkünüz varsa (DNS ile doğrulandıysa) `googleSiteVerification` alanını boş bırakabilirsiniz.

Ayrıntılı rakip analizi ve yerel SEO planı için bkz. **`docs/SEO-STRATEJISI.md`**.

---

## 4. İçerik güncelleme (teknik bilgi gerekmez)

Değişikliği kaydettiğiniz anda site **otomatik olarak yeniden derlenir** ve 2–3 dakika içinde yayına girer.

### Yöntem A – Pages CMS paneli (önerilen)
1. https://app.pagescms.org adresine gidin ve **GitHub hesabınızla** giriş yapın.
2. `jasmine-coiffeur` deposunu seçin.
3. Soldaki menüde şu bölümler görünür: **Fiyatlar, Galeri, Müşteri Yorumları, Kampanyalar, İşletme Bilgileri, Hizmetler.**
4. Fotoğraflar doğrudan panelden yüklenebilir. Fotoğraflar `public/images/` klasörüne kaydedilir.

Panel ayarları depodaki `.pages.yml` dosyasındadır. Giriş, GitHub hesabınızla yapılır. Erişim, depoya yetkisi olan kişilerle sınırlıdır.

### Yöntem B – GitHub web arayüzü
Depoda ilgili dosyayı açın, sağ üstteki ✏️ kalem simgesine tıklayın, değiştirin ve **Commit changes** düğmesine tıklayın.

| Ne değişecek? | Dosya |
|---|---|
| Fiyatlar | `content/prices.json` → ilgili hizmetin `"price": ""` alanına, ör. `"1.500 ₺"` |
| Telefon, adres, saatler, sosyal medya, harita | `content/site.json` |
| Hizmet adları ve açıklamaları (4 dil) | `content/services.json` |
| Galeri | `content/gallery.json` |
| Müşteri yorumları | `content/testimonials.json` |
| Kampanyalar | `content/campaigns.json` |
| Arayüz metinleri ve çeviriler | `src/i18n/dictionaries.ts` |
| Mahalle (yerel SEO) metinleri | `src/data/neighborhoods.ts` |

### Fotoğraf ekleme
1. Fotoğrafı yükleyin. Galeri için `public/images/gallery/`, hizmet kategorileri için `public/images/services/` klasörünü kullanın. GitHub'da: klasörü açın → **Add file → Upload files**.
   - JPG veya PNG, mümkünse en az 1600 px genişlikte olmalıdır. Dosya adında Türkçe karakter ve boşluk kullanmayın (ör. `balyaj-1.jpg`).
2. **Galeri için** `content/gallery.json` dosyasına bir kayıt ekleyin:
```json
{
  "type": "photo",
  "src": "/images/gallery/balyaj-1.jpg",
  "category": "balayage",
  "alt": { "tr": "Bal tonlarında balyaj – Jasmine Coiffeur Kemer", "en": "Honey balayage – Jasmine Coiffeur Kemer", "ru": "", "de": "" }
}
```
   **Öncesi/sonrası** için `"type": "before-after"` yazın; `"before"` ve `"after"` alanlarına fotoğraf yollarını girin.
   Kategoriler: `haircut, coloring, balayage, ombre, highlights, keratin, botox, bridal, makeup, skincare, nails, salon`
3. **Hizmet kategorisi fotoğrafı için** `content/services.json` dosyasında ilgili kategorinin `"image": ""` alanına yolu yazın, ör. `"/images/services/boya.jpg"`.
4. **Ana sayfa büyük fotoğrafı için** yeni fotoğrafı `public/images/hero/` klasörüne yükleyin ve `content/site.json` dosyasındaki `heroImage` alanını güncelleyin.

Yüklenen her fotoğraf, derleme sırasında otomatik olarak **AVIF + WebP** biçimine ve 480/960/1600/2400 px genişliklerine dönüştürülür. Fotoğraflar tembel yükleme (lazy loading) ile yüklenir.

> Gerçek müşteri fotoğraflarını müşterinin izniyle yayınlayın. Gerçek çalışma olmayan bir görsel eklerseniz `"sample": true` yazın; görselin üzerinde "Örnek görsel" etiketi görünür.

### Müşteri yorumu ekleme
Yalnızca gerçek ve izin alınmış yorumları ekleyin:
```json
{ "name": "Ayşe K.", "text": { "tr": "Yorum metni…", "en": "", "ru": "", "de": "" }, "source": "Google", "date": "2026-12" }
```

### Kampanya ekleme
`content/campaigns.json` dosyasında `"active": true` yapın, başlığı ve metni yazın. Bitiş tarihi (`validUntil`, ör. `2027-01-31`) geçince kampanya, bir sonraki derlemede otomatik olarak kalkar.

---

## 5. Bilgisayarda çalıştırma (geliştirici için)

Gereken: **Node.js 20 veya üstü** (https://nodejs.org)

```bash
npm install        # bağımlılıkları kurar (ilk seferde)
npm run dev        # http://localhost:3000 adresinde geliştirme sunucusu
npm run build      # out/ klasörüne yayına hazır statik site üretir
npm start          # out/ klasörünü yerelde sunar
npm run lint       # TypeScript tür denetimi
```

Alt yolla test etmek için:
```bash
BASE_PATH=/jasmine-coiffeur SITE_URL=https://kullanici.github.io/jasmine-coiffeur npm run build
```

### Klasör yapısı
```
content/                 ← Düzenlenebilir içerik (JSON)
public/images/           ← Fotoğraflar (hero, brand, gallery, services)
scripts/                 ← Görsel optimizasyonu ve derleme sonrası işlemler
src/app/[lang]/          ← Sayfalar (her dil için otomatik üretilir)
src/components/          ← Header, Footer, Form, Galeri, Harita, Çerez onayı…
src/i18n/                ← Dil ayarları ve 4 dilde arayüz metinleri
src/data/neighborhoods.ts← 12 mahalle için yerel SEO içerikleri
src/lib/                 ← SEO, içerik, WhatsApp yardımcıları
.github/workflows/       ← Otomatik GitHub Pages yayını
.pages.yml               ← Pages CMS panel ayarları
```

---

## 6. Güvenlik, gizlilik ve erişilebilirlik

- **KVKK:** Aydınlatma metni, gizlilik ve çerez politikası `/privacy/` sayfasında 4 dilde yer alır. Randevu formu, aydınlatma metni onayı olmadan gönderilmez. **Yayından önce metinlerin bir hukukçu tarafından kontrol edilmesi önerilir.**
- **Çerezler:** Sitede analitik veya reklam çerezi yoktur. Google Haritalar yalnızca ziyaretçi onay verirse yüklenir. Onay yoksa harita yerine yol tarifi bağlantısı gösterilir. Tercih, alt bilgideki "Çerez tercihleri" bağlantısından değiştirilebilir.
- **Form güvenliği:** Doğrulama, karakter temizleme, uzunluk sınırları, gizli alan (honeypot) ve süre kontrolü vardır. Veri saklanmaz.
- **Erişilebilirlik:** Klavyeyle gezinme, "İçeriğe geç" bağlantısı, görünür odak çerçeveleri, form etiketleri ve hata mesajları, ARIA nitelikleri, `prefers-reduced-motion` desteği ve tüm görsellerde alt metin bulunur.

---

## 7. Bilinen sınırlamalar ve sonraki adımlar

- **Gerçek zamanlı rezervasyon** (takvim ve dolu saat kontrolü) bu sürümde yoktur. Randevular WhatsApp üzerinden onaylanır. İleride Google Calendar, Calendly veya bir salon yazılımı (Fresha, Booksy vb.) entegre edilebilir.
- **Google yorumlarının siteye otomatik çekilmesi** Google Places API anahtarı ve bir sunucu gerektirir. Bu nedenle yorumlar elle eklenir; site ayrıca Google profilinize bağlantı verir.
- Rusça ve Almanca çeviriler doğal ve turist odaklı yazılmıştır. Yayından önce anadili bu dillerden olan bir müşteriye göz attırmanız iyi olur.
