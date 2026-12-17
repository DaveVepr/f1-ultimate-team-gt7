# F1 ULTIMATE TEAM — Gran Turismo 7 Masterpiece Edition

Kompletní webová aplikace kombinující **FIFA Ultimate Team** (otevírání balíčků, walkout animace, rarita karet, duplikáty, prodej a SBC výměna 3 za 1) se světem **Formule 1 (1950–2026)** a luxusní vizuální estetikou **Gran Turismo 7**.

## Jak hru spustit

Aplikace funguje **dvěma způsoby** (bez nutnosti cokoliv instalovat):

1. **Okamžité spuštění dvojklikem**: Otevři soubor `index.html` v libovolném moderním prohlížeči (Chrome, Edge, Safari, Firefox). Všech 60 reálných portrétů jezdců je předkompilováno i v `js/portraits.js`, takže fungují okamžitě i offline přes `file://`.
2. **Lokální server (doporučeno)**: Ve složce projektu spusť například `python3 -m http.server 8080` (nebo rozšíření *Live Server* ve VS Code) a otevři `http://localhost:8080`.

## Struktura složky

- `index.html` — Hlavní kostra aplikace, 8 pavilonů resortu a Walkout Theater
- `css/styles.css` — Kompletní Vanilla CSS design systém ve stylu Polyphony Digital GT7 & neoseknutá 3D geometrie karet
- `js/data.js` — Databáze 60 legend F1 (1950–2026), vektorové SVG vlajky států, kalendář 10 GP, balíčky, tuning a perzistentní stav
- `js/portraits.js` + `assets/drivers/*.jpg` — Všech 60 reálných fotografií jezdců lokálně pro okamžité vykreslení (0 ms)
- `js/audio.js` + `assets/audio/*` — GT7 Jukebox se 4 studiovými skladbami (CC-BY Kevin MacLeod), syntezátorem UI efektů a možností nahrát **vlastní F1 MP3 / WAV** přímo v přehrávači
- `js/cards.js` — Vykreslování 3D karet (včetně odznaků `+N DUPL.`), studiového monopostu F1 2026 a metalických balíčků
- `js/walkout.js` — Interaktivní roztržení balíčku a vícefázové Walkout animace (včetně Zlatého trezoru GT7 pro ICON legendy)
- `js/race.js` — Interaktivní 20vozový simulátor Grand Prix (5 červených světel, Dual Pit Wall, ERS, směsi Pirelli, déšť, Safety Car, body WDC/WCC)
- `js/app.js` — Správa Skladu duplikátů, zpětný prodej karet z klubu, Scuderia Výměna (3 duplikáty → Player Pick 1 ze 3 Gold Rare+ karet), Tuning Hangár a GT Café
- `assets/images/*.jpg` — Fotorealistické 16:9 scény vygenerované na míru (World Resort Map, Walkout Tunnel, Tuning Wind-Tunnel Hangar, Brand Central Dome, GT Café Lounge)
