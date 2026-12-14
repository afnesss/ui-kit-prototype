# CareCloud HTML stránky v projektovém webu

Pravidla designu, formulářů, rozvržení a interakcí platí i pro prototypy.
Výstupem je HTML podstránka projektového webu načítaná přes HTTP nebo HTTPS.

- Použij pracovní kopii projektu a jako vzor jeho `pages/ukazka.html`.
- Komponenty a utility importuj z projektového `ui/index.mjs`, například
  `import { Button, Dialog, cn } from '../ui/index.mjs'`.
- Dostupné exporty výchozího kitu jsou v
  `../../skills/publikuj-web/assets/carecloud-ui/exports.json`.
- Zachovej import mapu, jednu instanci Reactu a Babel Standalone před
  inline skriptem s `type="text/babel"` a `data-type="module"`.
- Použij sdílené `ui/theme.css` a ověř skutečné API komponent. Rozšíření
  společných stylů patří do projektového CSS.
- Zachovej navigaci, fokus, stavy a interakce se zřetelnými mock daty.
  Přípravu rozcestníku a verzování importů obstará `prepare` nebo `publish`.

## Brand pravidla pro prototypy

Prototypy jsou webové plochy — kromě aplikačních obrazovek na nich platí
brand vrstva guide (`01-znacka.md` až `05-pohyb-a-grafy.md`):

- Hero a úvodní sekcí používej dvoubarevné nadpisy (inkoust + přechod
  `var(--cc-gradient)`), krátký doprovodný popisek ve verzálkách a jedno
  hlavní CTA — viz `03-typografie.md`.
- Obrazové kompozice v hero sekcích řídí vzory O1–O6 z `04-vizualni-jazyk.md`;
  obrázky O1–O5 neztmavuj, u O6 jen jas 78 %.
- Marketingová tlačítka (hero CTA) používají primární přechod nebo plnou
  brand variantu; aplikační ovládání zůstává na sémantických variantách
  kitu — viz `02-barvy.md`.
- Grafy v prototypech používají pastelové řady z `05-pohyb-a-grafy.md`.

Publikování a ověření řídí `../../skills/publikuj-web/SKILL.md`.
