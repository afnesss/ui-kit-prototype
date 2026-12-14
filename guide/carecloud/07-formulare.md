# Formuláře a vstupy

Stavba formulářů: anatomie pole, výběr správného vstupu, validace a odeslání.

## Anatomie pole

Každý formulářový prvek skládej přes `Field`:

```tsx
<Field>
  <FieldLabel htmlFor="predmet">Předmět e-mailu</FieldLabel>
  <Input id="predmet" placeholder="Slevový kód na listopad" />
  <FieldDescription>Zobrazí se v inboxu příjemce.</FieldDescription>
  <FieldError>Předmět je povinný.</FieldError>
</Field>
```

- `FieldGroup` seskupuje pole s mezerami, `FieldSet` + `FieldLegend` pojmenuje celou skupinu.
- `FieldLabel` je povinný u každého editovatelného pole — placeholder není label.
- `FieldDescription` pro nápovědu, `FieldError` pro chybu validace (zobrazuje se jen při chybě).
- Checkboxy/radio/switch mají `Field` s horizontální variantou — label vedle kontrolky, ne nad ní.

## Který vstup kdy

| Potřeba | Komponenta |
| --- | --- |
| Krátký text, číslo, e-mail | `Input` |
| Víceřádkový text | `Textarea` |
| Vstup s ikonou, prefixem nebo tlačítkem | `InputGroup` + `InputGroupAddon` |
| Kód / OTP | `InputOTP` |
| Ano/ne přepínač (okamžitý, nebo součást formuláře — viz níže) | `Switch` |
| Souhlas / výběr voleb (odesílat formulářem) | `Checkbox` |
| Jedna volba z 2–5 viditelných možností | `RadioGroup` |
| Hodnota z rozsahu | `Slider` |
| Formátovací volby (tučné/kurzíva) | `Toggle` / `ButtonGroup` |

## Výběr z možností

| Situace | Komponenta |
| --- | --- |
| 2–5 voleb, mají být vidět | `RadioGroup` |
| Málo voleb, šetříš místo, stačí nativní ovládání | `NativeSelect` |
| Stylizovaný výběr, střední počet voleb | `Select` |
| Mnoho voleb nebo potřeba hledání | `Combobox` |
| Hledání jednoho záznamu ve velkém seznamu z API (zákazníci, účty, šablony) | `AsyncCombobox` |
| Výběr štítků (tagů) | `TagPicker` |
| Výběr z API s procházením, filtry nebo více záznamy (kontakty, šablony) | aplikační picker dialog (`web/components/ui/entity-picker-dialog.tsx`) |

- `Select` vs `DropdownMenu`: `Select` vybírá hodnotu do formuláře, `DropdownMenu` spouští akce. Nezaměňuj.
- **`Switch` — kdy se změna projeví** závisí na kontextu, ne na komponentě:
  - **Samostatně stojící** `Switch` (mimo `<form>`, např. v řádku seznamu nebo v nastavení bez tlačítka uložit) se projeví **okamžitě**; po změně potvrď výsledek (toast nebo viditelný stav) a při chybě vrať přepínač zpět s chybou u něj.
  - `Switch` **uvnitř formuláře** je jen vstup — změna se aplikuje až **po uložení tlačítkem** (`Uložit změny`). Do uložení je to rozpracovaná hodnota, uživatel má možnost zrušit.
  - Nemíchej oba režimy v jedné sekci nebo formuláři: je-li v sekci tlačítko „Uložit", jsou jím řízené všechny její přepínače.
- `Switch` vs `Checkbox`: switch vyjadřuje zapnuto/vypnuto jako stav nastavení, checkbox souhlas nebo výběr (např. řádků, voleb) — oba uvnitř formuláře platí až po odeslání.
- `Combobox` vs `AsyncCombobox`: `Combobox` filtruje seznam, který už je načtený; `AsyncCombobox` se použije, když je položek tolik, že se nevyplatí načítat je všechny — dotaz se pošle na server až po napsání alespoň `minLength` znaků (s debounce), vybere se jeden záznam a ten se pak zobrazí jako karta.
- Položky `AsyncCombobox` vykresluj přes `renderItem` komponentou podle typu záznamu: zákaznický účet `AccountItem`, ostatní záznamy název (`font-medium`) a pod ním popis (`text-muted-foreground`).
- Štítky (tagy): kdykoli se vybírají štítky, použij `TagPicker`. `Badge` štítky nevybírá, jen zobrazuje stav.
- Pokročilá nastavení (volby vypnuté, dokud je uživatel nezapne, a po zapnutí mají vlastní nastavení): vždy `SwitchSectionGroup` se `SwitchSection` pro každou volbu; nastavení volby patří do `children` a rozbalí se po zapnutí.

## Datum a čas

- Samostatný kalendář: `Calendar`.
- Datum + čas v aplikaci: aplikační `date-time-picker` a `time-picker` ve `web/components/ui/` (ne v kitu — jsou doménové).

## Složené a sekundární prvky

- Hledání: `Search`, ve výchozím stavu stále otevřené. V záhlaví nad tabulkou nebo seznamem `Search collapsible` (vpravo, jedno na stránku): sbalené je jako outline tlačítko jen s lupou, po kliknutí se rozbalí doleva. Pro hledání uvnitř formuláře nebo s vlastním rozložením použijte `InputGroup` s `SearchIcon` v `InputGroupAddon`.
- Tlačítko přilepené na vstup (kopírovat, vygenerovat): `InputGroupButton`.
- Výběr jedné z několika voleb (období, režim, jednotka): `ButtonGroup variant="segmented"` s `ButtonGroupItem`.

## Vzhled a stavy ovládání

Principy z brand manuálu, hodnoty z tokenů — pravidla popisují skin komponent
kitu (`Select`, `NativeSelect`, `Input`), ne nové API:

- Okraj ovládání je **jemný neutrální** (`--input`) — žádný výrazný tmavý
  rámeček. Po výběru ani při ovládání klávesnicí se nepřidává dodatečný
  obrys nebo stín; zaměření řeší standardní focus ring, ne změna konstrukce.
- Select má významovou ikonu vlevo a chevron vpravo; text má vlastní prostor
  mezi nimi. Ikony kitového selectu drží komponenta — neduplikuj je vlastními.
- Výška základního ovládání nejméně 44 px. Pro hustá rozhraní (toolbary,
  tabulky) použij menší velikosti komponent (`sm`/`xs`) — proporcionálně
  zmenšené, ne vlastní CSS.
- Neaktivní pole má atribut `disabled`; viditelný popisek je svázaný s polem
  (`FieldLabel` + `htmlFor`).

## Validace a odeslání

- Chyby piš do `FieldError` u konkrétního pole; souhrnnou chybu formuláře dej do `Alert` nad formulář.
- Chybové stavy nesděluj toastem — toast je pro výsledek akce, ne pro validaci.
- Patička formuláře: primární `Button` (submit) + `Button variant="ghost"` (zrušit). Primární popisek je sloveso („Uložit", „Odeslat"), ne „OK".
- Během odesílání tlačítko `disabled` + `Spinner` (`<Spinner data-icon="inline-start" /> Odesílám…`).
- Destruktivní submit potvrzuj přes `ConfirmDialog`, ne inline.
