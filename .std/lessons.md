# Lekce projektu Dinoš

Max 40 řádků. Formát: `- [rozsah] pravidlo. (důkaz, datum)`.

- [struktura repa] Hra patří do kořene; archiv 2.7 je na větvi `archiv-2.7.1` a nemění se. Soubory z repa se nemažou bez Ondřejova výslovného souhlasu: nejdřív přesun a výjimka, smazání až po jeho „ano“. (proutek 2026-12-06: přesun 332 souborů se shodnými otisky, hromadné mazání prostředí odmítlo; Ondřej odebrání schválil týž den)
- [ukládání] K `localStorage` jen přes `browserStorage()` ze `src/ui/store.mjs`; výchozí parametr `= globalThis.localStorage` se vyhodnotí mimo `try` a v izolovaném rámci shodí start. (C3, test „prohlížeč, který zakáže i čtení localStorage“, 2026-12-06)
- [posluchače] Posluchač na `window` nebo `document` dostane `signal` z `life`; jinak ho řízený konec nezruší. (D1: 18 posluchačů, 0 uvolněných před proutkem; zkouška cyklus „po konci klávesy nic nespustí“, 2026-12-06)
- [verze] Verzi měň jen v `package.json`; sestav až po commitu zdrojů, jinak sestavení nese otisk předchozího commitu. (3.0.0 měla verzi ručně na 4 místech; 2026-12-06)
- [výkon] Scéna má za běhu 1 905 volání kreslení a 853 tisíc trojúhelníků, v menu 2 410 a 1 026 tisíc; počty z `renderer.info` platí i bez GPU a měří je `MODE=cyklus`. (atestace F3, 2026-12-06)
- [zkoušky v prohlížeči] Tři skupiny (`funkce`, `layout`, `cyklus`) trvají při softwarovém vykreslování dohromady desítky minut; pouštět po jedné na pozadí, oddělené `;` (ne `&&`), a během nich nesestavovat. (závěrečné zkoušky 2026-12-06: 33 + 40 + 10 kontrol)
- [nabídky] Zásah tlačítka ověřuj přes `elementFromPoint`, ne jen `el.click()`: prázdná vrstva s `pointer-events: auto` zakryla celé menu a testy prošly. (3.0.0, 2026-11-20)
