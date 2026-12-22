# Studio25 shop op de website — prompt voor Dennis in Gemini Studio

Klaargezet 22 december 2026. Dennis kan dit nu al in Gemini Studio plakken, terwijl wij PayPal koppelen en de bestanden verzamelen. De knoppen verwijzen voorlopig naar de hele Payhip-winkel; zodra de producten erop staan, vervangen we elke knop door de directe productlink (of de Payhip embed-knop uit Share / Embed).

## Plak dit in Gemini Studio

Add a Shop section to this Studio 25 website. Do not change any existing section, text, image or link.

Style: keep the existing look of the site. Headings in Fraunces, body text in Inter. No emojis anywhere.

1. Navigation: add "Shop" to the main navigation, linking to the new Shop section on this page.

2. Place the Shop section after the Releases section and before the Artists section.

3. Section heading: "Shop"
Small line above it: "DIRECT FROM STUDIO25"
Intro text: "Download our tracks directly from us. Every download includes the WAV and the MP3. Pay what you want above the minimum to support independent music."

4. Show five product cards in a responsive grid. Each card has: square cover artwork (reuse the cover artwork already used on this site for that track where available, otherwise a clean placeholder in the site style), track title, artist name, the line "WAV + MP3 download", price "€2.50+", and a button "Download WAV + MP3".

The five tracks:
- Waiting for You — Brendan Kinsella | Just Dennis
- Waiting for You (Dubstep Version) — Brendan Kinsella | Just Dennis
- I Need Your Love — Brendan & Dennis
- REGENERATE — Brendan Kinsella | Just Dennis
- What Does Christmas Mean To You? — Brendan & Dennis

5. For now, every button links to https://payhip.com/Studio25Music and opens in a new tab. Put a clear TODO comment in the code at each button: replace with the direct Payhip product link.

6. Under the cards, one line: "Secure checkout and instant download via Payhip."

7. Make sure it looks good on mobile: cards stack neatly, buttons are easy to tap, nothing overlaps.

## Daarna

- Zodra de 5 producten op Payhip staan: per product Share / Embed openen, directe productlink (payhip.com/b/...) of embed-knop kopiëren en in Gemini de TODO-knoppen laten vervangen.
- Pas publiceren naar Netlify als de knoppen naar echte producten wijzen, of eerder als jullie de shop alvast willen aankondigen met de winkellink.
