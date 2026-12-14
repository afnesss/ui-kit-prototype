# Pohyb a grafy

Pravidla animací a práce s datovými grafy. Délky a křivky drží tokeny
`--cc-motion-*` a `--cc-ease` v `theme.css`; grafová paleta `--chart-*`.
Zásady vycházejí z brand manuálu.

## Pohyb

Animace potvrzuje akci nebo pomáhá pochopit změnu. Spouští se záměrně —
nadpis, logo i popisky mají během čtení stabilní polohu.

| Situace | Token | Průběh |
| --- | --- | --- |
| Odezva tlačítka / hover / focus | `--cc-motion-fast` (210 ms) | barva nebo průhlednost, bez posunu textu |
| Změna stavu, drobné přechody | `--cc-motion-fast` | plynulé zesílení nového stavu |
| Zobrazení panelu, karty, dialogu | `--cc-motion-base` (360 ms) | malý posun ze směru původu + průhlednost |
| Hero / vstupní moment stránky | `--cc-motion-slow` (620 ms) | jednorázový vstup, pak klid |

- Animuj `opacity` a `transform` (scale, translateY), ne layout properties.
  Vstup: fade + malý scale/posun ze směru původu prvku; posun panelu drž
  malý (jednotky px, ne desítky).
- Mikrointerakce: tlačítka `active:scale-[0.97]` (press), karty hover
  stín/posun, focus ring `--ring`.
- Vestavěné animace kitu: karty (`cc-scale-in`), obsah `<main>` (`cc-rise`),
  dialogy — nespamuj vlastními keyframes. Cokoliv delší než ~400 ms na
  opakované akci působí pomalu — `slow` jen při mountu stránky.
- **Najednou se pohybuje jen jeden významný blok.** Nepoužíváme blikání,
  nekonečné dekorativní smyčky, parallax ani animované barevné přechody.
- Dlouho trvající proces má čitelný textový stav („Odesílám…"), ne jen
  pohyb. Cti `prefers-reduced-motion` — kit ho respektuje globálně,
  vlastní animace přidávej jen za účelem (orientace, zpětná vazba,
  kontinuita) a reduced-motion ukaž rovnou konečný stav.

## Grafy

Data mají vlastní paletu — **barva není jediný klíč**. Význam vždy doplňuje
jméno řady, značka bodu, typ čáry nebo přímý popisek.

### Paleta řad

Výhradně pastelové barvy, shodné ve světlém i tmavém režimu:

| Řada | Token | Barva |
| --- | --- | --- |
| 01 | `--chart-1` | `#D8B4E6` |
| 02 | `--chart-2` | `#AECBF2` |
| 03 | `--chart-3` | `#A9DED3` |
| 04 | `--chart-4` | `#F3D39E` |
| 05 | `--chart-5` | `#C7BAEA` |
| 06 | `--chart-6` | `#C5CADB` |

Hodnoty jsou závazné a odpovídají tokenům `--chart-1` až `--chart-6`
v `theme.css` (shodně v `:root` i `.dark`). V kódu používej tokeny
(`var(--chart-1)`, `fill-chart-1`), ne hex. Stejná řada má
v celém materiálu stálou barvu. Ve tmě pastely vystupují přímo proti
pozadí — pastelové sloupce a body **nemají tmavý obrys**, pastelové čáry
nemají tmavý podkres. Červená a zelená jsou stavové barvy, ne pořadí
kategorií.

### Pravidla grafů

| Pravidlo | Provedení |
| --- | --- |
| Nadpis a interpretace | nad grafem: co porovnáváme, období a jednotka; krátké vysvětlení pod ním |
| Legenda | před grafem nebo přímé popisky u řad — nikdy význam jen podle barvy |
| Osy | sloupcový graf začíná nulou; změnu rozsahu nebo přerušení osy jasně označit |
| Řady | běžně 1–4 řady; při větším počtu menší souběžné grafy |
| Čitelnost | popisky alespoň `text-sm`; bez 3D efektů a textového přechodu v hodnotách |
| Plocha | graf má vlastní čistou plochu, odstup alespoň 32 px od nadpisu / CTA; foto ani motiv CC nepatří pod datové pole |
| Pohyb | vstup grafu až po záměrné akci nebo jednorázovém načtení; nadpis a ovládání zůstávají v klidu |
| Zdroj a dostupnost | zdroj/poznámka pod grafem; důležité hodnoty i v textu nebo dostupné tabulce |

Kdy graf a kdy tabulka — viz `08-data.md`; hodnoty grafu mají být vždy
dostupné i tabulkovou alternativou.
