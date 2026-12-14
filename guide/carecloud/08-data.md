# Data, seznamy a stavy

Jak zobrazovat data, kolekce entit a průběh operací.

## Reprezentace kolekcí

| Povaha dat | Prvek |
| --- | --- |
| Strukturovaná data se sloupci, porovnání hodnot | `Table` |
| Souhrn hodnot (popisek, hodnota, akce) | `Item` v `<dl>` |
| Entity jako vizuální celky (kampaně, šablony) | `Card` grid |

- `Table`: hlavička `TableHeader`/`TableHead` (malý tlumený text `text-xs text-muted-foreground`, výchozí v komponentě — nepřepisuj), buňky `text-sm` s `py-3`, čísla zarovnávej doprava (`text-right`), stavy vykresluj `Badge`, per-row akce přes `DropdownMenu` nebo ghost icon button v poslední buňce. Sloupce s daty jen zobrazují hodnoty: ovladače (`Switch`, `Checkbox`, `Select`, tlačítka) do nich nedávej — u stavu je ve sloupci jen `Badge` a jeho změna (Aktivovat/Deaktivovat) je mezi akcemi řádku. Sloupec akcí je vždy viditelný: poslední `TableHead`/`TableCell` s `stickyEnd` se přilepí k pravému okraji, ostatní sloupce se na úzkém displeji (i na telefonu) posouvají vodorovně. Buňky mají vodorovné odsazení `px-3`, takže mezi sloupci je vždy aspoň 24 px (nikdy nesbližuj sloupce pod toto minimum); krajní buňky mají `pl-4`/`pr-4`, sloupec akcí `px-4` a obsah (ikonu i viditelný nadpis „Akce“) centruj; sloupec akcí musí mít vždy viditelný název, ne jen `sr-only`, aby byl odsazen symetricky. Když se tabulka nevejde na šířku (např. vždy na telefonu), přilepený sloupec akcí má levý okraj (`Table` ho zapíná sám přes `data-overflowing`), aby nesplýval s obsahem; pokud se vejde celá, okraj není. Přilepený sloupec má stejné pozadí jako obal tabulky (`bg-card`), ne jinou barvu. Tabulka je vždy v obalu s okrajem a zaoblením (`overflow-hidden rounded-lg border bg-card`), uvnitř je i patička se stránkováním; nikdy ne holé řádky na pozadí stránky. `TableCaption` pro přístupný popis.
- `Card` grid: jednotný obsah karet (název + `Badge` stav v `CardAction`, metriky v `CardContent`, akce v `CardFooter`).

## Stavy a hodnoty

- Stav entity (Koncept, Naplánovaná, Odeslaná, Aktivní, Pozastavená, Chyba) vždy přes `Badge` — default/secondary/success/warning/destructive dle významu, volitelně s ikonou (`data-icon="inline-start"`). Vlastní barvu (např. fialovou variantu B) nastav propem `color` (`<Badge color="var(--cc-brand-violet)">`), ne přes `className`.
- Uživatele zobrazuj `Avatar` + `AvatarFallback` (iniciály), skupiny přes `AvatarGroup` + `AvatarGroupCount`.
- Zákaznický účet zobrazuj `AccountItem`. Výchozí velikost je pro hledání a výběr (výsledek `AsyncCombobox`, seznam účtů): avatar `lg`, jméno s `#id`, adresa | kontakt a věrnostní karty. `size="sm"` je pro buňku tabulky: avatar 28 px, jméno a pod ním kontakt, bez `#id` a karet (ID je vlastní sloupec).
- Souhrn hodnot (rekapitulace před odesláním, detail záznamu) → `Item` v `<dl className="divide-y">`. Akce v řádku:
  - Úprava (`onEdit`) je vždy jen ikona s tooltipem. Výjimka: úprava, která vede na jinou stránku (např. do editoru šablony), je `Button variant="outline" size="compact"` s ikonou a textem.
  - Jediná jiná akce v řádku (např. „Test“) je `Button variant="outline" size="compact"` s ikonou a textem v `extra`.
  - Má-li řádek víc akcí, jsou všechny jen ikony: `Button variant="ghost" size="icon-compact"` s `aria-label` a `Tooltip`.
- Krátké kódy a klávesy: `Kbd`/`KbdGroup`.
- Média s fixním poměrem stran: `AspectRatio`.

## Průběh a načítání

| Situace | Prvek |
| --- | --- |
| Obsah se načítá poprvé a jeho tvar je známý (tabulka, seznam, karta) | `Skeleton` ve tvaru obsahu |
| Obsah se načítá, ale tvar předem neznáš, nebo se přenačítá už zobrazený obsah (filtr, stránkování) | `Spinner` uprostřed plochy (`className="size-6"`, český `aria-label`); dosavadní obsah nech viditelný |
| Krátká operace u konkrétního prvku (hledání, kontrola, uložení pole) | `Spinner` inline vedle textu stavu („Kontroluji…") |
| Operace spuštěná tlačítkem | `disabled` + `<Spinner data-icon="inline-start" />` s textem („Odesílám…") |
| Měřitelný průběh (import, odeslání) | `Progress` (`ProgressTrack`, `ProgressIndicator`, `ProgressValue`) |
| Globální async indikace v aplikaci | `cc-async-loader` lišta (`web/app/globals.css`) |

- `Skeleton` nahrazuje jen to, co se načítá; nadpisy, hlavičky tabulek, filtry a ovládací prvky zůstávají vidět.
- Tvar odpovídá hotovému obsahu: stejný layout, rozestupy a výšky (`size-10 rounded-full` avatar, `rounded-lg` náhled, `h-4` řádek textu, `h-3` menší text). Šířky řádků střídej (`w-3/4`, `w-1/2`, `w-1/3`), aby obsah po načtení neposkočil.
- U kolekce vykresli tolik skeleton řádků nebo karet, kolik se vejde na stránku; v tabulce dej `Skeleton` do každé buňky. Kontejner, který se načítá, má `aria-busy="true"`.

## Prázdné a okrajové stavy

- Prázdná kolekce: `Empty` s ikonou (`EmptyMedia variant="icon"`), vysvětlením a primární akcí („Nová kampaň").
- Žádné výsledky hledání/filtru: `Empty` s jiným textem („Nic nenalezeno") a akcí na reset filtru jako `Button variant="outline" size="sm"`.
- Víc cest ven (import, ruční přidání): jedna primární akce a další jako `outline` vedle ní.
- Bez akce: jen `title` a `description`, když se další krok dělá jinde na stránce (např. výběr ve formuláři vedle).
- Chyba načtení: `Alert` s možností opakovat — ne toast, chyba má zůstat viditelná.

## Grafy

- Kdy graf, kdy tabulka: graf pro vztahy a trendy (porovnání řad, vývoj
  v čase), tabulka pro přesné hodnoty a porovnávání po řádcích. Hodnoty
  grafu mají být vždy dostupné i v tabulkové alternativě.
- Paleta řad, legendy, osy, popisky a prostorová pravidla jsou v
  `05-pohyb-a-grafy.md` — výhradně pastelové řady shodné v obou režimech,
  barva nikdy jako jediný nositel významu.

## Organizace delšího obsahu

- Stránkování pod tabulkami a seznamy → vždy `PagePagination` (stránky od 0, `pageSize`, `total`, `onChange`): zobrazí rozsah záznamů („1 až 10 z 120 záznamů“), šipky na první, předchozí, další a poslední stránku a tlačítka 32 px; do 7 stránek ukáže všechna čísla, jinak první, poslední a sousedy aktuální stránky s „…“. Patička s `PagePagination` je pod tabulkou vždy, i když má jen jednu stránku (rozsah záznamů zůstává vidět); skrýt ji lze jen u prázdné tabulky s `Empty`. Části `Pagination` jsou jeho základ, vlastní stránkování z nich neskládej.
- `ScrollArea` pro panely s vlastním scrollem (seznam v dialogu, sidebar) — ne pro hlavní stránku.
- `Carousel` pro horizontální procházení náhledů (varianty šablon).
- `Resizable` (`ResizablePanelGroup`) pro panely, kde uživatel ladí poměr (editor ↔ náhled).
- `Skeleton` vs `Spinner` vs `Progress`: skeleton ukazuje, *co* se načte (známý tvar obsahu); spinner jen to, *že* něco běží (neznámá délka, operace nad existujícím obsahem nebo u jednoho prvku); progress, *kolik* je hotovo (známý podíl práce). Neskládej je dohromady na stejné místo.
