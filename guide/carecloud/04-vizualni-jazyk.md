# Vizuální jazyk

Doprovodné grafické prvky značky: motiv CC, schémata a dekorativní plochy,
rozestupy a zaoblení, ikony a práce s obrázky. Pravidla vycházejí z brand
manuálu; konkrétní hodnoty tokenů (radii, rozestupy) drží `theme.css`.

## Motiv CC a doprovodné prvky

- **Motiv CC** tvoří přesné křivky iniciál z vybraného loga — používáme je
  ve stejných proporciích, v brand barvě nebo jemném tónu. Nejvýše **jeden
  dominantní motiv v kompozici**; výrazný motiv dostává vlastní prostor
  a nepřekrývá sdělení. Volně překreslené dvojice C se nepoužívají.
- **Schéma souvislostí** — zaoblené uzly na společné mřížce spojené jemnou
  čarou (2 px). Nejvýše 3–5 uzlů v jedné ilustraci; obsah nebo fotografie
  má přednost.
- **Klidná tečkovaná mřížka** — jemné body v pravidelném rastru jen
  v samostatné doprovodné ploše. Pod delším textem nebo grafem zůstává
  čistý podklad.
- **Číselný rytmus** 01 / 02 / 03 s krátkým popiskem značí pořadí kroků —
  brand barva jako signál pořadí, ne dekorativní logo.

V jedné ploše zvolit fotografii, výrazné CC **nebo** schéma souvislostí —
jejich souběh omezit na drobný doprovod. Logo zůstává celé a oddělené
od dekorace (viz `01-znacka.md`).

## Rozestupy, zaoblení, linky

- Rozestupy stavěj na stupnici 4 px (`--spacing`): jemné kroky 4–8 px,
  16–24 px uvnitř karty, 32–48 px mezi obsahovými bloky.
- Zaoblení drží tokeny: ovládací prvky `--cc-radius-control`, karty
  `--cc-radius-card`, fotografie a větší plochy `radius-xl`/`2xl`.
  V jednom materiálu držet jednu rodinu zaoblení.
- Dělicí linka 1 px neutrální (`--cc-border`); barevnou linku jen při
  skutečně důležitém oddělení.

## Ikony

Jedna sada: **Lucide**. V kódu buď přímo z `lucide-react`, nebo přes
komponentu `Icon` z kitu (`<Icon name="settings" />`; povolené názvy
exportuje `iconNames`; výchozí 16 px, tah 1,8, dekorativní ikona je skrytá
pro čtečku). Jednotná obrysová kresba, oblé konce a spoje, bez výplně.
Nekombinovat více sad v jedné komponentě, ikony neprotahovat.

| Použití | Velikost | Odstup od textu |
| --- | --- | --- |
| Hustá UI (tabulky, toolbary, tlačítka `xs`/`sm`) | 12–14 px | 4–6 px |
| Výchozí ovládání a tlačítka (`size-4`) | 16 px | 6–8 px |
| Webové plochy, běžná UI ikona | 20–24 px | 8 px |
| Obsahová karta | 32 px | 12 px |

- Velikost sleduje velikost komponenty — kit ji nastavuje sám (`xs` 12 px,
  `sm` 14 px, výchozí 16 px). V aplikaci a hustém UI jsou menší velikosti
  než ve webové tabulce povolené. Tloušťku tahu samostatně nepřepínáme.
- Barva: inkoustová, brand nebo příslušný stavový odstín; na tmavé ploše
  světlý akcent. **Ikona tlačítka má vždy stejnou barvu jako jeho text.**
- Ikona vysvětluje význam: samostatné ikonové tlačítko má přístupný název
  (`aria-label`). Ovladatelná plocha je na webových plochách a dotykových
  zařízeních aspoň 44 × 44 px (`icon`); v hustém aplikačním UI s myší jsou
  povolené `icon-compact`, `icon-sm` a `icon-xs`. Dekorativní ikona vedle
  stejného textu je pro čtečku skrytá.
- Ikona je povinná v tlačítkách a přepínačích — viz pravidlo v
  `10-pravidla.md`. Logo a značky partnerů nejsou součástí ikonové sady.

## Obrázky a kompozice

Obraz a text tvoří jednu kompozici. Manuál definuje šest schválených vzorů:

| Vzor | Rozvržení | Typografie |
| --- | --- | --- |
| **O1 · obrazová hlavička** | obraz pod textem, bez ztmavení | logo + nadpisová dvojice na vlastní textové ploše |
| **O2 · text vedle obrazu** | obraz vedle textu, na mobilu pod ním | jako O1 |
| **O3 · obsahová karta** | obraz tvoří horní část karty | logo celé bílé přímo v obraze; texty na samostatné ploše |
| **O4 · tematický banner** | obraz v nižším pásu | prostor pro celý doprovodný odstavec |
| **O5 · vše v obraze** | celoplošná fotografie bez filtru | **výjimka**: logo, popisek, obě části nadpisu i odstavec celé bílé |
| **O6 · barevná inverze v obraze** | jako O5, podklad s jasem 78 % originálu | logo a popisek světlý akcent, první část a odstavec bílé, druhá část světlý přechod |

Pravidla použití:

- **Textová osa**: logo zůstává na své pozici, ostatní texty jsou o 24 px
  více vpravo (na mobilu 12 px). Pravý ochranný okraj zůstává volný.
- Obrázky O1–O5 se **plochě neztmavují**; u O6 je schválené jen mírné
  snížení jasu na 78 %. Žádný šikmý výřez ani dodatečný filtr.
- Na každém novém obrazu se kontroluje čitelnost konkrétního textu i
  mobilního výřezu — tabulka kontrastů jednolité barvy fotografii sama
  neověřuje. Když důležitý text na obrazu nevyhoví, zvol O1 nebo O2
  s čistou textovou plochou.
- Mobilní výřez přizpůsob hlavnímu motivu — nevyříznout tváře; karty se
  řadí pod sebe, hierarchie a celé logo zůstávají.
- Fotografie: přirozené situace lidí a práce, klidné pozadí a prostor pro
  obsah; stejná barevná nálada v celé sadě.
