# SOLITUDE — Domain, Hosting ve Kurumsal E-Posta Kurulum Rehberi

Bu rehber, **`SOLITUDE`** markasını internete en profesyonel ve en ekonomik şekilde çıkarmak için hazırlanmıştır.

---

## 1. Canlı DNS Kontrol Sonuçları (Hangisi Boşta?)

Bu proje hazırlanırken `.de` ve global uzantılar için DNS NS kayıtları kontrol edildi. Sonuç tablosu:

| Domain | Durum (NS Kontrolü) | Not |
| :--- | :--- | :--- |
| `solitude.de` | **Dolu (Park)** | `ns1.sedoparking.com` — Büyük ihtimalle yüksek fiyata satılık |
| `solitude.studio` | **Dolu (Broker)** | `ns2.afternic.com` — Satılık/Afternic |
| `solitude.agency` | **Dolu** | Aktif kullanımda |
| `solitude.design` | **Dolu** | GoDaddy NS üzerinde kayıtlı |
| `solitude.dev` | **Dolu** | Cloudflare NS üzerinde kayıtlı |
| `solitude.co` | **Dolu** | Afternic üzerinde |
| `solitude.works` | **Dolu** | Porkbun üzerinde |
| **`bysolitude.de`** | **Muhtemelen Boşta** | **1 Numaralı Öneri** — Kısa, tire yok, şık, marka adı `SOLITUDE` kalır |
| `by-solitude.de` | **Muhtemelen Boşta** | Alternatif tireli versiyon |
| `wearesolitude.de` | **Muhtemelen Boşta** | Ajans havası yüksek alternatif |
| `studio-solitude.de` | **Muhtemelen Boşta** | Stüdyo odaklı alternatif |
| `solitudestudio.de` | **Muhtemelen Boşta** | Tiresiz stüdyo alternatifi |
| `madebysolitude.de` | **Muhtemelen Boşta** | İmza tarzı alternatif |

> **Önemli:** DNS kaydı bulunmaması (%95 boşta demektir ama kesin satın alma öncesi) GoDaddy, IONOS veya DENIC üzerinden anlık sepete ekleyerek fiyatı teyit etmen gerekir. Bu klasördeki tüm şablonlar varsayılan olarak `bysolitude.de` ve `kontakt@bysolitude.de` kullanır; farklı bir domain alırsan tek bir "Bul ve Değiştir" (Find & Replace) ile güncelleyebilirsin.

---

## 2. GoDaddy mi, IONOS mu, Cloudflare mı?

Sorunda **GoDaddy.com** paylaştığın için dürüst karşılaştırma:

- **GoDaddy.com:** Arayüzü kolaydır, ilk yıl `.de` domaini genelde kampanyalı ucuzdur (~1–5 €), **ancak** yenileme (2. yıl) ücretleri ve e-posta (Microsoft 365 / Workspace) eklentileri pahalıdır (~15–20 €/yıl + mail ücreti).
  - *GoDaddy’den alacaksan:* Sepette önerilen "Domain Privacy", "Website Builder" ve "E-Mail eklentisi" kutucuklarının hepsini **kapat/reddet**. Sadece çıplak domaini al!
- **IONOS.de (Almanya Esnaf Standardı):** `.de` domaini + 1 adet gerçek posta kutusu (`kontakt@bysolitude.de`) ilk yıl çok ucuzdur (~1 €/ay). Sonraki yıl ~5–6 €/ay civarına gelir. Kurulumu en zahmetsiz yoldur.
- **Cloudflare / Namecheap + Ücretsiz Hosting + Zoho Mail (En Ekonomik):** Domaini ucuz bir kayıtçıdan (ör. IONOS sadece domain veya Porkbun/Namecheap) alıp siteni **ücretsiz** yayınlarsın, maili de ücretsiz bağlarsın.

---

## 3. Adım Adım Sıfır Maliyete Yakın Kurulum (Profesyonel Yol)

### Adım A: Domaini Al
Tercihen **`bysolitude.de`** (ve bütçe varsa koruma amaçlı `by-solitude.de`) domainini satın al. `.de` kayıtlarında DENIC gereği kendi gerçek adın, soyadın ve Gerlingen adresin girilmelidir (herkese açık WHOIS’te gizlenir).

### Adım B: Web Sitesini Ücretsiz Yayınla (Cloudflare Pages veya Netlify)
1. `c:\Users\fatih\Desktop\is\Marka` klasörünün yapısını koruyarak (**`assets/`**, **`website/`**, **`brand-guidelines.html`** — veya sadece yayınlanacak dosyaları tek bir kök klasörde toplayarak) Cloudflare Pages veya Netlify’a yükle.
   - *İpucu:* `website/index.html` dosyası bir üst klasördeki `../assets/` dosyalarını okuduğu için, tüm `Marka` klasörünü deploy edip root yönlendirmesini ayarlamak yerine yayın paketinde `assets/` klasörünü `website/` içine kopyalayıp yolları `./assets/` yapmak istersen bunu tek komutla halledebilirsin; ya da doğrudan tüm `Marka` klasörünü yükleyip ziyaretçiyi kökten `website/` sayfasına yönlendirebilirsin.
2. Dashboard üzerinden **"Custom Domain"** kısmına `bysolitude.de` ve `www.bysolitude.de` ekle. SSL (HTTPS kilidi) otomatik aktif olur.

### Adım C: `kontakt@bysolitude.de` Kurumsal E-Posta Kurulumu
Esnafa asla `@gmail.com` ile yazma. İki seçenek:

1. **Kolay Yol (IONOS Mail):** Domaini IONOS’tan paketli aldıysan panelden `kontakt@bysolitude.de` kutusunu 2 tıkla açarsın.
2. **Ücretsiz Yol (Zoho Mail EU Forever Free):**
   - [zoho.com/mail](https://www.zoho.com/mail/) üzerinden **"Forever Free Plan"** (5 kullanıcıya kadar ücretsiz, EU veri merkezi `zoho.eu`) seç.
   - Domainini (`bysolitude.de`) ekle.
   - Domain aldığın yerdeki **DNS Yönetimi** ekranına Zoho’nun vereceği şu 4 kaydı ekle (örnek yapı):
     - **TXT (Doğrulama):** `zoho-verification=...`
     - **MX Kayıtları:** `mx.zoho.eu` (Priority 10), `mx2.zoho.eu` (Priority 20), `mx3.zoho.eu` (Priority 50)
     - **SPF (TXT):** `v=spf1 include:zoho.eu ~all`
     - **DKIM (TXT):** Zoho panelinin ürettiği `zmail._domainkey` anahtarı
     - **DMARC (TXT - `_dmarc`):** `v=DMARC1; p=none; rua=mailto:kontakt@bysolitude.de`
   - Son olarak `templates/akquise-skripte.md` içindeki HTML imzayı Zoho Mail imza ayarlarına yapıştır.
