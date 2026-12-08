# SOLITUDE — Marka Kitabı (Brand Bible v1.0)

Bu rehber, **SOLITUDE** markasının stratejik temelini, görsel dilini, fiyatlandırma yapısını ve Almanya’daki resmi çıkış (Kleingewerbe) yol haritasını özetler.

---

## 1. Marka Mimarisi: SOLITUDE vs. CAPTAN

- **SOLITUDE (B2B Web Ajansı):** Yerel işletmelere (zanaatkarlar, restoranlar, klinikler, avukatlar, oto servisleri) yüksek güven veren ciddi, mimari, kurumsal marka.
- **CAPTAN (Kişisel Yaratıcı Kimlik):** Oyun, içerik üretimi ve kişisel deneysel projeler için ayrı kalır. İki dünya birbirine karıştırılmaz.
- **Marka Adı Kuralı:** İsim tek kelimedir: **`SOLITUDE`**. Yanına "Digital" veya "Media" eklenmez; işi her zaman sabit alt imza (*Tagline*) açıklar:
  > **SOLITUDE** — *Webdesign & Digitale Präsenz*

---

## 2. Konumlandırma & Marka Sesi

- **Hedef Kitle:** Gerlingen, Stuttgart, Leonberg ve Ditzingen çevresinde web sitesi 2010’lardan kalma olan, mobilde bozuk açılan veya SSL ("Nicht sicher") uyarısı veren yerel KOBİ’ler.
- **Ana Vaat (Almanca Hero):**
  > *"Websites mit Charakter. Gebaut für lokale Unternehmen."*
- **Konuşma Tarzı (Tone of Voice):**
  - Müşteriyi SEO/HTML/Backend jargonuyla boğmaz.
  - Doğrudan sonuca odaklanır: **Hızlı açılış (< 0,8 s), mobilde kusursuz görünüm, Google’da bulunabilirlik ve daha fazla telefon/randevu talebi.**

---

## 3. Görsel Kimlik Sistemi (Land-book × MotionSites.ai)

Tüm renk ve tipografi sabitleri [`assets/brand-tokens.css`](assets/brand-tokens.css) içinde tanımlıdır:

| Rol | İsim | HEX Kodu | Kullanım |
| :--- | :--- | :--- | :--- |
| Koyu Zemin | **Obsidian** | `#0A0B0E` | Hero, koyu bento kartları, kartvizit ön yüzü |
| Koyu Kart | **Carbon** | `#12141A` | Bento kartları, form yüzeyi |
| Açık Zemin | **Warm Alabaster** | `#F6F5F1` | Portföy/paket bölümleri, kartvizit arka yüzü |
| Ana Vurgu | **Precision Cobalt** | `#2563EB` | CTA butonları, ikon çekirdeği, aktif bağlantılar |
| Durum Rozeti | **Signal Emerald** | `#10B981` | Müsaitlik durumu, PageSpeed 99/100 göstergesi |

**Yazı Tipleri:**
- Başlıklar & Logo: **Plus Jakarta Sans** (600 / 700 / 800)
- Editoryal Vurgu: **Instrument Serif** (*Italic* — tek kelimelik vurgu kelimeleri)
- Gövde Metni: **Inter** (400 / 500 / 600)
- Teknik Etiketler & Sayılar: **JetBrains Mono** (400 / 500)

*(Not: Siteyi canlıya almadan önce Google Fonts dosyalarını DSGVO uyumu için kendi sunucunuza indirip lokal olarak sunmanız önerilir.)*

---

## 4. Fiyatlandırma Merdiveni (§ 19 UStG)

Almanya’da **Kleinunternehmerregelung (§ 19 UStG)** kapsamında başlandığında KDV (Umsatzsteuer) eklenmez; teklif ve faturalarda mutlaka *"Gemäß § 19 UStG wird keine Umsatzsteuer ausgewiesen"* ifadesi yer alır (`templates/angebot-und-rechnung.html` içinde hazırdır):

1. **Starter (Basis-Präsenz) — `ab 690 €`:** Tek sayfalık (One-Pager) modern işletme sitesi, mobil uyum, iletişim formu, SSL.
2. **Business (Komplett-Paket) — `ab 1.290 €`:** 5 sayfaya kadar çok sayfalı site, yerel SEO, Google İşletme Profili optimizasyonu, dönüşüm odaklı Almanca metinler.
3. **Care & Wartung (Opsiyonel) — `39 € / Monat`:** Hosting yönetimi, yedekleme, güvenlik ve aylık küçük metin/fotoğraf güncellemeleri. (İlk 5–10 müşteriden sonra düzenli pasif gelir sağlar.)

---

## 5. Resmi Çıkış (Kleingewerbe) Kontrol Listesi

Satış yapmadan önce kenarda hazır bekleyecek olan resmi adımlar:

1. **DPMA Marka Kontrolü:** [register.dpma.de](https://register.dpma.de) üzerinden Almanya’da IT/Webdesign sınıfında (Nizza-Klasse 42) birebir `SOLITUDE` çakışması olup olmadığını kontrol et.
2. **Gewerbeanmeldung (Gerlingen / Belediye):**
   - Faaliyet tanımını (*Tätigkeit*) dar tutma, şunu yazdır:
     `Webdesign, Erstellung und Pflege von Websites sowie digitale Medienberatung`
3. **Finanzamt (Fragebogen zur steuerlichen Erfassung):**
   - ELSTER üzerinden doldurulur, Kleinunternehmer (§ 19 UStG) seçilir ve sana resmi **Steuernummer** gelir.
4. **Sigorta & Gelir Sınırı Kontrolü:**
   - Aile sigortası (Familienversicherung) veya öğrencilik/destek durumun varsa, ek gelir sınırlarını başvuru öncesi kontrol etmeyi unutma.
5. **Impressum & Datenschutz:**
   - Web sitesini herkese açık reklamlarla yayına almadan önce `website/impressum.html` ve `website/datenschutz.html` içindeki tüm `[HIER EINTRAGEN]` alanlarını gerçek ad-soyad ve adresinle eksiksiz doldur. (Almanya’da eksik Impressum ceza/Abmahnung sebebidir.)
