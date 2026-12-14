# Značka a logo

Základní příslib značky CareCloud, její hlas a pravidla používání loga.
Pravidla vycházejí z brand manuálu; produktový skin (barvy rozhraní,
fonty) drží `theme.css` — viz `02-barvy.md` a `03-typografie.md`.

## Značka a hlas

**Rozumíme datům. Mluvíme lidsky.** Pomáháme proměnit zákaznická data
v relevantní péči o zákazníky. To je základní příslib CareCloud — pro týmy,
které chtějí propojit znalost zákazníka s komunikací a dlouhodobými vztahy.

Tři vlastnosti značky a co znamenají pro texty v UI:

- **Spolehlivá** — klidný, přesný výraz. Konkrétní informace a srozumitelná
  struktura; žádné nadsázky ani vágní sliby.
- **Chytrá** — ukazujeme souvislosti a praktické využití. Každý prvek má
  svůj účel, nic není dekorace bez významu.
- **Lidská** — o technologiích mluvíme jazykem lidí, kteří s nimi budou
  pracovat.

### Tón: přínos před funkcí

Piš krátkými větami, aktivními slovesy a konkrétními příklady. Sliby opírej
o to, co lze doložit. Přepis technického popisu do hlasu značky:

- Technicky: „Omnichannel personalizace zákaznické komunikace."
- Hlasem značky: „Oslovte zákazníky podle toho, co je zajímá."

Uživatelské texty aplikace jsou česky — včetně `aria-label`, placeholderů
a popisů. Popisky tlačítek jsou slovesa („Uložit koncept"), ne „OK".

## Logo

Hlavní logo je **S18**: purpurový symbol s mrakem a název CareCloud v řezu
odvozeném z Plus Jakarta Sans Semibold 600. Název v logu je vždy jednobarevný
— textový přechod do loga nepatří.

| Varianta | Symbol | Název | Použití |
| --- | --- | --- | --- |
| S18 · základní | `#A1168A` | `#252535` | světlý podklad |
| IM14 · inverzní | `#D28CCD` | `#F5F4F8` | inkoustový/tmavý podklad |
| Celá bílá | `#FFFFFF` | `#FFFFFF` | jen v obraze kompozic O3/O5 — viz `04-vizualni-jazyk.md` |

### Velikostní pravidla

Rozhoduje skutečně vykreslená šířka v CSS px — vyšší rozlišení souboru
pro Retina displej variantu samo nemění:

- **Nad 180 px** — běžná verze loga s výřezem mraku.
- **Do 180 px včetně** — malá verze: čisté CC bez výřezu.
- **Samostatný symbol do 36 px včetně** — čisté CC na samostatném čistém
  podkladě. Při běžném zobrazení v aplikaci větším než 36 px použij symbol
  s mrakem.
- **Favicon 16/32 px** — čisté CC bez výřezu; ve tmavé záložce prohlížeče
  se SVG přepne do IM14. **Ikona aplikace 192/512 px** — samostatný symbol
  s mrakem na bílém čtverci, znak má vyhrazeno 80 % šířky.

### Ochranná zóna a zákazy

- Ochranná zóna je alespoň **polovina výšky názvu** na každé straně.
  Proporce loga se nemění.
- Vedle partnerského loga vyrovnej optickou výšku názvů; mezi značkami
  je nejméně dvojnásobek ochranné zóny, volitelně neutrální linka 1 px.
- Logo uvnitř grafického prvku leží na vlastní klidné ploše — rámeček,
  fotografie ani dekorace znak neprotínají, maska neschovává jeho část.
- Text názvu je hotová vektorová kresba: prostrkání ani řez ručně neměň.
  Iniciály CC vycházejí z přesných křivek loga — volně překreslené dvojice
  C se nepoužívají.
