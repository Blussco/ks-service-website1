# KS Service GmbH - Website

Produktionsreife Next.js-Website für die KS Service GmbH – Sicherheitsdienst & Reinigungsfirma in Flörsheim am Main.

## Tech-Stack

- **Framework:** Next.js 14 (App Router)
- **Sprache:** TypeScript
- **Styling:** Tailwind CSS
- **SEO:** Server-Rendered, Metadata, Sitemap, Schema.org JSON-LD
- **Deployment:** Vercel-kompatibel

## Erste Schritte

### Installation

```bash
npm install
```

### Entwicklung

```bash
npm run dev
```

Die Website ist dann unter [http://localhost:3000](http://localhost:3000) erreichbar.

### Build

```bash
npm run build
```

### Produktion starten

```bash
npm start
```

## Projektstruktur

```
src/
├── app/                    # Next.js App Router Seiten
│   ├── page.tsx           # Startseite
│   ├── leistungen/        # Leistungsübersicht
│   ├── sicherheitsdienst/ # Sicherheitsdienst-Seiten
│   ├── reinigung/         # Reinigungs-Seiten
│   ├── reinigungsfirma/   # Reinigung Übersicht
│   ├── standorte/         # Standortseiten
│   ├── ueber-uns/         # Über uns
│   ├── referenzen/        # Referenzen
│   ├── faq/               # FAQ
│   ├── kontakt/           # Kontakt
│   ├── impressum/         # Impressum
│   ├── datenschutz/       # Datenschutz
│   ├── sitemap.ts         # Dynamische Sitemap
│   └── robots.ts          # Robots.txt
├── components/
│   ├── layout/            # Header, Footer
│   └── ui/                # Wiederverwendbare Komponenten
├── config/
│   └── site.ts            # Zentrale Konfiguration
└── lib/
    ├── seo.ts             # SEO Utilities
    └── location-content.ts # Standort-Inhalte
```

## Routen

### Hauptseiten
- `/` - Startseite
- `/leistungen` - Leistungsübersicht
- `/ueber-uns` - Über uns
- `/referenzen` - Referenzen
- `/faq` - Häufige Fragen
- `/kontakt` - Kontaktseite

### Sicherheitsdienst
- `/sicherheitsdienst` - Übersicht
- `/sicherheitsdienst/objektschutz`
- `/sicherheitsdienst/veranstaltungssicherheit`
- `/sicherheitsdienst/empfang-pfoertner`
- `/sicherheitsdienst/streifendienst`

### Reinigung
- `/reinigungsfirma` - Übersicht
- `/reinigung/unterhaltsreinigung`
- `/reinigung/bueroreinigung`
- `/reinigung/fensterreinigung`
- `/reinigung/grundreinigung-baureinigung`

### Standorte
- `/standorte` - Übersicht
- `/standorte/floersheim-am-main` (Firmensitz)
- `/standorte/frankfurt-am-main`
- `/standorte/offenbach-am-main`
- `/standorte/wiesbaden`
- `/standorte/mainz`
- `/standorte/ruesselsheim-am-main`
- `/standorte/hochheim-am-main`
- `/standorte/hattersheim-am-main`
- `/standorte/kelsterbach`
- `/standorte/darmstadt`

### Rechtliches
- `/impressum`
- `/datenschutz`

## Vor dem Go-Live zu erledigen

### 1. Konfiguration anpassen (`src/config/site.ts`)

- [ ] **Adresse:** Straße und Hausnummer eintragen
- [ ] **PLZ:** Postleitzahl eintragen
- [ ] **Telefon:** Telefonnummer eintragen
- [ ] **E-Mail:** E-Mail-Adresse eintragen
- [ ] **Website-URL:** `baseUrl` anpassen

### 2. Impressum (`src/config/site.ts`)

- [ ] Geschäftsführer-Name
- [ ] Registergericht
- [ ] Handelsregisternummer (HRB)
- [ ] Umsatzsteuer-ID

### 3. Rechtliche Seiten

- [ ] **Impressum:** Alle Platzhalter ersetzen, durch Anwalt prüfen lassen
- [ ] **Datenschutz:** Alle Platzhalter ersetzen, durch Anwalt/DSB prüfen lassen
- [ ] Hosting-Anbieter in Datenschutzerklärung nennen

### 4. Inhalte

- [ ] Logo erstellen und in `public/logo.png` speichern
- [ ] Kundenlogos für Referenzen-Seite (wenn vorhanden)
- [ ] Echte Kundenstimmen einholen

### 5. Technisches

- [ ] Domain einrichten
- [ ] SSL-Zertifikat sicherstellen
- [ ] Google Search Console einrichten
- [ ] Analytics einrichten (falls gewünscht, Cookie-Consent beachten)

### 6. Kontaktformular

Das Kontaktformular zeigt aktuell nur eine Erfolgsmeldung. Für echte Funktionalität:
- [ ] Backend-Endpoint erstellen oder
- [ ] E-Mail-Service integrieren (z.B. Resend, SendGrid)
- [ ] Formular-Handling in `src/components/ui/ContactForm.tsx` anpassen

## SEO-Features

- ✅ Server-Side Rendering
- ✅ Eindeutige Meta-Titel und Beschreibungen pro Seite
- ✅ Canonical URLs
- ✅ OpenGraph & Twitter Cards
- ✅ Strukturierte Daten (Schema.org JSON-LD)
  - Organization
  - LocalBusiness
  - Service
  - FAQPage
  - BreadcrumbList
- ✅ Dynamische Sitemap
- ✅ Robots.txt
- ✅ Semantische HTML-Struktur (H1-H2-H3)
- ✅ Interne Verlinkung

## Performance

- ✅ Minimales JavaScript
- ✅ Optimierte Fonts (Google Fonts mit display: swap)
- ✅ Tailwind CSS (nur verwendete Klassen)
- ✅ Lazy Loading für Bilder (wenn hinzugefügt)
- ✅ Standalone Output für optimiertes Docker-Deployment

## Deployment auf Vercel

1. Repository auf GitHub/GitLab pushen
2. Projekt auf [vercel.com](https://vercel.com) importieren
3. Umgebungsvariablen setzen (falls benötigt)
4. Deployen

## Lizenz

Proprietär - KS Service GmbH
