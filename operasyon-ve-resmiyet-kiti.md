# SOLITUDE — Resmiyet & Canlıya Çıkış Operasyon Kiti (Almanya)

Şu an **SOLITUDE** markasının tüm görsel, dijital, satış ve sözleşme altyapısı tamamlandı. Aşağıda, sıfır hata ile resmiyete geçip ilk müşteriyi almak için izleyeceğin **3 aşamalı net yol haritası** yer alıyor.

---

## Aşama 1: Gewerbe Öncesi (Bugün — Sıfır Risk)

1. **DPMA Marka Kontrolü (Ücretsiz):**
   - [register.dpma.de](https://register.dpma.de) (Einsteigerrecherche) sayfasından Almanya’da Nizza-Klasse **42** (Webdesign/IT) altında birebir `SOLITUDE` tescili olup olmadığını 1 dakikada kontrol et.
2. **Domain Kilitleme (`bysolitude.de`):**
   - [domain-ve-kurulum-rehberi.md](domain-ve-kurulum-rehberi.md) içindeki adımlarla `bysolitude.de` alan adını (IONOS veya GoDaddy'den eklentisiz çıplak domain olarak) kap.
3. **İlk 20 Hedef İşletme Listesi:**
   - Gerlingen, Leonberg ve Ditzingen bölgesinde Google Haritalar’da "Web sitesi" linkine tıklayınca açılmayan, `http://` (Güvenli Değil) yazan veya mobilde bozuk görünen 20 işletmeyi [templates/musteri-takip.csv](templates/musteri-takip.csv) dosyasına ekle. *(Satış yapmaya henüz başlama, sadece listeyi hazırla.)*

---

## Aşama 2: Resmiyet Haftası (Gerlingen — Kleingewerbe)

1. **Gewerbeanmeldung (Belediye / Gewerbeamt Gerlingen):**
   - Online veya randevu ile şahıs işletmesi (**Einzelunternehmen / Kleingewerbe**) kaydı yaptır (genelde 20–50 € harç).
   - **Faaliyet Alanı (*Angemeldete Tätigkeit*)** satırına geniş kapsamlı şu metni yazdır:
     `Webdesign, Erstellung und Pflege von Websites sowie digitale Medienberatung`
2. **Finanzamt (ELSTER — *Fragebogen zur steuerlichen Erfassung*):**
   - Gewerbe sonrası vergi dairesine ELSTER üzerinden dijital form gönderilir.
   - **Kleinunternehmerregelung (§ 19 UStG)** seçeneğini işaretle (yıllık ciro sınırları içinde kaldığın sürece faturalara %19 KDV eklemezsin; senin için dev kolaylık).
   - Sana resmi **Steuernummer** tahsis edilir.
3. **Ayrı İş Bankası Hesabı (Geschäftskonto):**
   - Kişisel hesabını karıştırma; vergi takibi için ayrı bir hesap aç (örneğin **Finom**, **Kontist**, **N26 Business** veya yerel Sparkasse/Volksbank — komisyon ve şartları güncel olarak karşılaştır).
   - Hesap IBAN'ını [templates/angebot-und-rechnung.html](templates/angebot-und-rechnung.html) alt kısmına yaz.
4. **Sigorta & Gelir Sınırı Kontrolü:**
   - Aile sigortası (*Familienversicherung*) veya öğrencilik/devlet desteği durumun varsa, aylık/yıllık ek gelir sınırlarını başvuru öncesi kontrol et.
5. **Yasal Sayfaları Doldurma (`Impressum` & `Datenschutz`):**
   - [website/impressum.html](website/impressum.html) ve [website/datenschutz.html](website/datenschutz.html) içindeki tüm `[HIER EINTRAGEN]` alanlarını gerçek adın, soyadın, Gerlingen adresin ve telefonunla eksiksiz doldur.

---

## Aşama 3: Canlıya Çıkış & İlk Müşteriler

1. **DSGVO Uyumlu Font Kontrolü (Önemli):**
   - Almanya'da Google Fonts'u doğrudan Google sunucularından çekmek yerine font dosyalarını (`.woff2`) indirip `assets/fonts/` içine koyarak `@font-face` ile kendi sunucundan sunman Abmahnung riskini sıfırlar.
2. **Tek Komutla Yayına Hazır Paket (`dist/`):**
   - `website/` içinde değişiklik yaptıktan sonra PowerShell'de şu komutu çalıştır:
     ```powershell
     powershell -ExecutionPolicy Bypass -File "scripts\build-deploy.ps1"
     ```
   - Bu komut tüm yolları düzenlenmiş, kendi kendine yeten **`dist/`** klasörünü üretir. **`dist/` klasörünü doğrudan Cloudflare Pages veya Netlify'a sürükle-bırak yaparak** ücretsiz yayınlayabilirsin.
3. **Kurumsal E-Posta & Sosyal Profiller:**
   - `kontakt@bysolitude.de` adresini Zoho Mail EU veya IONOS üzerinden aktif et ([domain-ve-kurulum-rehberi.md](domain-ve-kurulum-rehberi.md)).
   - [assets/export-png.html](assets/export-png.html) ile PNG dosyalarını indirip [social-media-ve-profil-kiti.md](social-media-ve-profil-kiti.md) kopyalarıyla **Google Unternehmensprofil** ve **WhatsApp Business** profillerini aç.
4. **İlk 10 "Truva Atı" Hamlesi:**
   - Listedeki en kötü siteli 5–10 işletmeye [templates/website-audit-report.html](templates/website-audit-report.html) ile 5 dakikalık özel PDF raporu üret ve [templates/akquise-skripte.md](templates/akquise-skripte.md) metniyle gönder.
   - Müşteri "Evet" dediğinde sırasıyla: [templates/angebot-und-rechnung.html](templates/angebot-und-rechnung.html) (Teklif) → [templates/projektvertrag.html](templates/projektvertrag.html) (Sözleşme) → [templates/kunden-fragebogen.html](templates/kunden-fragebogen.html) (Briefing) → %50 Ön Ödeme Faturası.
