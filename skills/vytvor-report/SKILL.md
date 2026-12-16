---
name: vytvor-report
description: Vytvoř nebo aktualizuj stručný report ke stránce projektového webu po dokončení práce na prototypu, komponentě nebo kitu. Report sdílí slug stránky, ukládá se jako .md vedle ní a prepare ho automaticky vykreslí ve vzhledu UI kitu a přidá do rozcestníku.
---

# Report k prototypu

Report zachycuje poznatky z právě dokončené práce, dokud je kontext
nejlevnější zachytit: jaké lokální komponenty vznikly, co by se mělo
povýšit do kitu nebo guide, kde se opakoval vzor a jak bylo ověřeno.
Uzavírá zpětnovazební smyčku pro `priprav-guidelines-styly` a
`postav-ui-kit`.

## Kdy report psát

- Na konci práce z `prototypuj`, `postav-komponentu` nebo `postav-ui-kit`,
  která vytvořila novou stránku, netriviální lokální komponentu, objevila
  nesoulad guide ↔ runtime nebo zopakovala vzor už existující jinde.
- Není to gate: drobné iterace (barva, text, rychlost animace) si záznam
  nezaslouží. Při nejasnosti se uživatele neptej — report napiš stručně
  nebo ho vynechej a nezdržuj předání výsledku.

## Konvence

- Report nese stejný slug jako stránka, jen koncovku `.md` — vedle
  `pages/slug.html` tedy `pages/slug.html` → `pages/slug.md`.
- Následující `prepare` (nebo `publish`) z něj automaticky vygeneruje
  statickou stránku `pages/slug-report.html` ve vzhledu kitu a přidá
  na ni odkaz „report" v rozcestníku `pages/index.html`. Ručně
  negenerovaný `*-report.html` nezakládej — suffix je vyhrazený.
- Smažeš-li zdrojový `.md`, `prepare` osiřelý `-report.html` uklidí.

## Obsah

Piš v jazyce projektu (výchozí čeština), stručně. Podporovaný markdown:
nadpisy `#`/`##`/`###`, odstavce, **tučné**, `inline kód`, odrážkové
seznamy a tabulky. První `# Nadpis` se stane titulkem stránky reportu.

Doporučená osnova — použij jen sekce, ke kterým je co říct:

1. **Kontext** — odkaz na stránku, datum, použité skilly, jednou větou
   o co šlo.
2. **Nové lokální komponenty** — tabulka `@prototype-component` komponent:
   jméno, co dělá, z čeho kitu se skládá.
3. **Kandidáti do kitu** — co z nich má smysl povýšit do `ui/` a proč;
   uveď i to, co povýšit nedává smysl, ať se návrh neopakuje zbytečně.
4. **Nesoulad guide ↔ runtime** — kde se skutečné chování/tokeny lišily
   od guide, jak jsi to obešel.
5. **Opakované vzory** — layout nebo kompozice kopírované napříč
   prototypy bez zavedené komponenty nebo dokumentovaného vzoru.
6. **Ověření** — co a jak bylo ověřeno (prohlížeč, testy, kontroly).

Pro konkrétní příklad reportu s kompletní strukturou se podívej do
existujících projektů, kde už reporty vznikly.
