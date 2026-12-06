# Changelog

Formát podle Keep a Changelog, verze podle SemVer (MAJOR rozbije uložené hry nebo formát, MINOR přidá, PATCH opraví).
Verze 2.x a starší popisuje archiv na větvi `archiv-2.7.1` (soubory `README.md`, `SESSION_HANDOFF.md`).

## [Nevydáno]

Změny repa bez nového sestavení (rozhodnutí autora 2026-12-06).

### Změněno
- Licence kódu je MIT (dřív „všechna práva vyhrazena“); data třetích stran si ponechávají vlastní licence.
- Archiv verze 2.7 už není ve stromu hlavní větve: je celý na větvi `archiv-2.7.1` (a v historii). Strom se zmenšil z 243 na 34 MB.
- Nástroje pro data čtou originály z `../dinos-archiv` nebo z proměnné `ORIG`.

## [3.0.1] – 2026-12-06

Uplatnění standardů (sw-standardy 1.3, etapa S2). Hratelnost se nemění, uložené hry zůstávají platné.

### Přidáno
- Řízený konec: „Ukončit“ v hlavním menu se zeptá, uloží postup, zastaví smyčku, zruší posluchače, zavře zvuk, uvolní grafiku a ukáže obrazovku se „Spustit znovu“.
- Kontrola při startu (`bootCheck`): co prohlížeč umí (WebGL 2, úložiště, zvuk, ovladač), je v diagnostice.
- Údaje o sestavení na jednom místě: verze z `package.json`, datum a commit; okno O hře je ukazuje.
- `credits.json`: jediný zdroj autorů a původu dat pro okno O hře i dokumenty.
- Zkouška cyklu (`MODE=cyklus`): po 10 bězích nepřibývají prostředky na GPU ani uzly stránky; zkouška řízeného konce.
- `project.json`, `CLAUDE.md`, `LICENSE`, `docs/MAP.md`, `TODO.md`, deník `.std/`.

### Změněno
- Hra je v kořeni repa (dřív složka `dinos3/`); archiv verze 2.7 byl beze změny obsahu přesunut do `external/dinos-2.7/` (později na větev `archiv-2.7.1`).
- Sestavený soubor je `dist/Dinos_3.html` (dřív v kořeni), vedle něj `dist/BUILD.json` s otiskem.
- 3D pohled při ukončení uvolní geometrie, materiály i textury a vrátí grafický kontext.

### Opraveno
- Prohlížeč, který zakáže už čtení `localStorage` (izolovaný rámec, blokované cookies), hru shodil při startu; teď hra běží bez ukládání.

## [3.0.0] – 2026-11-20

Přestavba verze 2.7: třetinová velikost (63,7 → 20,1 MB), nové herní prvky (lovecký trans, etapy, další dny, noc a déšť s účinkem, oživení, denní výprava, postup mezi běhy), nové nabídky z deklarací, 107 testů. Podrobně `docs/v3.0.0/` a `README.md`.
