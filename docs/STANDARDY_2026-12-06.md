# Uplatnění standardů — 6. 12. 2026

Nástroj: sw-standardy 1.3.0 (github.com/OndrejKaplan-DRM/STANDARDS), etapa **S2 Produkt**. Větev `standardy` vychází z `v3` (`937f895`). Větve `main` a `v3` se nezměnily.

## Výsledek

**Etapa S2 je splněná**, s jednou výjimkou: brána A3 (velikost repa) platí jen díky výjimce do 2027-03-01, protože archiv verze 2.7 zůstal ve stromu. Nic se nemazalo.

| Audit | Před (`v3`) | Po (`standardy`) | Cíl S2 |
|---|---|---|---|
| Verdikt | nesplněno | splněno | |
| Standardy splněné na 100 % | 32 % | 76 % | ≥ 25 % |
| Splněné aspoň na 75 % | 38 % | 86 % | ≥ 50 % |
| Splněné aspoň na 50 % | 51 % | 95 % | ≥ 75 % |
| Průměr plnění | 0,46 | 0,91 | |
| Padlé brány | A3, H1 | žádná (A3 výjimkou) | 0 |

Audit „před“ měřil odhadem z textu, audit „po“ přes ESLint; u délky funkcí (B2) a nepoužitých symbolů (B5) proto čísla nejsou přesně srovnatelná.

## Parametry repa

| Parametr | Před | Po | Poznámka |
|---|---|---|---|
| Verzované soubory | 499 | 522 | přibyly dokumenty, manifesty a deník |
| Velikost stromu | 242,6 MB | 242,6 MB | **beze změny: nic se nemazalo** |
| z toho archiv 2.7 | 209,2 MB, 343 souborů, roztroušený v kořeni | 208,5 MB, 332 souborů v `external/dinos-2.7/` | 11 souborů (rozbor 2.7, záznamy 3.0.0) zůstalo v `docs/` |
| z toho hra | 33,4 MB, 156 souborů (`dinos3/` + `Dinos_3.html`) | 34,1 MB, 190 souborů (kořen) | |
| Položky v kořeni | 27 | 21 | bez teček 26 → 19 |
| Největší soubor | 60,8 MB | 60,8 MB | sestavení 2.7 v archivu |
| Jména s mezerou nebo diakritikou | 72 | 72 | všechna v archivu; hra 0 |
| Řádky kódu hry (`src/`, moduly a styl) | 6 202 | 6 278 | řízený konec, kontrola při startu |
| Jednotkové testy | 107 | 108 | |
| Kontroly v prohlížeči | 73 | 83 | nový režim `cyklus` |
| Commity na větvi | 16 | 19 | |
| Sestavený soubor | 20 110 197 B | 20 114 709 B | |

Kdyby archiv z větve odešel (zůstává na `main`, `v3` a `archiv-2.7.1`), strom by měl 34 MB a A3 by prošla bez výjimky.

## Co se změnilo

**Struktura**

- Hra je v kořeni repa (dřív `dinos3/`). Archiv verze 2.7 je přesunutý do `external/dinos-2.7/`: 332 souborů, obsah i vzájemné cesty beze změny, ověřeno otisky.
- Sestavený soubor je `dist/Dinos_3.html`, vedle něj `dist/BUILD.json` s otiskem SHA-256.
- Nové soubory: `project.json`, `CLAUDE.md`, `LICENSE`, `CHANGELOG.md`, `TODO.md`, `credits.json`, `docs/MAP.md`, `licenses/`, `.std/`.

**Kód (verze 3.0.1, hratelnost a uložené hry beze změny)**

| Standard | Nález | Oprava |
|---|---|---|
| C3 | čtení `localStorage` mimo `try` na třech místech; v izolovaném rámci by hra nenastartovala | `browserStorage()` + test |
| D1, D3 | 18 posluchačů bez úklidu, žádný řízený konec | „Ukončit“ v menu: uloží postup, zruší posluchače, zavře zvuk, uvolní grafiku, obrazovka „Spustit znovu“ |
| D2 | žádná zkouška cyklu | `MODE=cyklus`: po 10 bězích 0 % přírůstku geometrií, textur, programů a uzlů stránky |
| G4 | kontrola při startu nebyla pojmenovaná ani vidět | `bootCheck`, schopnosti prohlížeče v diagnostice |
| H2, H3 | verze ručně na čtyřech místech | jediný zdroj `package.json`; sestavení nese datum a commit, okno O hře je ukazuje |
| I1, I2 | autoři a licence natvrdo v kódu, projekt bez licence | `credits.json` čte okno O hře; `LICENSE` (všechna práva vyhrazena) |
| F3 | scéna neměřená | změřeno: za běhu 1 905 volání kreslení a 853 tisíc trojúhelníků, v menu 2 410 a 1 026 tisíc |

131 ze 155 souborů hry má stejný obsah jako před úpravou, včetně všech pravidel hry (`src/game/`) a všech dat (`public/`).

## Ověření, že se nic nepoškodilo

Vše nad výsledným `dist/Dinos_3.html` (sestavení ze zdrojů `dbc56db`), Chrome se softwarovým WebGL 2:

| Zkouška | Výsledek |
|---|---|
| Jednotkové testy | 108 / 108 (107 původních beze změny + 1 nový) |
| Funkční kontroly v prohlížeči | 33 / 33, stejná sada jako u 3.0.0 |
| Rozložení na 5 velikostech | 40 / 40 |
| Cyklus a řízený konec | 10 / 10 |
| Kontrola sestavení | 83 datových souborů a 4 písma se stejnými otisky jako zdroje |
| Archiv 2.7 | 332 / 332 souborů se stejným otiskem a relativní cestou |

Neověřeno, stejně jako u 3.0.0: skutečná grafická karta, zvuk poslechem, skutečný telefon, ovladač, Safari.

## Co zůstalo otevřené

| Standard | Stav | Proč |
|---|---|---|
| A3 velikost repa | výjimka do 2027-03-01 | archiv 2.7 ve stromu; rozhodnutí je na autorovi |
| F3 rozpočet scény | nesplněno | 1 905 volání kreslení proti cíli 300 a mezi 800; práce na vykreslování, ne na pořádku |
| F2 čas snímku | neměřeno | potřebuje skutečný stroj (T460) |
| B2 délka funkcí | 0,30 | `Runner.update` má 199 řádků |
| F5 adaptivní kvalita | chybí | jen ruční volba ostrosti |
| E1 panel | 0,75 | falešný poplach nástroje: hlasitost hudby a efektů zvlášť hra má |

Úkoly jsou v `TODO.md`, podněty pro nástroj v `STANDARDS/denik/podnety/dinosaurus.md`.

## Dodatek: rozhodnutí autora (6. 12. 2026)

1. **Archiv 2.7 odebrán ze stromu.** Je celý na větvi `archiv-2.7.1` (commit `453ad9a`), na větvi `v3` a v historii. Výjimka A3 je zrušená.
2. **Licence kódu je MIT.** Data třetích stran si ponechávají vlastní licence (`credits.json`).
3. **Větev `standardy` je sloučená do `main`** rychlým posunem.
4. **Scéna se nezeštíhluje.** F3 zůstává nesplněné a je v `TODO.md` jako odložené.

Hra samotná se nezměnila: `dist/Dinos_3.html` je tentýž soubor (verze 3.0.1, zdroje `dbc56db`), proto se zkoušky v prohlížeči neopakovaly. Znovu proběhly jednotkové testy, kontrola sestavení a audit standardů; čísla po rozhodnutí jsou v tabulce.

| Parametr | Před (`v3`) | Po standardech | Po rozhodnutí |
|---|---|---|---|
| Velikost stromu | 242,6 MB | 242,6 MB | **34,1 MB** |
| Verzované soubory | 499 | 522 | 190 |
| Položky v kořeni | 27 | 21 | 20 |
| Největší soubor | 60,8 MB | 60,8 MB | 19,2 MB (`dist/Dinos_3.html`) |
| Nejdelší cesta | 81 znaků | 100 znaků | 47 znaků |
| Jména s mezerou nebo diakritikou | 72 | 72 | 0 |
| Audit S2: 100 % / ≥ 75 % / ≥ 50 % | 32 / 38 / 51 % | 76 / 86 / 95 % | 74 / 88 / 95 % |
| Průměr plnění | 0,46 | 0,91 | 0,90 |
| Brány | padají A3, H1 | A3 výjimkou | všechny bez výjimky |

Průměr klesl o setinu, protože A3 už není vyňatá, ale počítá se: sestavený soubor má 19,2 MB proti cíli 10 MB (plnění 0,77).
