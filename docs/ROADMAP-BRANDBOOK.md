# Roadmap: rozšíření guide o plný brandbook podle brand manuálu

Interní dokument správce pluginu; nedistribuuje se. Popisuje, jak rozšířit
CareCloud guide tak, aby pokrýval rozsah online brand manuálu
(`carecloud-logo-studio.pexamiloslav.chatgpt.site/brand-manual`, verze 1.0,
listopad 2026) — stručněji, ale se stejnou úplností pravidel. Součástí je
restrukturalizace guide: soubory se přejmenují a doplní tak, aby odpovídaly
dvěma hlavním použitím — **práci se značkou** a **stavbě webu a aplikací**.

## Východiska a omezení

- Zdroj pravdy guide je `ui-kit-docs/guide/*.md`; `guide/carecloud/0*.md`
  v pluginu jsou doslovné kopie přenášené `npm run sync-guide`. Veškerý
  obsahový zápis i přejmenování se děje v `ui-kit-docs/guide/` a do pluginu
  se synchronizuje. Přímo v pluginu se editují jen `carecloud/html-prototyp.md`
  a `templates/`.
- Sync skript kopíruje všechny `*.md` ze zdroje — nové soubory se do pluginu
  přenesou samy, stačí je vytvořit ve zdroji.
- Guide je určený programátorům a AI agentům — popisuje *pravidla
  a rozhodnutí*, ne marketingovou prezentaci. Manuál je zdroj hodnot
  a pravidel, ne formy. Čtenář má najít odpověď bez otevírání online manuálu.
- Hodnoty tokenů drží `theme.css`; guide je uvádí jako referenci. Tam, kde
  se manuál a kit rozcházejí, rozhodne fáze 0.

## Cílová struktura guide

Dvě skupiny souborů. První skupina **značka** zrcadlí kapitoly manuálu,
druhá skupina **stavba** zůstává komponentově praktická. Drobná zrnitost
respektuje zásadu README „čti jen soubory relevantní pro konkrétní práci".

```
Značka (nové soubory, vznikají rozdělením 06-design-zasady.md + obsah manuálu):
  01-znacka.md          značka a hlas, tón, logo a jeho pravidla
  02-barvy.md           barevný systém, režimy, stavové a datové palety,
                        kontrasty, paleta tlačítek a ovládání
  03-typografie.md      fonty a řezy, tabulka úrovní, varianty nadpisů,
                        textový přechod
  04-vizualni-jazyk.md         motiv CC, doprovodné prvky, rozestupy a zaoblení,
                        ikony, obrázky a kompozice O1–O6
  05-pohyb-a-grafy.md   pravidla animací, datové grafy a jejich paleta

Stavba webu a aplikací (přejmenované stávající soubory):
  00-system.md          architektura kitu, tokeny, skinování (název zůstává)
  06-layout.md          z 01-layout.md (+ hero a marketingové plochy)
  07-formulare.md       z 02-formulare.md (+ selecty/inputy podle manuálu)
  08-data.md            z 03-data.md
  09-prekryvky.md       z 04-prekryvky.md
  10-pravidla.md        z 05-pravidla.md (+ do/don't a „co ne" z 06)

Plugin (beze změny umístění):
  html-prototyp.md      delty pro HTML prototypy
```

`06-design-zasady.md` jako soubor zaniká; jeho obsah se rozdělí: barvy →
`02-barvy.md`, typografie → `03-typografie.md`, pohyb → `05-pohyb-a-grafy.md`,
tlačítka/překryvky/layout/„co ne" → `10-pravidla.md` a příslušné stavební
soubory. Brand fakta z něj se sloučí s pravidly manuálu — nevytváří se dvě
paralelní brand vrstvy.

## Fáze 0 — rozhodnutí o konfliktech (rozhodnuto)

Manuál zavádí hodnoty, které se liší od současného kitu. Rozhodnuto
takto — zásadní je, že **manuál je teoretický návrh, ne závazné brand
hodnoty**: z manuálu přebíráme systém, strukturu, role a pravidla,
ale konkrétní hodnoty (barvy, fonty, délky) zůstávají podle kitu
a `theme.css`.

- [x] **Brand paleta** — zachovat současnou paletu kitu
  (`--cc-brand-blue`/`--cc-brand-violet` a odvozené tokeny); purpurová
  `#A1168A` a purpurofialový přechod manuálu jsou teoretický návrh,
  neplatná hodnota. Důsledek pro zápis: `02-barvy.md` přebírá z manuálu
  *systém* (role primární/inkoust/plocha, poměr ploch 80/15/5, stavové
  tabulky, pravidla režimů, zásady kontrastů), ale hex hodnoty uvádí z
  `theme.css` a kontrastní dvojice se dopočítají pro barvy kitu.
- [x] **Typografie** — font kitu zůstává (Geist Sans, `--font-sans`);
  z manuálu přebíráme *popis a systém*: role řezů, pravidla doprovodných
  popisků (verzálky, poměr velikosti vůči nadpisu, prostrkání), dvoubarevné
  dvojice nadpisů, tabulku úrovní počítač/mobil, pravidla zalomení.
  Nepřebíráme názvy fontů ani přepisovou hranici 16 px jako závaznou —
  popis se přizpůsobí manuálu, hodnoty kitu.
- [x] **Motion** — stejný princip jako typografie: tokeny kitu
  (`--cc-motion-fast/base/slow`, `--cc-ease`) zůstávají; z manuálu přebíráme
  pravidla (účel animace, jeden významný blok v pohybu, zákaz blikání,
  smyček, parallaxu a animovaných přechodů, čitelný textový stav dlouhých
  procesů, prefers-reduced-motion). Konkrétní délky uvádíme podle tokenů
  kitu, ne podle tabulky manuálu.
- [x] **Tlačítka** — varianta a barva jsou dvě různé hodnoty. Varianty kitu
  (`default`/`secondary`/`outline`/`ghost`/`destructive`/`link`) se ponechávají;
  `default`, `outline` i `link` se ale mohou obarvit do dalších barev —
  v guide se tato dimenze zmiňuje explicitně. Dělení kompetencí:
  marketingové/webové plochy (hero, CTA, úvodní stránky prototypů) řídí
  manuál — tedy barevnost tlačítek popsaná v `02-barvy.md` jako webová
  paleta; aplikační UI řídí sémantické varianty kitu popsané v
  `10-pravidla.md`.
- [x] **Grafová paleta** — sjednotit cestou pastelových barev: manuálové
  řady (`#D8B4E6`, `#AECBF2`, `#A9DED3`, `#F3D39E`, `#C7BAEA`, `#C5CADB`)
  se stanou závaznými hodnotami `--chart-*` tokenů, shodné ve světlém
  i tmavém režimu. Toto je jediná konkrétní hodnota, kterou guide z
  manuálu přebírá jako platnou. Hodnoty jsou promítnuté do `--chart-1`
  až `--chart-6` v `packages/ui/theme.css` (`:root` i `.dark`) a do
  `guide/templates/skin-template.css`.

Kritérium přijetí splněno — fáze 2–3 jsou odbloknuté. Průřezové pravidlo
pro všechny soubory: **systém a pravidla z manuálu, hodnoty z kitu**;
kde se liší, guide kitové hodnoty uvádí jako platné a manuálové nikoli.

## Fáze 1 — restrukturalizace: přejmenování a nové soubory

Nejdřív čistá strukturální změna bez rozšiřování obsahu — existující texty
se jen přesunou do nových souborů. Díky tomu je diff čitelný a nic se
neztratí.

- [x] V `ui-kit-docs/guide/` vytvořit cílovou strukturu: přejmenovat
  `01-layout.md` → `06-layout.md`, `02-formulare.md` → `07-formulare.md`,
  `03-data.md` → `08-data.md`, `04-prekryvky.md` → `09-prekryvky.md`,
  `05-pravidla.md` → `10-pravidla.md` (git mv / přesun s historií).
- [x] Založit `01-znacka.md`, `02-barvy.md`, `03-typografie.md`,
  `04-vizualni-jazyk.md`, `05-pohyb-a-grafy.md` a rozdělit do nich stávající obsah
  `06-design-zasady.md` podle mapy výše; zbytek (tlačítka, „co ne",
  překryvky) přesunout do `10-pravidla.md` resp. tematických souborů.
  `06-design-zasady.md` smazat.
- [x] Aktualizovat `ui-kit-docs/src/pages/Guide.tsx` — importuje soubory
  `?raw` podle názvu a drží navigační slugs; přidat nové stránky v pořadí
  značka → stavba, ověřit `npm run typecheck` a `npm run build` v ui-kit-docs.
- [x] Aktualizovat odkazy v pluginu: `skills/postav-ui-kit/SKILL.md`
  (odkaz na `06-design-zasady.md` jako „výchozí design manuál"),
  `skills/priprav-guidelines-styly/SKILL.md`, `guide/README.md` (nový popis
  obsahu složky včetně skupin značka/stavba).
- [x] `npm run sync-guide` + `npm run validate-plugin`; commit monorepu
  i pluginu.

Kritérium přijetí: žádný obsah se ztratit nesmí (diff přesunutých textů
je čistý), docs navigace zobrazuje všech 11 souborů, validace prochází.
Zatím žádný nový brand obsah — jen přeskládaný stávající.

## Fáze 2 — naplnění brand souborů podle manuálu

Zápis stručný, pravidlový; manuál je zdroj systému a pravidel, platné
hodnoty uvádí kit a `theme.css` (jediná výjimka: pastelové grafové řady,
viz fáze 0). Každý soubor končí uplatnitelným pravidlem, ne popisem.

- [x] **`01-znacka.md`** — příslib („Rozumíme datům. Mluvíme lidsky."), tři
  vlastnosti (spolehlivá/chytrá/lidská) a co znamenají pro texty v UI;
  přínos před funkcí s ukázkovým přepisem technického popisu do hlasu
  značky. Logo: varianty S18 (základní) a IM14 (inverzní `#D28CCD`/`#F5F4F8`),
  ochranná zóna polovina výšky názvu, velikostní pravidla (celé logo do
  180 px včetně bez výřezu; samostatný symbol čisté CC do 36 px; rozhoduje
  vykreslená šířka v CSS px, ne rozlišení), favicon 16/32 + app ikona
  192/512, vedle partnera, uvnitř grafického prvku, zákazy (proporce,
  protínání dekorací, maskování).
- [x] **`02-barvy.md`** — systém podle manuálu, hodnoty podle kitu: role
  primární barvy / inkoustového textu / bílé plochy a přechodu; pomocné
  plochy a linky; škály odstínů s rolí „světlé odstíny ≠ barva textu";
  tabulka rolí světlý/tmavý režim (pozadí, zvýšená plocha, hlavní a vedlejší
  text, čitelný akcent, okraj ovládání) — konkrétní hex hodnoty z `theme.css`
  (`--cc-*` tokeny), ne z manuálu; stavové barvy tabulkou pro oba režimy;
  poměr ploch 80/15/5 jako princip. Kontrasty: pravidla 4,5:1 a 3:1,
  hranice velkého textu, povolené a zakázané dvojice **dopočítané pro barvy
  kitu** (manuálové dvojice jako metodický vzor), hodnocení přechodu podle
  nejslabšího místa, netextový kontrast ovládání a grafiky. Tlačítka:
  explicitně oddělit **variantu** (sémantická role, řeší `10-pravidla.md`)
  a **barvu** — marketingové/webové plochy popsat paletou manuálu (přechod
  a jeho jednobarevné alternativy, inverzní sada ve tmě, kompaktní velikost,
  stavy hover/stisk/focus/disabled), aplikační UI odkázat na kit; zdokumentovat,
  že `default`/`outline`/`link` se smí obarvit do dalších brand barev.
- [x] **`03-typografie.md`** — fonty kitu (`--font-sans`, `--font-heading`,
  `--font-mono`) jako platné hodnoty; z manuálu přebíráme systém rolí
  a pravidel: krátké doprovodné popisky (verzálky, výrazný řez, velikost
  jako poměr nadpisu, minimální velikost, zvětšené prostrkání, řádkování);
  tabulka úrovní H1–H3, komponentový titulek, úvodní popis, běžný obsah,
  legenda — velikosti počítač/mobil, řádkování, prostrkání, šířka textu
  45–75 znaků (hodnoty sladěné s typografickou skálou kitu). Varianty
  nadpisů: dvoubarevná dvojice inkoust + přechod, vzory A/B/C, pravidla
  zalomení (nedělit „CareCloud", číslo od jednotky, předložku od slova;
  2–3 řádky počítač / max 4 mobil), jeden dominantní nadpis na plochu.
  Textový přechod: přechod kitu (`--cc-gradient`) jako platná hodnota,
  kam patří a kam nepatří (logo, odstavce, datové řady, ovládání, stavové
  zprávy), fallback jednobarevný, neotáčet směr, netřetí barva, neanimovat.
- [x] **`04-vizualni-jazyk.md`** — motiv CC z křivek vybraného loga (nejvýše jeden
  dominantní motiv v kompozici, vlastní prostor); schéma souvislostí (3–5
  uzlů, spojnice 2 px); klidná tečkovaná mřížka jen v samostatné doprovodné
  ploše; rozestupy základ 8 px / kroky 4 px, 16–24 px uvnitř karty, 32–48 px
  mezi bloky; zaoblení tlačítko 8 / karta 12 / fotografie 16 px; dělicí linka
  1 px neutrální; číselný rytmus 01/02/03. Ikony: jedna sada Lucide, tabulka
  velikostí 16/20/24/32 px s přepočteným tahem a odstupem od textu, barva
  inkoust/brand/stav, ve tmě světlý akcent, ikona tlačítka vždy v barvě textu,
  oblyť konce bez výplně, nekombinovat sady. Obrázky: kompozice O1–O6
  jako pojmenované vzory včetně typografických pravidel každé (O5 celá bílá
  typografie, O6 světlý přechod + jas 78 %), textová osa (texty o 24 px
  vpravo od loga, mobil 12 px), zákaz plošného ztmavování O1–O5, kontrola
  čitelnosti konkrétní fotografie i mobilního výřezu, nevyříznout tváře.
- [x] **`05-pohyb-a-grafy.md`** — pohyb: pravidla z manuálu, délky z kitu:
  účel animace (potvrzení akce, pochopení změny), přiřazení situací k tokenům
  `--cc-motion-fast/base/slow` a `--cc-ease` (hover/odezva, změna stavu,
  zobrazení panelu s malým posunem, vstup dat), jeden významný blok v pohybu,
  zákaz blikání/smyček/parallaxu/animovaných přechodů, prefers-reduced-motion,
  čitelný textový stav dlouhých procesů. Grafy: výhradně pastelové řady
  (`#D8B4E6`, `#AECBF2`, `#A9DED3`, `#F3D39E`, `#C7BAEA`, `#C5CADB`) shodné
  v obou režimech; řada má stálou barvu; 1–4 řady, víc rozdělit; legenda
  nebo přímé popisky — nikdy význam jen barvou; sloupcový graf od nuly;
  bez tmavých obrysů/podkresů; červená/zelená je stavová, ne kategoriální;
  popisky min. 14 px; nadpis + interpretace + zdroj pod grafem; hodnoty i v
  tabulce; graf na čisté ploše min. 32 px od nadpisu/CTA; vstup grafu až po
  akci nebo jednorázově.

Kritérium přijetí: brand soubory pokrývají kapitoly manuálu 01–11 v rozsahu
relevantním pro digitální použití; žádná hodnota neodporuje fázi 0;
duplicity mezi soubory jsou jen formou odkazu.

## Fáze 3 — doplnění stavebních souborů

- [x] **`00-system.md`** — jak se brand hodnoty promítají do `--cc-*` tokenů
  a jaká je platná paleta/fonty kitu (podle rozhodnutí fáze 0), reference
  na design tokens JSON/CSS manuálu jako strojově čitelný, ale pro kit
  nezávazný zdroj.
- [x] **`06-layout.md`** — sekce marketingových/úvodních ploch: hero kompozice
  s jedním hlavním CTA, vazba na obrazové vzory O1–O6 z `04-vizualni-jazyk.md`,
  poměr ploch v úvodních sekcích.
- [x] **`07-formulare.md`** — select boxy a inputy podle principů manuálu:
  jemný neutrální okraj (žádný výrazný černý rámeček, žádný dodatečný
  obrys/stín při zaměření ani po výběru — konkrétní odstín z tokenů kitu),
  významová ikona vlevo + chevron vpravo, výška min. 44 px, kompaktní sada
  (~30 px, menší text, užší rohy) pro hustá rozhraní. Sladit s API kitu
  (`Select`, `NativeSelect`, `Input`) — pravidla popisují skin, ne nové API.
- [x] **`08-data.md`** — u tabulíd a kolekcí doplnit odkazy na pravidla
  grafů v `05-pohyb-a-grafy.md` (kdy graf, kdy tabulka; tabulková alternativa
  hodnot).
- [x] **`09-prekryvky.md`** — sladit motion překryvek s `05-pohyb-a-grafy.md`
  (vstup panelu přes `--cc-motion-base` s malým posunem); stavové barvy
  toastů a alertů odkázat na tabulku v `02-barvy.md`.
- [x] **`10-pravidla.md`** — doplnit: povinná ikona v tlačítkách, přepínačích
  a záložkách (výjimka položky menu); jeden dominantní přechod v úvodní
  kompozici; zákaz dalších barevných variant tlačítek mimo schválenou sadu;
  zakázané kontrastní dvojice do Don't. Checklist pro novou obrazovku
  rozšířit o brand body: dvoubarevný nadpis v hero, kontrast ověřen, řady
  grafů pastelové, ikony Lucide ve správné velikosti, logo ve správné variantě
  a ochranné zóně.

Kritérium přijetí: detail každého pravidla žije v jednom souboru, ostatní
odkazují; stavební soubory zůstávají komponentově praktické.

## Fáze 4 — pluginové soubory

- [x] **`templates/brandbook.md`** — rozšířit kostru na plný rozsah, aby
  brandbooky jiných projektů zachytily stejné dimenze jako nová struktura:
  značka a hlas, logo, barvy/režimy/kontrasty/paleta ovládání, typografie
  a nadpisy, textový přechod, vizuální jazyk, ikony, obrázky/kompozice, pohyb
  a grafy. Struktura kostry zrcadlí nové soubory guide. Zachovat zásadu
  `<<odhad>>` u nejistých hodnot.
- [x] **`carecloud/html-prototyp.md`** — doplnit delty pro HTML prototypy:
  použití kompozic O1–O6 v hero sekcích, webové varianty tlačítek podle
  manuálu (dle fáze 0), pravidla dvoubarevných nadpisů v prototypech.
- [x] **`guide/README.md`** — finální popis obsahu (skupiny značka/stavba,
  co který soubor pokrývá, pořadí čtení).

Kritérium přijetí: kostra `templates/brandbook.md` vyplněná za CareCloud by
pokryla všech 15 kapitol manuálu v digitálně relevantním rozsahu (prezentace
a produktový list se nekopírují — stačí zmínka o předlohách v podkladech).

## Fáze 5 — synchronizace a validace

- [x] `npm run sync-guide` v `ui-kit-prototype/` a commit výsledku.
- [x] `npm run validate-plugin` prochází (shoda guide, odkazy, manifesty).
- [x] `npm run typecheck` + `npm run build` v `ui-kit-docs/` prochází
  (Guide.tsx navigace).
- [x] Typografické a barevné hodnoty v guide odpovídají `theme.css`, nebo
  jsou explicitně označené jako cílový stav podle rozhodnutí fáze 0 —
  žádné tiché rozpory.
- [x] Kontrola čtení: agent stavějící prototyp nebo obrazovku najde v guide
  odpověď na otázky z manuálu (barva tlačítka, font popisku, barvy grafu,
  zalomení nadpisu, povolený kontrast, varianta loga) bez otevírání online
  manuálu.

## Mimo rozsah

- Migrace samotného kitu (`packages/ui/theme.css`, runtime, docs skin)
  na novou paletu/fonty/motion — samostatný úkol navazující na rozhodnutí
  fáze 0; tato roadmapa řeší obsah guide.
- Prezentace, produktový list a tisková specifika manuálu — v guide jen
  zmínka, ne pravidla.
- Stažitelné podklady (ZIP, SVG, JSON) — guide na ně odkazuje, nekopíruje.
