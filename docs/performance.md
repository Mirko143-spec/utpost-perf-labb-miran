# Prestanda

*Skrivs i M10. Siffrorna kommer ur `npm run perf`: Lighthouse mot den körande appen, som en mobil på långsamt 4G. En mätning per rad, avrundad. Ni ska kunna säga vad ni ändrade, vilken siffra det flyttade och hur mycket – inte mäta samma sak fem gånger.*

## Före

*Klistra in tabellen från `npm run perf -- --fore`, körd innan ni ändrade något. Filen `perf-fore.json` committas.*

| Sida | LCP | CLS | JavaScript | Bilder | Totalt |
|---|---|---|---|---|---|
| Startsidan | 6,2 s | 0 | 210 kB | 5261 kB | 5507 kB |
| En guide | 3 s | 0 | 208 kB | 1099 kB | 1319 kB |
| En tur | 3,5 s | 0,02 | 334 kB | 0 kB | 349 kB |

**Vad som är LCP-elementet på startsidan:** hero-bilden, `<img class="hero-img" src="/bilder/start.webp" width="1200" height="600">` (`main > section.hero > img.hero-img`). Den visas 348 × 174 px i mobilläge.

## Optimeringarna

*Minst tre. En rad per ändring, mätt direkt efter den. "Siffran" är den ni ville flytta, inte alla.*

| # | Vad vi ändrade | Siffran vi ville flytta | Före | Efter | PR |
|---|---|---|---|---|---|
| 1 | gzip i nginx för JS, CSS och JSON (inget komprimerades) | JavaScript, startsidan | 210 kB | 80 kB | #1 |
| 2 | Tog bort lodash (bara `capitalize` och `orderBy` användes) | JavaScript, startsidan | 80 kB | 55 kB | #1 |
| 3 | chart.js: registrerar bara linjegrafens delar i stället för `chart.js/auto` | JavaScript, turen | 121 kB | 104 kB | #1 |
| 4 | Hero-bilderna som webp 400/800 px med `srcset`, `width`/`height` på `img` | Bilder, startsidan | 5261 kB | 19 kB | #1 |

## Efter

*Tabellen från den sista `npm run perf`, med procenten mot före-värdet.*

| Sida | LCP | CLS | JavaScript | Bilder | Totalt |
|---|---|---|---|---|---|
| Startsidan | 1,7 s (−73 %) | 0 | 55 kB (−74 %) | 19 kB (−100 %) | 83 kB (−98 %) |
| En guide | 1,8 s (−40 %) | 0 | 54 kB (−74 %) | 5 kB (−100 %) | 67 kB (−95 %) |
| En tur | 2,3 s (−34 %) | 0,02 | 104 kB (−69 %) | 0 kB | 112 kB (−68 %) |

Förbättring mot perf-fore.json: 478 poäng. Jobbet Prestanda grönt på PR #1.

## Budgeten

*Vad som står i `lighthouserc.json` under `assert`, i ord: vilka gränser, och varför just de. Vilka är `error` (stoppar en merge) och vilka är `warn`? Länk till en pipelinekörning där budgeten sa nej.*

Varje mätt sida får väga högst 300 kB över nätet (`total-byte-weight`) och ha högst 150 kB JavaScript (`resource-summary:script:size`), CLS högst 0,1, och LCP bör vara under 2,5 s.

- **error:** vikterna och CLS. Vikterna är exakt samma varje gång samma kod mäts, så ett brott betyder att någon har lagt till något tungt. CLS varierar, men ett hopp på sidan syns för alla, och när orsaken är borta (bredd och höjd på bilderna) hamnar den långt under gränsen.
- **warn:** LCP. Den är en modell som beror på maskinen jobbet får, och samma kod kan hamna på båda sidor om gränsen. Som error skulle jobbet bli rött utan att något ändrats.

Budgeten sa nej: https://github.com/Mirko143-spec/utpost-perf-labb-miran/actions/runs/47320463637/job/144998330834 (`total-byte-weight` på startsidan: expected <=300000, found 5639264).

## Det vi lät vara

*En eller två saker ni såg men inte lagade, och varför. En flaskhals man känner till och har valt att leva med är också ett beslut.*

- **Tooltip i höjdprofilen gjorde det sämre, och vi behöll den.** Utan `Tooltip` registrerad blev turens JavaScript 99 kB (303 poäng), med den 104 kB (300 poäng). Den visar höjden när man håller över grafen, som förut. Att ta bort den hade ändrat sidan för besökaren, så 5 kB och 3 poäng fick vara kvar.
- **chart.js på turen (~100 kB av sidans JS).** Grafen kunde laddas först när den syns, eller ritas som SVG utan bibliotek. Sidan ligger redan långt under budgeten, så vinsten är liten mot risken att höjdprofilen ser annorlunda ut.
- **Originalbilderna `hero-*.jpg` ligger kvar i `public/bilder/`.** Databasen pekar på dem och webp-varianterna skalas ur dem. De skickas inte längre till startsidan eller guiden.
