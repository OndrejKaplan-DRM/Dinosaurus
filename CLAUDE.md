# Dinoš: pravidla pro každou sešnu

Hra je v kořeni repa. Archiv verze 2.7 je na větvi `archiv-2.7.1` a **nemění se**: je to předaný balík jiných autorů a zdroj originálů (`git worktree add ../dinos-archiv archiv-2.7.1`).

## Na začátku

1. Přečti `.std/lessons.md` a sekci Varování v `.std/digest.md`. Pak `TODO.md`.
2. `python3 <STANDARDS>/scripts/std.py session start "co dnes" --repo .`
3. `npm ci && npm test` (108 testů, pár sekund).

## Kde co je (struktura)

| Otázka | Soubor |
|---|---|
| Co se dělá teď | `TODO.md` |
| Kde je který modul | `docs/MAP.md` (generuje `std.py map`) |
| Pravidla hry bez prohlížeče | `src/game/` (core = běh, meta = postup mezi běhy, guide = texty nápovědy) |
| Vykreslování | `src/render/` (view3d a view2d mají stejné rozhraní) |
| Nabídky, HUD, nastavení | `src/ui/` (shell, hud, settings-schema = jediné schéma voleb) |
| Propojení a smyčka | `src/app.mjs` (žádná pravidla, žádné kreslení) |
| Verze | `package.json` → `tools/build-info.mjs` → `__BUILD__` → `src/config.mjs` |
| Autoři a původ dat | `credits.json` (čte ho okno O hře) |
| Proč je to takhle | `.std/journal.jsonl` (záznamy `dec`); starší předání v `SESSION_HANDOFF.md` na větvi `archiv-2.7.1` a `v3` |
| Rozbor a známka verze 2.7 | `docs/ANALYZA.md`, `docs/SHELL_HODNOCENI.md` |

## Pravidla

- Zdroj je `src/` a `public/`; `dist/` vyrábí `npm run build` a ručně se neupravuje.
- Vrstvy: `game/` neimportuje nic z prohlížeče; `render/` a `ui/` o sobě nevědí; spojuje je `app.mjs`.
- Nová volba = jedna deklarace v `src/ui/settings-schema.mjs` s `apply` a `probe`. Volba bez účinku se nenabízí (`when`).
- Posluchač na `window` nebo `document` dostane `signal` z `life` (`app.mjs`), aby ho řízený konec zrušil.
- Viditelné = zapojené; ničivá akce se ptá; Esc vrací o úroveň; fokus se vrací, odkud přišel.
- Uložená data: klíče `dinos3:*`; záznamy verze 2 se jen čtou. Změna formátu profilu = zvednout `PROFILE_VERSION` a napsat převod.
- Data se zeštíhlují skriptem (`tools/optimize-assets.sh`, originály z `../dinos-archiv` nebo `ORIG`), ne ručně. Po změně modelů přepsat velikosti v `public/nature/manifest.json` (skript to dělá).
- Neslibuj zkoušku na skutečné grafické kartě, telefonu ani poslech zvuku, dokud neproběhly.
- Pokus, rozhodnutí, chyba s příčinou → `std.py log …` hned, ne na konci.

## Před commitem

```
npm test
npm run build && node tools/validate-build.mjs
python3 <STANDARDS>/scripts/std.py check . --ratchet
```

Vydání: nejdřív commit zdrojů, potom `npm run build` (sestavení nese otisk commitu zdrojů), `std.py stats . --release` (zapíše `dist/BUILD.json`) a commit `dist/`.

Po změně nabídek nebo vstupů navíc zkoušky v prohlížeči (`tools/qa/check.cjs`, režimy `funkce`, `layout`, `cyklus`; návod v README).

## Standardy

Projekt se řídí `sw-standardy` (github.com/OndrejKaplan-DRM/STANDARDS), etapa **S2**. Výjimky s datem jsou v `.std/waivers.json`, měření v `.std/attest.json`.

- Začátek: `std.py session start "…" --repo .`; konec: `std.py session end "shrnutí" --repo .`
- Na konci každé sešny zkopíruj `.std/journal.jsonl` do `STANDARDS/denik/journal/dinosaurus.jsonl`, vygeneruj `denik/global.md` a pushni STANDARDS.
- Práce na vlastní větvi; do `main` až se souhlasem Ondřeje. Soubory z repa se nemažou bez jeho výslovného souhlasu.
- Commity jako `Kristína (Claude) <noreply@anthropic.com>`.
