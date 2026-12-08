# SOLITUDE — Almanca Müşteri Kazanma (Akquise) & E-Posta İmza Kitabı

Bu dosya Gewerbe sürecini tamamladıktan sonra yerel işletmelere (Gerlingen, Stuttgart, Leonberg, Ditzingen) ulaşırken kullanacağın hazır, kopyala-yapıştır Almanca satış şablonlarını içerir.

> **Önemli Strateji ("Truva Atı" Yöntemi):** Hiçbir esnaf "Web sitesi lazım mı?" diye soran soğuk maili okumaz. Ama kendi işletmesi için ücretsiz hazırlanmış modern bir ana sayfa taslağının ekran görüntüsünü gördüğünde mutlaka geri döner.

---

## 1. İlk Temas E-Postası ("Truva Atı" — Konsept Taslak Gönderimi)

**Kullanım Notu:** İşletmenin mevcut sitesindeki 1–2 somut sorunu (ör. "Nicht sicher" uyarısı veya mobilde taşan yazı) nazikçe belirt ve ekte onlar için hazırladığın modern taslağın ekran görüntüsünü gönder.

**Konu (Betreff):**
`Kurzer Entwurf für [Firmenname] – Ihre Website auf dem Smartphone`

**Metin:**
```text
Guten Tag [Herr/Frau Nachname / liebes Team von Firmenname],

bei meiner Suche nach Betrieben in [Gerlingen / Stuttgart] bin ich auf Ihre Website gestoßen. Dabei ist mir aufgefallen, dass die Seite auf dem Smartphone aktuell schwer lesbar ist [ODER: im Browser als „Nicht sicher“ markiert wird] – was leider oft dazu führt, dass potenzielle Neukunden direkt abspringen.

Ich habe mir erlaubt, für [Firmenname] unverbindlich einen ersten modernen Design-Entwurf zu erstellen, damit Sie sofort sehen, wie Ihr Auftritt heute wirken könnte (Screenshot im Anhang).

Falls Ihnen die Richtung gefällt, stelle ich Ihnen das Konzept gerne in einem kurzen 10-Minuten-Telefonat vor oder sende Ihnen den Link zur Live-Vorschau.

Viele Grüße aus Gerlingen
[Vorname Nachname]
SOLITUDE — Webdesign & Digitale Präsenz
Web: https://bysolitude.de
Tel: [Telefonnummer]
```

---

## 2. Nazik Hatırlatma E-Postası (4 Gün Sonra Takip / Follow-Up)

```text
Guten Tag [Herr/Frau Nachname],

ich wollte kurz nachfragen, ob mein Design-Entwurf für [Firmenname] letzte Woche bei Ihnen angekommen ist.

Gerade auf dem Handy suchen viele Kunden heute direkt nach [Branche, z. B. Sanitär / Restaurant] in der Nähe – mit dem neuen Layout wären Ihre Telefonnummer und Leistungen sofort mit einem Klick erreichbar.

Haben Sie diese Woche kurz 10 Minuten für einen kurzen Austausch?

Beste Grüße
[Vorname Nachname]
SOLITUDE — Webdesign & Digitale Präsenz
```

---

## 3. Yüz Yüze Dükkan Ziyareti / Telefon Açılış Konuşması (Esnaf Dili)

**Türkçe Hazırlık:** Kartvizitini (`templates/visitenkarte.html`) bastırıp yanına al. Tablet veya telefonunda o işletme için hazırladığın taslağı açık tut.

```text
„Hallo, guten Tag! Ich bin [Vorname] von SOLITUDE hier aus [Gerlingen].
Ich habe gesehen, dass Ihre aktuelle Website auf dem Handy leider nicht optimal angezeigt wird, und habe einfach mal einen kostenlosen Vorschlag für Ihren Betrieb gebaut.
Darf ich Ihnen das kurz für 30 Sekunden zeigen?“
```

*(Eğer "Şimdi vaktim yok" derse, tartışma; sadece kartvizitini bırak:)*
```text
„Kein Problem, ich will Sie nicht aufhalten. Hier ist meine Karte – ich schicke Ihnen den Link gerne kurz per E-Mail, dann können Sie es sich in Ruhe abends anschauen.“
```

---

## 4. Profesyonel HTML E-Posta İmzası (`kontakt@bysolitude.de`)

Bunu mail istemcinin (Zoho Mail / IONOS Webmail / Apple Mail) imza ayarlarına yapıştırabilirsin:

```html
<table cellpadding="0" cellspacing="0" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; color: #0A0B0E; font-size: 13px; line-height: 1.5;">
  <tr>
    <td style="padding-right: 14px; border-right: 2px solid #2563EB;">
      <strong style="font-size: 14px; letter-spacing: 0.08em;">SOLITUDE</strong><br />
      <span style="font-size: 11px; color: #525866;">Webdesign &amp; Digitale Präsenz</span>
    </td>
    <td style="padding-left: 14px;">
      <strong>[Vorname Nachname]</strong> · Inhaber<br />
      <span style="color: #525866;">70839 Gerlingen · Region Stuttgart</span><br />
      <a href="https://bysolitude.de" style="color: #2563EB; text-decoration: none;">bysolitude.de</a> ·
      <a href="mailto:kontakt@bysolitude.de" style="color: #0A0B0E; text-decoration: none;">kontakt@bysolitude.de</a> ·
      <span>[+49 170 0000000]</span>
    </td>
  </tr>
</table>
```
