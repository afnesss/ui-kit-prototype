# Barvy a kontrasty

Barevný systém: role barev, světlý a tmavý režim, stavové palety, pravidla
kontrastů a barevnost ovládání. Hodnoty jsou vždy jen ukázka — pravdivé
hodnoty drží `theme.css` a stránka Tokeny. Systém rolí a pravidel vychází
z brand manuálu; konkrétní odstíny uvádí skin kitu.

## Role barev

- **Primární brand** `--cc-brand-blue` — hlavní akce, focus stavy, klíčové
  akcenty. **Druhý konec přechodu** `--cc-brand-violet` — akcent v sidebaru,
  vyhrazeno pro A/B témata v kampaních (viz `10-pravidla.md`).
  `--cc-brand-cyan` a `--cc-brand-green` jsou doplňkové — grafy, stavy.
- **Inkoustový text** `--cc-text` — nadpisy a běžný text; drží strukturu
  stránky. Vedlejší text a popisky `--cc-text-muted`.
- **Plátno a povrchy** — stránka `--cc-canvas`, karty/panely `--cc-surface`.
  Nejvíc plochy je světlé a klidné; brand barva vede pozornost k podstatnému.
- **Primární přechod** `var(--cc-gradient)` — jen pro výrazné prvky:
  hlavní CTA, brand plochy. Ne na pozadí stránek ani dlouhých textů.
- **Sémantika před barvou** — v UI piš role (`primary`, `secondary`,
  `accent`, `muted`, `destructive`), ne konkrétní barvu. Jinak reskin
  a tmavý režim nefungují.

Orientační poměr ploch podle manuálu: zhruba **80 % klidné neutrální plochy**
(plátno, povrchy), **15 % inkoustová struktura** (texty, linky, tmavý sidebar),
**5 % brand akcent** (akce, klíčové zvýraznění). Přechod tvoří jen část
akcentu. Fotografie a datové grafy stojí mimo tento poměr.

## Světlý a tmavý režim

| Role | Světlý režim | Tmavý režim |
| --- | --- | --- |
| Pozadí / zvýšená plocha | `--cc-canvas` / `--cc-surface` | `#0a1626` / `#101f33` |
| Hlavní / vedlejší text | `--cc-text` / `--cc-text-muted` | `#e9effa` / `#93a5c1` |
| Čitelný akcent | `--cc-brand-blue` | `--cc-brand-blue` |
| Okraj ovládání | `--input` | `#2a3f5c` |

- Tmavý režim se zapíná třídou `.dark` na libovolném rodiči; tokeny drží
  `.dark` blok `theme.css`. Mění jen plátno, povrchy, texty a bordery.
- **Výrazné barvy (primary, gradient, ring) zůstávají v obou režimech
  stejné** — v darku je netmavíme. Ve tmě obdobně držíme poměr: většina
  tmavého pozadí, menší část zvýšených ploch, málo akcentu.
- Světlé odstíny brand škály patří podkladům a dekoraci — nenahrazují
  automaticky barvu textu.

## Stavové barvy

Stav vždy doplňuj slovem nebo ikonou — barva není jediný nositel významu.

| Stav | Token | Příklad sdělení |
| --- | --- | --- |
| Úspěch | `--success` (zelená `--cc-brand-green`) | „Změny uloženy" |
| Upozornění | `--warning` | „Zkontrolujte nastavení" |
| Chyba | `--destructive` | „Zprávu se nepodařilo odeslat" |
| Informace | `--info` (modrá `--cc-brand-blue`) | „Data se aktualizují" |

- Stavové foreground tokeny (`--success-foreground` apod.) jsou bílé —
  proto stavové plné plochy používej jen pro krátké popisky a větší prvky
  (badge, tlačítko), ne pro dlouhý text. Pro delší sdělení použij `Alert`
  s jemným pozadím a textem v `--cc-text` — viz naměřené kontrasty níže.
- Červená a zelená mají v UI stavový význam — nepoužívej je jako obecné
  kategoriální barvy v datech.

## Kontrasty

Čitelnost se měří. Běžný text vyžaduje alespoň **4,5 : 1**, velký text
(od 24 px, případně 18 px tučně) a nezbytná grafika ovládání alespoň
**3 : 1**. Povolení platí pro přesné barvy bez průhlednosti. U přechodu
se hodnotí nejslabší místo, ne průměr. Naměřené hodnoty skinu kitu:

| Dvojice | Kontrast | Použití |
| --- | --- | --- |
| `--cc-text` na bílé / plátnu | 15,2 / 14,4 : 1 | povolený běžný text |
| `--cc-text-muted` na bílé | 4,5 : 1 | povoleno, hranice pro malý text — nepoužívat ještě světlejší |
| `--cc-brand-blue` na bílé | 4,1 : 1 | jen velký text, ikony a grafika; pro malý text tmavší varianta nebo inkoust |
| bílá na `--cc-brand-blue` / `--cc-brand-violet` | 4,1 / 5,7 : 1 | popisky tlačítek a větší prvky; ne dlouhý malý text |
| dark: `#e9effa` na `#0a1626` | 15,7 : 1 | povolený běžný text |
| dark: `#93a5c1` na `#101f33` | 6,6 : 1 | povolený vedlejší text |
| dark: `--cc-brand-blue` na pozadí | 4,5 : 1 | povolený čitelný akcent |
| `--cc-text` na `--secondary` ploše | 13,6 : 1 | povolený text |
| bílá na `--cc-brand-green` / `--cc-warning` | 2,4 / 2,9 : 1 | jen krátké tučné popisky větších prvků (badge) — ne běžný text |
| `--cc-border` / `--input` jako „text" | ~1,3 : 1 | **pro text nepoužívat** — jen linky a okraje |

Zakázané praktiky: linkové/border odstíny jako barva textu; brand modrá pro
malý text na bílém; původní kontrast neověřený „od oka" — u nových dvojic
vždy spočítej poměr (W3C WCAG 2.2 contrast-minimum). Na fotografii se
kontroluje podklad přímo pod každým znakem, i po mobilním ořezu.

**Grafika a ovládání:** podstatná čára, bod, ohraničení nebo stav musí být
rozpoznatelný proti sousední ploše (3 : 1). Pomocná dekorativní mřížka může
být jemnější, ale nesmí být jediným nositelem hodnoty. Odkazy v textu
podtrhujeme.

## Tlačítka a ovládání: varianta × barva

**Varianta a barva jsou dvě různé hodnoty.** Varianta určuje roli v aplikační
hierarchii (`default`/`secondary`/`outline`/`dashed`/`ghost`/`destructive`/`link` —
varianty a velikosti viz `10-pravidla.md`); barva je skinovací dimenze. Kitové `default`,
`outline` i `link` se smí obarvit do dalších brand barev — nová barva ale
znamená novou roli, ne libovolnou třídu.

- **Aplikační UI** řídí sémantické varianty kitu — základní barevnost
  tlačítek dávají tokeny (`--primary` apod.), žádné jiné základní varianty
  se nepřidávají. Stavové barvy nejsou paleta tlačítek (kromě `destructive`).
- **Marketingové a webové plochy** (hero, úvodní stránky prototypů) řídí
  brand manuál: hlavní výzva používá primární přechod, alternativou je plná
  brand barva, inkoustová nebo bílá varianta s neutrálním okrajem; na tmavé
  ploše světlé výplně s inkoustovým textem. Barevné obrysy ani průhledné
  výplně nejsou povolenou základní variantou.
- **Stavy**: hover a stisk smí měnit odstín zvolené varianty; focus má
  viditelný obrys pro klávesnici oddělený od výplně; neaktivní stav vychází
  ze zvolené varianty a má atribut `disabled`; při načítání zachovat
  rozměry a doplnit přístupný popis stavu.
- Bílá varianta má plnou výplň a jemný neutrální okraj — žádný výrazný
  černý rámeček; po výběru ani při ovládání klávesnicí se nepřidává
  dodatečný obrys nebo stín.

## Datová paleta

Datové řady grafů používají výhradně pastelové barvy, shodné ve světlém
i tmavém režimu — viz pravidla v `05-pohyb-a-grafy.md`.
