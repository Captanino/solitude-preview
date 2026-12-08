# SOLITUDE — Profesyonel Marka & Ajans Paketi

**Marka:** `SOLITUDE` — *Webdesign & Digitale Präsenz*  
**Tasarım Dili:** Land-book.com (Mimari Minimalizm) × MotionSites.ai (Kinetik Derinlik & Mikro Etkileşimler)  
**Hedef Pazar:** Gerlingen · Stuttgart · Baden-Württemberg yerel işletmeleri

---

## İlk Nereye Bakmalısın? (Tek Kapı)

1. **Marka Kontrol Merkezi (Komuta Paneli):** [`START-HIER.html`](START-HIER.html) dosyasını tarayıcıda aç — her dosya, canlı demo, PDF şablonu ve kalan 6 resmiyet adımı tek ekranda.
2. **Görsel Marka Kitabı:** [`brand-guidelines.html`](brand-guidelines.html) — logolar, arka plan test aracı, renkler ve tipografi.
3. **PNG İndirme Aracı (Offline):** [`assets/export-png.html`](assets/export-png.html) — tüm logoları, LinkedIn/Google kapaklarını ve WhatsApp profil görsellerini tek tıkla PNG indir.
4. **Ana Ajans Web Sitesi:** [`website/index.html`](website/index.html) (ve canlıya yüklenmeye hazır paket: [`dist/index.html`](dist/index.html)).
5. **Resmiyet & Canlıya Çıkış Yol Haritası:** [`operasyon-ve-resmiyet-kiti.md`](operasyon-ve-resmiyet-kiti.md) & [`domain-ve-kurulum-rehberi.md`](domain-ve-kurulum-rehberi.md).

---

## Klasör Haritası

```text
Marka/
├── START-HIER.html                    # Marka Kontrol Merkezi (Command Center + Checklist)
├── README.md                          # Bu dosya (Genel rehber)
├── BRAND_BIBLE.md                     # Marka stratejisi, konumlandırma ve fiyat mimarisi
├── operasyon-ve-resmiyet-kiti.md      # DPMA, Gerlingen Kleingewerbe, ELSTER, Geschäftskonto & Deploy
├── domain-ve-kurulum-rehberi.md       # DNS sonuçları, GoDaddy/IONOS/Cloudflare & Zoho Mail kurulumu
├── social-media-ve-profil-kiti.md     # Google Unternehmensprofil, WhatsApp Business & LinkedIn metinleri
├── brand-guidelines.html              # İnteraktif Görsel Marka Kitabı (Brand Book)
├── assets/
│   ├── brand-tokens.css               # Renk, font ve gölge tasarım değişkenleri
│   ├── export-png.html                # Offline tek tıkla PNG dönüştürücü
│   ├── logos/                         # 9 adet vektörel SVG logo, favicon ve OpenGraph kartı
│   └── social/                        # LinkedIn, WhatsApp, Google Business ve Instagram SVG seti
├── website/
│   ├── index.html                     # SOLITUDE ana ajans vitrin sitesi (Almanca)
│   ├── styles.css                     # Obsidian/Alabaster tasarım + grain + animasyonlar
│   ├── app.js                         # Vorher/Nachher slider, spotlight, magnetic CTA, FAQ, form
│   ├── 404.html / robots.txt / sitemap.xml / site.webmanifest
│   ├── impressum.html                 # § 5 DDG uyumlu Impressum şablonu
│   ├── datenschutz.html               # DSGVO uyumlu gizlilik şablonu
│   └── demos/
│       ├── weber-sanitaer.html        # Konsept Demo 1: Handwerk (Gerlingen)
│       ├── osteria-vela.html          # Konsept Demo 2: Gastronomie (Stuttgart)
│       └── praxis-keller.html         # Konsept Demo 3: Zahnarztpraxis (Leonberg)
├── templates/
│   ├── website-audit-report.html      # „Truva Atı“ Website-Check A4 PDF Raporu
│   ├── visitenkarte.html              # 85×55 mm baskıya hazır çift yüzlü kartvizit (PDF)
│   ├── angebot-und-rechnung.html      # A4 interaktif Teklif & Fatura (§ 19 UStG uyumlu, PDF)
│   ├── projektvertrag.html            # A4 Webdesign Proje Sözleşmesi & Sipariş Onayı (PDF)
│   ├── kunden-fragebogen.html         # 10 dakikalık Müşteri Briefing Formu (PDF)
│   ├── musteri-takip.csv              # Excel uyumlu yerel işletme takip tablosu (UTF-8 BOM)
│   └── akquise-skripte.md             # Almanca ilk temas mailleri, dükkan konuşması ve HTML imza
├── scripts/
│   └── build-deploy.ps1               # Tek komutla canlıya hazır dist/ paketi oluşturucu
└── dist/                              # Cloudflare Pages / Netlify sürükle-bırak yayın çıktısı
```
