// M10: hero-bilderna finns i två storlekar som webp (hero-4-400.webp, hero-4-800.webp), skalade
// ur originalen (2400 × 1600 jpg, ~1 MB styck). Databasen har kvar originalnamnet; här byggs adresserna.
const base = (name: string) => `/bilder/${name.replace(/\.[a-z]+$/i, '')}`

/** src: den mindre varianten, för kort och som reserv */
export const heroSrc = (name: string): string => `${base(name)}-400.webp`

/** srcset: browsern väljer storlek efter hur bred bilden visas och skärmens pixeltäthet */
export const heroSrcset = (name: string): string =>
  `${base(name)}-400.webp 400w, ${base(name)}-800.webp 800w`
