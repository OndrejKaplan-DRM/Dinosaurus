# TODO

Co zbývá po uplatnění standardů (2026-12-06). Pořadí podle přínosu.

## Čeká na Ondřeje

- [ ] **Archiv 2.7 ve větvi.** `external/dinos-2.7/` má 209 MB (332 souborů) a soubor 60,8 MB; kvůli němu padá brána A3 (výjimka do 2027-03-01). Archiv je celý i na větvích `main`, `v3` a `archiv-2.7.1`. Po souhlasu: `git rm -r external/dinos-2.7` na větvi `standardy`, strom klesne z 243 na 34 MB a výjimka zanikne.
- [ ] **Licence.** `LICENSE` říká „všechna práva vyhrazena“. Pokud má být hra otevřená, vybrat licenci (MIT pro kód, CC BY pro obsah) a přepsat `LICENSE` a `project.json`.
- [ ] **Sloučení** větve `standardy` do `main`.
- [ ] **Měření na skutečném zařízení** (T460): snímky za sekundu ve hře → `std attest F2 <p95 ms>`; podle výsledku stanovit meze v `project.json` → `budgets`.

## Kód

- [ ] **F3: scéna je těžká.** Za běhu 1 905 volání kreslení a 853 tisíc trojúhelníků na snímek, v menu 2 410 a 1 026 tisíc (cíl pro slabý stroj 300 volání, mez 800). Najít, co kreslí po kusech (`src/render/world.mjs`, `details.mjs`), a sloučit do instancí; vzdálené stromy zjednodušit.
- [ ] B5: nepoužité proměnné v `src/render/world.mjs` (`lerp`, `norm`, `f`, `e`) a dva nepoužité importy v `tests/expansion.test.mjs`.
- [ ] B2: `Runner.update` v `src/game/core.mjs` má 214 řádků; rozdělit na kroky (pohyb, trať, srážky, odměny). Testy pravidel to hlídají.
- [ ] B1: `src/render/canvas-scene.mjs` má 675 řádků (cíl 600); oddělit kreslení krajiny od kreslení postav.
- [ ] C2: konstanty opakované ve dvou souborech (délka cyklu krajiny 180 m, šířky pruhů) dát do `src/game/constants.mjs`.
- [ ] F5: adaptivní ostrost podle změřeného času snímku (dnes jen ruční volba Ostrost obrazu).
- [ ] Nástroje z verze 2.7, které verze 3 nepoužívá (`tools/compose.py`, `tools/prepare-music.py`, `tools/bake-sprites.mjs`, `tools/inspect-pose.mjs`): ověřit a vyřadit.

## Neověřeno (z verze 3.0.0, platí dál)

Skutečná grafická karta, zvuk poslechem, skutečný telefon, skutečný ovladač, Safari, vyvážení herních čísel.
