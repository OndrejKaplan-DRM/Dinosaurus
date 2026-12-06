# Dinoš — pravěký běh

Nekonečný běh ve třech pruzích s malým dravcem. Verze 3 je přestavba Dinoše 2.7: třetinová velikost, nové herní prvky, postup mezi běhy a nabídky postavené znovu.

**Spuštění:** otevři `dist/Dinos_3.html` v Chrome, Edge nebo Firefoxu. Soubor má 20,1 MB, obsahuje všechna data a nepotřebuje server ani internet. Zvuk se zapne prvním kliknutím nebo stiskem klávesy. Ze zdrojů: `npm ci && npm run dev`.

Změny po verzích jsou v `CHANGELOG.md`, co zbývá v `TODO.md`. Archiv verze 2.7 (původní balík, originály modelů a hudby) je na větvi `archiv-2.7.1`; vedle repa ho připojíš příkazem `git worktree add ../dinos-archiv archiv-2.7.1`.

## Co je nové proti 2.7

| Oblast | 2.7 | 3.0 |
|---|---|---|
| Velikost samostatného souboru | 63 721 172 B | 20 110 197 B (−68 %) |
| Model dinosaura | 11,4 MB | 0,5 MB (stejný model z Meshy, zjednodušená síť, textura 1024 px) |
| Krajina a zvířata (43 modelů) | 16,7 MB | 4,9 MB (komprese meshopt, textury WebP 512 px) |
| Hudba (8 skladeb ze Suno) | 15,8 MB | 8,5 MB (Opus 56 kb/s z původních MP3) |
| Fyzika úlomků | knihovna Rapier (2 MB) | 75 řádků vlastní balistiky |
| Textury půdy, kůry a skal | bez doloženého původu | kůra a skály z balíčků Quaternius (CC0), půda vlastní |
| Testy | 80 | 107 + 73 kontrol v prohlížeči |

### Herní prvky

- **Lovecký trans.** Jantar, kousnutí a těsné úhyby plní ukazatel. Plný ukazatel na 6 s zrychlí běh, zdvojnásobí body, přitáhne jantar ze sousedního pruhu a nechá prorazit větve, kořist, trní a kořeny. Kameny a kmeny platí dál.
- **Etapy.** Vstup do každého z pěti úseků krajiny dá prémii, oznámení a 60 m klidné cesty.
- **Další dny.** Za posledním úsekem (4 500 m) začíná každých 1 500 m nový den se zvednutým stropem rychlosti a vyšší prémií.
- **Noc a déšť mají váhu.** V noci jsou odměny 1,25× vyšší. Za deště jsou louže na trati od začátku a přeběhnutí mezi pruhy trvá déle.
- **Oživení.** Jednou za běh jde vstát za 25 jantarů ze zásoby. Běh po oživení se nepočítá do rekordů.
- **Denní výprava.** Trať daná datem, stejná pro každého, s vlastním rekordem dne.
- **Postup mezi běhy.** Zkušenosti, šest hodností, tři souběžné úkoly (10 druhů × 3 stupně), zásoba jantaru a šest zbarvení dinosaura odemykaných hodností.

### Nabídky

Všech deset vad z `docs/SHELL_HODNOCENI.md` je opravených a každou hlídá zkouška:

| Vada 2.7 | Stav ve 3.0 |
|---|---|
| V1 telefon na šířku: část menu nedosažitelná | každé okno se posouvá, menu má na šířku dva sloupce; měřeno na 5 velikostech |
| V2 Enter na „Nastavení“ spustil běh | Enter a mezerník patří prvku pod fokusem |
| V3 fokus se po kliknutí ztrácel | šipky chodí nabídkou, po zavření okna se fokus vrací, odkud přišel |
| V4 počasí z Vývojáře se uložilo hráči | panel Vývojář má vlastní stav, do nastavení nezapisuje |
| V5 stíny ve 2D nedělaly nic | volba se ve 2D nenabízí; každá volba má `apply` a `probe` |
| V6 mrtvý klíč `renderer` | je z něj volba „Vykreslování: Automaticky / Úsporné 2D“ |
| V7 hlášky přes kartu pauzy | v pauze a ve výsledcích se nekreslí |
| V8 „Začít znovu“ bez potvrzení | ničivé akce se ptají, fokus je na „Zpět“ |
| V9 Vývojář v menu pro každého | objeví se až po zapnutí v Nastavení → Data |
| V10 chybí O hře | okno O hře s autory, původem a licencemi |

Nově: Deník lovce (hodnost, úkoly, zbarvení, rekordy), nápověda generovaná z dat hry, obrazovka výsledků s rozpisem běhu, odpočet po pauze, ovladač (gamepad) ve hře i v nabídkách, převzetí rekordů a voleb z verze 2.

## Mapa složek

```
index.html            kostra stránky
src/
  app.mjs             propojení: stav → pohled, zvuk, nabídky; smyčka a řízený konec
  config.mjs          verze (vkládá ji sestavení z package.json)
  input.mjs           klávesnice, dotyk, gesta, ovladač
  save.mjs            profil a nastavení v localStorage, převod z verze 2
  game/               pravidla bez DOM: core (běh), meta (postup), progression, grove, environment, guide
  render/             view3d a view2d se shodným rozhraním, svět, dinosaurus, obloha, úlomky
  audio/              zvuky a hudební režie
  ui/                 shell (obrazovky a okna), hud, nastavení z deklarací, panel Vývojář
public/               data vkládaná do výsledného souboru
tests/                node --test (pravidla, postup, vstupy, ukládání, nastavení, data)
tools/                build.mjs, build-info.mjs, validate-build.mjs, optimize-assets.sh, make-textures.py, qa/ (zkoušky v prohlížeči)
dist/                 Dinos_3.html (hotová hra) a BUILD.json (otisk)
docs/                 MAP.md, rozbor a známka verze 2.7, záznamy verze 3.0.0
licenses/             texty licencí součástí třetích stran
credits.json          autoři a původ dat (čte ho okno O hře)
project.json          manifest projektu (etapa standardů, cílové stroje)
CLAUDE.md             pravidla pro práci s AI
```

Pravidlo vrstev: `game/` neví o prohlížeči, `render/` a `ui/` nevědí o sobě navzájem, všechno spojuje `app.mjs`. Seznam modulů s účelem je v `docs/MAP.md`.

## Sestavení a zkoušky

```
npm ci
npm test                      # 108 testů
npm run build                 # dist/Dinos_3.html
node tools/validate-build.mjs # vložená data se shodují se zdroji, verze sedí s package.json
```

Zkoušky v prohlížeči (Playwright a Chrome; bez grafické karty stačí `--disable-gpu`). Adresa je buď vývojový server, nebo sestavený soubor:

```
URL=file://$PWD/dist/Dinos_3.html PW=/cesta/k/playwright MODE=funkce node tools/qa/check.cjs   # 33 kontrol chování
URL=file://$PWD/dist/Dinos_3.html PW=/cesta/k/playwright MODE=layout node tools/qa/check.cjs   # 40 kontrol dosažitelnosti na 5 velikostech
URL=file://$PWD/dist/Dinos_3.html PW=/cesta/k/playwright MODE=cyklus node tools/qa/check.cjs   # 10 běhů bez přírůstku prostředků, řízený konec
```

Zeštíhlení dat z originálů (potřebuje `@gltf-transform/cli` a FFmpeg). Originály jsou na větvi `archiv-2.7.1`; nástroje je čekají v `../dinos-archiv` (`git worktree add ../dinos-archiv archiv-2.7.1`), jiné místo nastaví proměnná `ORIG`.

```
GT=/cesta/k/gltf-transform bash tools/optimize-assets.sh
python3 tools/make-textures.py
```

Standardy (github.com/OndrejKaplan-DRM/STANDARDS, etapa S2): `python3 <STANDARDS>/scripts/std.py check .`

## Ověřeno a neověřeno

Ověřeno 6. 12. 2026 nad sestaveným souborem `dist/Dinos_3.html` (verze 3.0.1) v Chrome se softwarovým WebGL 2:

- 108 jednotkových testů.
- 33 funkčních kontrol: klávesnice a fokus, účinek každé z 18 voleb, únik z Vývojáře, pauza a potvrzení, odpočet, trans, výsledky, oživení, trvalost po novém načtení, 2D režim, poškozené záznamy.
- 40 kontrol rozložení: 1280×720, 390×844, 844×390, 667×375, 820×1180.
- 10 kontrol cyklu a konce: po 10 bězích 0 % přírůstku geometrií, textur, programů a uzlů stránky; řízený konec uvolní grafiku, zvuk i posluchače.
- Kontrola sestavení: vložená data mají stejné otisky jako zdroje, verze sedí s `package.json`.

Neověřeno:

- **Skutečná grafická karta.** Vše běželo softwarově při 1–4 snímcích za sekundu. Plynulost a vzhled na skutečném zařízení zná až hráč. Scéna je těžká: za běhu 1 905 volání kreslení a 853 tisíc trojúhelníků na snímek (viz `TODO.md`).
- **Zvuk poslechem.** Hudba je překódovaná z původních MP3 na Opus 56 kb/s; hraní a přepínání skladeb hlídají testy, kvalitu poslechu ne.
- **Skutečný telefon.** Dotyk a rozložení jsou ověřené emulací, ne na zařízení.
- **Ovladač.** Čtení tlačítek hlídají testy, skutečný ovladač připojený nebyl.
- **Safari.** Hudbu v Ogg přehraje Safari až od verze 18.4 (macOS 15.4, iOS 18.4); ve starší hra poběží bez hudby. Stejné omezení měla i verze 2.7, která měla hudbu také v Ogg.
- **Vyvážení.** Čísla transu, prémií a úkolů jsou nastavená odhadem a testy hlídají jen jejich logiku. Jestli je hra zábavná, se pozná hraním.

## Původ a licence

| Součást | Původ | Licence |
|---|---|---|
| Model dinosaura | Meshy, účet autora hry | podmínky Meshy pro placený účet |
| Krajina a zvířata (43 modelů), kůra, skály | Quaternius | CC0 1.0 |
| Půda | `tools/make-textures.py` | CC0 1.0 |
| Zvuky | Kenney, fvcalderan | CC0 1.0 |
| Hudba (8 skladeb) | Suno, účet autora hry | podmínky Suno pro placený účet |
| Písmo Fredoka | Ben Nathan a spoluautoři | SIL Open Font License 1.1 |
| Three.js 0.180.0 | three.js | MIT |

Úplný seznam s úpravami je v `credits.json`, texty licencí ve složce `licenses/`. Kód hry je pod licencí MIT (`LICENSE`); model dinosaura z Meshy a hudba ze Suno se řídí podmínkami těchto služeb.
