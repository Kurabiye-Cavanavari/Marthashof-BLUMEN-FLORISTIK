# Image Replacement Guide
**Blumen Floristik Marthashof – Website**

Alle Bilder liegen zentral im Ordner `/images`. Du kannst sie jederzeit durch eigene Fotos ersetzen, **ohne Code zu ändern**, solange du den **gleichen Dateinamen** behältst.

---

## Ordnerstruktur

```
images/
├── hero/
│   └── hero-flowers.jpg          ← Hintergrund Hero-Bereich (1920×1280, JPG/WebP)
│
├── bouquets/
│   ├── romantic.jpg              ← Romantisches Bouquet (800×1000)
│   ├── birthday.jpg              ← Geburtstagsblumen   (800×1000)
│   └── custom.jpg                ← Individuelles Design (800×1000)
│
├── about/
│   └── about.jpg                 ← Über-uns Foto (1000×1250)
│
├── gallery/
│   ├── g1.jpg
│   ├── g2.jpg
│   ├── g3.jpg
│   ├── g4.jpg
│   ├── g5.jpg
│   └── g6.jpg                    ← Galerie 1–6 (je ~800×800 oder größer)
│
└── logo/
    └── favicon.png               ← Browser-Tab-Icon (32×32 oder 64×64 PNG)
```

---

## So tauschst du Bilder aus

1. Öffne den Ordner `images/`.
2. Lösche das alte Bild (z. B. `hero/hero-flowers.jpg`) **oder** überschreibe es einfach.
3. Speichere dein neues Bild **unter exakt demselben Dateinamen**.
4. Lade die Webseite neu (Browser-Cache leeren mit `Strg + F5`).

> Tipp: Behalte ähnliche Seitenverhältnisse bei, damit das Layout sauber bleibt.

---

## Empfohlene Bildgrößen

| Bereich     | Datei                          | Empfohlene Größe | Format     |
|-------------|--------------------------------|------------------|------------|
| Hero        | `hero/hero-flowers.jpg`        | 1920 × 1280 px   | JPG / WebP |
| Bouquets    | `bouquets/*.jpg`               | 800 × 1000 px    | JPG        |
| About       | `about/about.jpg`              | 1000 × 1250 px   | JPG        |
| Galerie     | `gallery/g1.jpg` … `g6.jpg`    | 800 × 800–1200 px| JPG        |
| Favicon     | `logo/favicon.png`             | 64 × 64 px       | PNG        |

---

## Optimierungs-Tipps

* Bilder vor dem Upload komprimieren — z. B. mit:
    * <https://tinypng.com>
    * <https://squoosh.app>
* Nutze **WebP** für noch bessere Performance (umbenennen zu `.jpg` ist nicht nötig — du kannst die Datei `hero-flowers.webp` nennen, dann musst du in `index.html` die Endung anpassen).

---

## Logo / Favicon

* Lege dein Logo als `images/logo/favicon.png` ab (idealerweise 64×64 px, transparent).
* Falls du noch kein Favicon hast, kannst du eines auf <https://favicon.io> erstellen.

---

## Texte ändern

Alle Texte stehen direkt in `index.html`. Suche den entsprechenden deutschen Satz (z. B. „Frische Blumen mit Gefühl") und ändere ihn. Die englische Übersetzung steht im Attribut `data-en="…"` direkt daneben.

Beispiel:
```html
<h1 data-de="Frische Blumen mit Gefühl"
    data-en="Flowers that speak emotions">
    Frische Blumen mit Gefühl
</h1>
```

---

## WhatsApp-Nummer ändern

Die WhatsApp-Nummer steht **im internationalen Format ohne `+` und Leerzeichen** an mehreren Stellen in `index.html`.
Aktuell: **`491621035206`** (entspricht +49 162 1035206).

Suche im Editor `491621035206` und ersetze alle Vorkommen — das war's.
