# Typografie a nadpisy

Typografický systém: rodiny a řezy, úrovně nadpisů, doprovodné popisky,
varianty nadpisů a textový přechod. Rodiny a stupnici drží `theme.css`
(`--font-sans`, `--font-heading`, `--font-mono`, stupnice `text-*`);
pravidla a role vycházejí z brand manuálu.

## Rodiny a základy

- Rodina `--font-sans` (Geist Sans), nadpisy `--font-heading` (výchozí = sans).
  Kód a tabulková čísla `--font-mono`.
- Stupnice: `text-xs` popisky a metadata, `text-sm` výchozí text UI
  a ovládací prvky, `text-base` důležitější obsah (a tlačítka `lg`),
  `text-lg`+ jen nadpisy.
- Tloušťka: `font-medium` pro ovládací prvky a zvýraznění,
  `font-semibold`/`font-bold` jen pro nadpisy — ne pro celé odstavce.
- Běžný text zarovnáváme vlevo, šířka čtecího obsahu 45–75 znaků;
  řádkování drží stupnice kitu, při uživatelském zvětšení textu se obsah
  nesmí oříznout.

## Hierarchie a úrovně

| Úroveň | Webová / marketingová plocha | Aplikace a hustá UI | Použití |
| --- | --- | --- | --- |
| Krátký doprovodný popisek | dle nadpisu — viz níže | `text-xs` | názvy kapitol a sekcí, úvodní řádky |
| H1 · hlavní nadpis stránky | `text-4xl` až `text-6xl` | `text-2xl` | jeden na stránku |
| H2 · sekce | `text-2xl`/`text-3xl` | `text-lg`/`text-xl` | odděluje obsahové celky |
| H3 · podnadpis | `text-xl` | `text-base` (`font-semibold`) | podnadpis uvnitř sekce |
| Komponentový titulek | `text-lg` | `text-base`/`text-sm` | krátké označení karty/panelu |
| Úvodní popis | `text-base`/`text-lg` muted | `text-sm` muted | nejvýše 2–3 věty pod nadpisem |
| Běžný obsah | `text-sm`/`text-base` | `text-sm` | odstavce, popisy |
| Popisek / legenda / metadata | `text-xs`/`text-sm` | `text-xs`/`text-sm` | důležité informace nezmenšuj pod čitelnost |

Sloupec „Aplikace a hustá UI" je výchozí pro obrazovky aplikace (tabulky,
toolbary, panely, formuláře); webový sloupec platí pro hero a prezentační
plochy. V aplikaci je **menší zobrazení než ve webové tabulce povolené**
— hierarchie musí zůstat zřetelná, ne dosahovat přesných velikostí manuálu.
Popisky `text-muted-foreground`. Ne více než 3 velikosti v jedné kartě.
Na mobilu o stupeň níž.

## Krátký doprovodný popisek (eyebrow)

Krátký úvodní popisek nad nadpisem má pevná pravidla podle manuálu:

- **Verzálky**, výrazný řez (`font-bold`/`font-black`), bez větné
  interpunkce navíc.
- Velikost zhruba **25 % velikosti navazujícího nadpisu**, vždy však
  nejméně `text-xs` čitelné velikosti v reálném použití — minimum se posuzuje
  v konečné velikosti, ne na zmenšeném náhledu.
- **Zvětšené prostrkání** (`tracking` výrazně volnější, v UI cca
  `tracking-[0.2em]` a více), klidné řádkování.
- Barva: na světlé ploše inkoust nebo muted, na tmavé/brand ploše světlý
  akcent; v obraze se řídí kompozicí (viz `04-vizualni-jazyk.md`).
- Platí pro názvy kapitol, úvodní řádky hero sekcí i popisky v obrazových
  kartách — vždy stejný systém, v každé velikosti.

## Varianty nadpisů

Nadpis je dvoubarevná dvojice: **první část inkoustová** (`--cc-text`),
**druhá část v přechodu** `var(--cc-gradient)` — stejný řez i velikost,
jiná barva. Tři vzory podle délky:

- **A · jednořádkový** — jedna myšlenka, inkoustová věta a krátký
  závěrečný důraz v přechodu. Na užší ploše se smí přirozeně zalomit.
- **B · standardní dvojice** — dvě samostatné myšlenky; druhá barevná část
  začíná na novém řádku, mezera mezi částmi malá (`gap` řádově 4–6 px).
- **C · dlouhý** — první věta se zalamuje jako jeden blok, barevný dovětek
  zůstává krátký. Cíl: 2–3 řádky na počítači, nejvýše 4 na mobilu.
  Nevejde-li se, zkrátit text nebo zvolit nižší úroveň — písmo
  **nezmenšovat** po jednotlivých nadpisech.

Pravidla zalomení a hierarchie:

- Nedělit „CareCloud", spojení čísla s jednotkou ani předložku od
  navazujícího slova. Ruční konec řádku patří mezi dvě věty, ne po každém
  druhém slově.
- Jeden nadpis = jedna věta v jedné barvě — **nedělit jednu větu střídavě
  několika barvami**.
- Na jedné obrazovce nebo stránce má jen **jeden nadpis dominantní vizuální
  velikost**; menší titulky tvoří podřízenou hierarchii. Nenásobit velké
  přechodové titulky v sousedních kartách.

## Textový přechod

Textový přechod používá `var(--cc-gradient)` (výchozí směr kitu; směr
neotáčet, nepřidávat třetí barvu, **neanimovat**). Realizace v CSS:
`background-image` + `background-clip: text` + transparentní barva; přechod
se počítá pro celou frázi najednou, ne pro každé slovo zvlášť.

Kam patří a kam ne:

- **Patří**: druhá část dvoubarevného nadpisu na marketingových/hero
  plochách — jeden dominantní přechod v úvodní kompozici.
- **Nepatří**: logo (jednobarevné), běžné odstavce, datové řady a hodnoty
  grafů, text drobného ovládání, stavové zprávy, dlouhé texty.
- V e-mailu bez podpory nebo černobílém tisku je náhradou čitelná
  jednobarevná brand barva — význam zůstává srozumitelný i bez přechodu.
- Kontrast přechodu se hodnotí podle nejslabšího místa — viz `02-barvy.md`.
