/* ==========================================================================
   F1 ULTIMATE TEAM — PADDOCK EDITION
   5C. Comprehensive F1 Manager Event Database (115+ Distinct Events)
       - 38 Qualifying Tactical Events (Traffic, Tow, Weather, Setup, FIA, Tyres)
       - 77 Race Director & Pit Wall Events (SC Crashes, VSC, Weather, Single-Car
         Mechanical/Debris, Strategy, Battles/Minigames, Stewards, Team Orders)
       - Every choice returns a structured outcome { status, headline, detail }
         so the player ALWAYS sees whether a risk paid off or backfired!
   ========================================================================== */

const QUALI_EVENTS_DB = [
  // --- TRAFFIC & TRACK POSITION (1–8) ---
  {
    id: 'q_traffic_s3', cat: 'TRAFFIC', code: 'Q3 // PROVOZ V S3',
    title: 'Vláček pomalých vozů v posledním sektoru',
    desc: 'Před {d1} se v nájezdu do finálního kola seřadily 4 monoposty hledající odstup.',
    choices: [
      { label: 'Zpomalit a vyčkat na čistý vzduch', sub: 'Jistota bez zdržení, mírně chladnější pneu', resolve: () => ({ delta: [-0.14, -0.06], status: 'ok', headline: 'ČISTÝ VZDUCH ZAJIŠTĚN', detail: '{d1} zajel čisté kolo bez provozu (−0.140 s).' }) },
      { label: 'Riskovat a předjet kolonu v nájezdu', sub: '55% šance na −0.35 s, jinak ztráta v provozu', resolve: () => Math.random() < 0.55 ? ({ delta: [-0.35, -0.10], status: 'great', headline: 'RIZIKO VYŠLO! VOLNÁ TRAŤ!', detail: '{d1} předjel kolonu a získal ideální teplotu brzd (−0.350 s)!' }) : ({ delta: [0.32, 0.12], status: 'bad', headline: 'ZDRŽENÍ V POSLEDNÍ ZATÁČCE', detail: 'Soupeř neuhnul — {d1} ztratil v S3 (+0.320 s).' }) }
    ]
  },
  {
    id: 'q_pit_release', cat: 'TRAFFIC', code: 'PIT LANE // VÝJEZD',
    title: 'Hustý provoz na výjezdu z boxů',
    desc: 'Všech 10 týmů vyjíždí do posledního kvalifikačního okna ve stejnou vteřinu.',
    choices: [
      { label: 'Vyrazit agresivně první do fronty', sub: '60% šance na volnou trať (−0.26 s), riziko penalizace', resolve: () => Math.random() < 0.60 ? ({ delta: [-0.26, -0.22], status: 'great', headline: 'PERFEKTNÍ VÝJEZD Z BOXŮ', detail: 'Oba vozy chytily čistý vzduch na čele vláčku (−0.260 s / −0.220 s).' }) : ({ delta: [0.22, 0.18], status: 'bad', headline: 'ZASEKNUTÍ NA VÝJEZDU', detail: 'Mechanici museli pustit Ferrari — chladné pneu (+0.220 s).' }) },
      { label: 'Počkat 15 sekund v garáži', sub: 'Stabilní pozice na konci pole (−0.09 s)', resolve: () => ({ delta: [-0.09, -0.09], status: 'ok', headline: 'KLIDNÝ VÝJEZD', detail: 'Oba piloti vyjeli bez stresu (−0.090 s).' }) }
    ]
  },
  {
    id: 'q_tow_team', cat: 'TOW', code: 'TEAM RADIO // SLIPSTREAM',
    title: 'Týmový vzduchový pytel (Tow)',
    desc: '{d2} může na nejdelší rovince rozrazit vzduch pro {d1} a vystřelit ho v pořadí.',
    choices: [
      { label: 'Obětovat {d2} pro tow {d1}', sub: '{d1} −0.38 s · {d2} +0.18 s', resolve: () => ({ delta: [-0.38, 0.18], status: 'great', headline: 'UKÁZKOVÝ TÝMOVÝ TOW!', detail: '{d1} získal +11 km/h na rovince (−0.380 s), {d2} ztratil +0.180 s.' }) },
      { label: 'Oba jedou samostatné kolo', sub: 'Vyrovnaný výkon obou vozů (−0.10 s)', resolve: () => ({ delta: [-0.10, -0.10], status: 'ok', headline: 'VYROVNANÉ JÍZDY', detail: 'Oba piloti zajeli solidní čisté kolo (−0.100 s).' }) }
    ]
  },
  {
    id: 'q_tow_rival', cat: 'TOW', code: 'TRACK POSITION // TOW',
    title: 'Šance chytit slipstream za Red Bullem',
    desc: 'Red Bull vyjel 3 sekundy před {d1}. Blízký závěs na rovince může srazit desetiny, ale v zatáčkách škodí špinavý vzduch.',
    choices: [
      { label: 'Přitáhnout se na 1.5 s za Red Bull', sub: '55% šance na −0.34 s, jinak ztráta přítlaku', resolve: () => Math.random() < 0.55 ? ({ delta: [-0.34, 0], status: 'great', headline: 'MASIVNÍ SLIPSTREAM!', detail: '{d1} chytil čistý tow na cílové rovince (−0.340 s)!' }) : ({ delta: [0.24, 0], status: 'bad', headline: 'ŠPINAVÝ VZDUCH V S2', detail: 'Přední křídlo ztratilo přítlak v rychlých zatáčkách (+0.240 s).' }) },
      { label: 'Nechat si 5s odstup', sub: 'Plný aerodynamický přítlak (−0.10 s)', resolve: () => ({ delta: [-0.10, -0.05], status: 'ok', headline: 'PLNÝ PŘÍTLAK', detail: 'Vůz seděl v zatáčkách jako přibitý (−0.100 s).' }) }
    ]
  },
  {
    id: 'q_outlap_slow', cat: 'TYRES', code: 'OUT-LAP // TEPLOTA PNEU',
    title: 'Studené přední pneumatiky v zahřívacím kole',
    desc: 'Teplota asfaltu klesla o 4 °C. Přední pneumatiky {d1} jsou o 12 °C pod optimem.',
    choices: [
      { label: 'Agresivní zahřívání brzd a klikatění', sub: '65% šance na ideální grip (−0.28 s), 35% přehřátí zadku', resolve: () => Math.random() < 0.65 ? ({ delta: [-0.28, -0.16], status: 'great', headline: 'IDEÁLNÍ TEPLOTA PNEU!', detail: 'Všechny 4 pneumatiky přesně v okně 98 °C (−0.280 s).' }) : ({ delta: [0.21, 0.08], status: 'bad', headline: 'PŘEHŘÁTÉ ZADNÍ PNEU', detail: 'Zadní náprava klouzala na výjezdu z vlásenky (+0.210 s).' }) },
      { label: 'Dvojité zahřívací kolo (Prep Lap)', sub: 'Bezpečné prohřátí bez rizika (−0.13 s)', resolve: () => ({ delta: [-0.13, -0.13], status: 'ok', headline: 'STABILNÍ PŘILNAVOST', detail: 'Konzistentní teploty přinesly čistý čas (−0.130 s).' }) }
    ]
  },
  {
    id: 'q_track_evo', cat: 'WEATHER', code: 'TRACK EVOLUTION // Q3',
    title: 'Rychlý vývoj trati v závěru kvalifikace',
    desc: 'Každé auto klade na asfalt novou gumu — trať zrychluje o 0.1 s za minutu, ale hrozí žlutá vlajka.',
    choices: [
      { label: 'Vyjet až v úplně poslední minutě', sub: '65% šance na −0.32 s, 35% riziko žluté vlajky', resolve: () => Math.random() < 0.65 ? ({ delta: [-0.32, -0.26], status: 'great', headline: 'VRCHOLNÁ EVOLUCE TRATI!', detail: 'Maximální grip na konci Q3 přinesl oběma vozům skvělý čas!' }) : ({ delta: [0.35, 0.28], status: 'bad', headline: 'POZDNÍ ŽLUTÁ VLAJKA!', detail: 'Soupeř roztočil vůz v S3 — oba piloti museli ubrat (+0.350 s).' }) },
      { label: 'Zajet bankovní kolo dříve', sub: 'Jistota času bez stresu (−0.08 s)', resolve: () => ({ delta: [-0.08, -0.08], status: 'ok', headline: 'BANKOVNÍ KOLO V KAPSE', detail: 'Čistý čas bez rizika přerušení (−0.080 s).' }) }
    ]
  },
  {
    id: 'q_wind_gust', cat: 'WEATHER', code: 'METEO // NÁRAZOVÝ VÍTR',
    title: 'Nárazový boční vítr v rychlých esíčkách',
    desc: 'Anemometr na trati hlásí poryvy 38 km/h v klíčové sekci středně rychlých zatáček.',
    choices: [
      { label: 'Zvýšit přední křídlo o 2 kliky v boxech', sub: 'Stabilnější nájezd, mírně nižší Vmax (−0.15 s)', resolve: () => ({ delta: [-0.15, -0.12], status: 'ok', headline: 'VYVÁŽENÉ PŘEDNÍ KŘÍDLO', detail: 'Monoposty zůstaly stabilní i v poryvech (−0.150 s).' }) },
      { label: 'Nechat nízký odpor a věřit pilotům', sub: '50% šance na −0.30 s, jinak nedotáčivost', resolve: () => Math.random() < 0.50 ? ({ delta: [-0.30, -0.18], status: 'great', headline: 'PILOTI TO UKOČÍROVALI!', detail: 'Rekordní rychlost na rovinkách přinesla −0.300 s!' }) : ({ delta: [0.25, 0.14], status: 'bad', headline: 'PORYV VĚTRU V APEXU', detail: 'Vůz vyjel široce za obrubník (+0.250 s).' }) }
    ]
  },
  {
    id: 'q_yellow_s1', cat: 'FIA', code: 'YELLOW FLAG // SEKTOR 1',
    title: 'Žlutá vlajka po výletu soupeře do štěrku',
    desc: 'Komisaři mávají žlutou vlajkou v zatáčce 4. Hrozí penalizace za nerespektování zpomalení.',
    choices: [
      { label: 'Krátce ubrat a dobít ERS na S2/S3', sub: 'Bez rizika trestu + silný závěr (−0.12 s)', resolve: () => ({ delta: [-0.12, -0.10], status: 'ok', headline: 'CHYTRÉ REKUPEROVÁNÍ', detail: 'Čistý průjezd S1 a plný ERS v závěru kola (−0.120 s).' }) },
      { label: 'Zůstat na plném plynu a doufat v zelenou', sub: '55% šance na −0.34 s, jinak +0.42 s penalizace', resolve: () => Math.random() < 0.55 ? ({ delta: [-0.34, -0.18], status: 'great', headline: 'ZELENÁ VLAJKA TĚSNĚ PŘED NÁJEZDEM!', detail: 'Trať se uvolnila v pravou chvíli (−0.340 s)!' }) : ({ delta: [0.42, 0.16], status: 'bad', headline: 'ŠKRTNUTÉ KOLO / PENALIZACE FIA', detail: 'Stewardi potrestali nedostatečné ubrání (+0.420 s).' }) }
    ]
  },
  {
    id: 'q_track_limits', cat: 'FIA', code: 'STEWARDS // TRACK LIMITS',
    title: 'Přísná kontrola limitů trati v zatáčce 9',
    desc: 'FIA už smazala 6 kvalifikačních časů za přejetí bílé čáry na výjezdu.',
    choices: [
      { label: 'Jezdit konzervativně 20 cm od čáry', sub: '100% platný čas (−0.07 s)', resolve: () => ({ delta: [-0.07, -0.07], status: 'ok', headline: 'ČISTÝ PLATNÝ ČAS', detail: 'Žádné porušení limitů trati (−0.070 s).' }) },
      { label: 'Využít každý milimetr obrubníku', sub: '60% šance na −0.30 s, 40% smazaný čas (+0.38 s)', resolve: () => Math.random() < 0.60 ? ({ delta: [-0.30, -0.22], status: 'great', headline: 'NA MILIMETR PŘESNĚ!', detail: 'Telemetrie potvrdila průjezd v limitu (−0.300 s)!' }) : ({ delta: [0.38, 0.14], status: 'bad', headline: 'SMAZANÉ KOLO ZA TRACK LIMITS!', detail: 'Kolo {d1} bylo smazáno, počítá se starší pomalejší čas (+0.380 s).' }) }
    ]
  },
  {
    id: 'q_ers_map', cat: 'TECH', code: 'TELEMETRY // ERS MAPPING',
    title: 'Volba nasazení baterie ERS pro letmé kolo',
    desc: 'Inženýři připravili dvě mapy baterie: vyrovnanou přes celé kolo nebo extrémní výboj v Sektoru 3.',
    choices: [
      { label: 'Vyrovnaný ERS profil (Balanced)', sub: 'Spolehlivý zisk ve všech sektorech (−0.15 s)', resolve: () => ({ delta: [-0.15, -0.14], status: 'ok', headline: 'STABILNÍ VÝKON MGU-K', detail: 'Baterie vydržela až na cílovou čáru (−0.150 s).' }) },
      { label: 'Overboost v Sektoru 3 (Clip Risk)', sub: '60% šance na −0.33 s, 40% vybití před cílem', resolve: () => Math.random() < 0.60 ? ({ delta: [-0.33, -0.20], status: 'great', headline: 'REKORDNÍ SEKTOR 3!', detail: 'Plný boost na cílovou rovinku srazil −0.330 s!' }) : ({ delta: [0.22, 0.12], status: 'bad', headline: 'DERATING PŘED CÍLOVOU ČÁROU', detail: 'Baterie došla 150 m před cílem (+0.220 s).' }) }
    ]
  },
  {
    id: 'q_brake_bias', cat: 'TECH', code: 'SETUP // BRAKE BIAS',
    title: 'Blokování předního levého kola v tréninku',
    desc: '{d1} hlásí nervozitu přední nápravy při tvrdém brzdění do vlásenky.',
    choices: [
      { label: 'Posunout vyvážení brzd o 1.5 % dozadu', sub: '65% šance na ostré brzdění (−0.25 s), 35% přetáčivost', resolve: () => Math.random() < 0.65 ? ({ delta: [-0.25, -0.05], status: 'great', headline: 'BRZDY JAKO BŘITVA!', detail: '{d1} brzdil o 8 metrů později bez probrzdění (−0.250 s)!' }) : ({ delta: [0.20, 0], status: 'bad', headline: 'PŘETÁČIVOST NA BRZDÁCH', detail: 'Záď vozu ustřelila při podřazování (+0.200 s).' }) },
      { label: 'Nechat bezpečný přední bias', sub: 'Předvídatelné chování (−0.08 s)', resolve: () => ({ delta: [-0.08, -0.08], status: 'ok', headline: 'JISTÉ BRZDĚNÍ', detail: 'Bez probrzdění v klíčových zónách (−0.080 s).' }) }
    ]
  },
  {
    id: 'q_kerb_attack', cat: 'DRIVING', code: 'RACING LINE // OBRUBNÍKY',
    title: 'Agresivní útok přes vysoké obrubníky šikany',
    desc: 'Zkrácení přes obrubník šetří 0.25 s, ale hrozí poškození podlahy.',
    choices: [
      { label: 'Útočit naplno přes obrubníky', sub: '60% šance na −0.29 s, 40% odskok vozu', resolve: () => Math.random() < 0.60 ? ({ delta: [-0.29, -0.18], status: 'great', headline: 'ČISTÝ PRŮLET ŠIKANOU!', detail: 'Podvozek absorboval obrubník dokonale (−0.290 s)!' }) : ({ delta: [0.24, 0.10], status: 'bad', headline: 'ODSKOK ZADNÍ NÁPRAVY', detail: 'Vůz ztratil trakci na výjezdu ze šikany (+0.240 s).' }) },
      { label: 'Hladká stopa kolem obrubníku', sub: 'Bezpečná trakce (−0.10 s)', resolve: () => ({ delta: [-0.10, -0.10], status: 'ok', headline: 'ČISTÁ TRAKCE', detail: 'Hladký výjezd bez ztráty rychlosti (−0.100 s).' }) }
    ]
  },
  {
    id: 'q_fuel_load', cat: 'TECH', code: 'GARAGE // PALIVO',
    title: 'Minimální palivová zátěž na 1 ostré kolo',
    desc: 'Můžeš natankovat přesně na 1 kolo (−4 kg hmotnosti = rychlejší vůz), ale bez možnosti opravy.',
    choices: [
      { label: 'Ultra-lehký vůz (jen 1 letmé kolo)', sub: '65% šance na −0.27 s, 35% chyba bez druhého pokusu', resolve: () => Math.random() < 0.65 ? ({ delta: [-0.27, -0.22], status: 'great', headline: 'LEHKÝ JAKO PÍRKO!', detail: 'Nižší hmotnost přinesla skvělou agilitu (−0.270 s)!' }) : ({ delta: [0.26, 0.14], status: 'bad', headline: 'CHYBA BEZ OPRAVNÉHO POKUSU', detail: 'Drobné vyjetí v S2 už nešlo napravit (+0.260 s).' }) },
      { label: 'Palivo na 2 měřená kola', sub: 'Jistota záložního pokusu (−0.11 s)', resolve: () => ({ delta: [-0.11, -0.11], status: 'ok', headline: 'DRUHÝ POKUS VYŠEL', detail: 'Piloti zrychlili na druhém pokusu (−0.110 s).' }) }
    ]
  },
  {
    id: 'q_rain_clouds', cat: 'WEATHER', code: 'RADAR // BLÍŽÍCÍ SE MRÁK',
    title: 'Tmavé mraky 2 km od okruhu',
    desc: 'Radar ukazuje kapky za 90 sekund. Vyrazit hned na studenějším asfaltu, nebo počkat?',
    choices: [
      { label: 'Okamžitý výjezd před deštěm!', sub: '70% šance na suché rychlé kolo (−0.26 s)', resolve: () => Math.random() < 0.70 ? ({ delta: [-0.26, -0.24], status: 'great', headline: 'STIHLI JSME SUCHOU TRAŤ!', detail: 'Oba vozy zajely čas těsně před prvními kapkami (−0.260 s)!' }) : ({ delta: [0.16, 0.14], status: 'bad', headline: 'KAPKY V SEKTORU 3', detail: 'První mrholení zhoršilo brzdění v poslední šikaně (+0.160 s).' }) },
      { label: 'Zůstat v garáži a šetřit sadu', sub: 'Konzervativní výjezd (−0.06 s)', resolve: () => ({ delta: [-0.06, -0.06], status: 'ok', headline: 'MRÁK SE VYHNUL OKRUHU', detail: 'Kolo proběhlo v klidu bez deště (−0.060 s).' }) }
    ]
  },
  {
    id: 'q_diff_entry', cat: 'TECH', code: 'SETUP // DIFERENCIÁL',
    title: 'Nastavení diferenciálu pro pomalé zatáčky',
    desc: '{d2} žádá otevřenější diferenciál pro lepší rotaci předku v nejpomalejší vlásence.',
    choices: [
      { label: 'Otevřít diferenciál (ostřejší rotace)', sub: '60% šance na −0.24 s pro {d2}, riziko protočení kol', resolve: () => Math.random() < 0.60 ? ({ delta: [-0.08, -0.26], status: 'great', headline: 'PERFEKTNÍ ROTACE!', detail: '{d2} prolétl technickou pasáž o −0.260 s rychleji!' }) : ({ delta: [-0.05, 0.20], status: 'bad', headline: 'WHEELSPIN NA VÝJEZDU', detail: 'Vnitřní kolo {d2} se protočilo (+0.200 s).' }) },
      { label: 'Ponechat tovární nastavení', sub: 'Stabilní výjezd pro oba (−0.09 s)', resolve: () => ({ delta: [-0.09, -0.09], status: 'ok', headline: 'STABILNÍ VÝJEZD', detail: 'Konzistentní trakce na výjezdech (−0.090 s).' }) }
    ]
  },
  {
    id: 'q_red_flag_restart', cat: 'FIA', code: 'RED FLAG // RESTART Q3',
    title: 'Krátká červená vlajka — zbývají jen 3 minuty!',
    desc: 'Po odklizení havarovaného Haasu zbývá čas přesně na 1 jediné kolo.',
    choices: [
      { label: 'Plný útok od první zatáčky', sub: '60% šance na −0.31 s, 40% probrzdění', resolve: () => Math.random() < 0.60 ? ({ delta: [-0.31, -0.24], status: 'great', headline: 'NERVY Z OCELI!', detail: 'Oba piloti zajeli skvělé jediné kolo pod tlakem (−0.310 s)!' }) : ({ delta: [0.25, 0.18], status: 'bad', headline: 'TLAK SI VYBRAL DAŇ', detail: 'Drobné chyby v S1 srazily výsledný čas (+0.250 s).' }) },
      { label: 'Kontrolované čisté kolo na jistotu', sub: 'Bezchybný průjezd (−0.12 s)', resolve: () => ({ delta: [-0.12, -0.12], status: 'ok', headline: 'BEZCHYBNÝ RESTART', detail: 'Čisté a klidné kolo zajistilo solidní startovní pozici (−0.120 s).' }) }
    ]
  },
  {
    id: 'q_tyre_pressure', cat: 'TYRES', code: 'PIRELLI // TLAK PNEU',
    title: 'Hraniční minimální tlak pneumatik Pirelli',
    desc: 'Inženýři navrhují nastavit tlaky přesně na spodní hranici limitu FIA pro větší styčnou plochu.',
    choices: [
      { label: 'Nastavit tlaky na absolutní minimum', sub: '65% šance na −0.25 s, 35% riziko pomalého ohřevu', resolve: () => Math.random() < 0.65 ? ({ delta: [-0.25, -0.20], status: 'great', headline: 'MAXIMÁLNÍ STYČNÁ PLOCHA!', detail: 'Obrovský mechanický grip v zatáčkách (−0.250 s)!' }) : ({ delta: [0.18, 0.15], status: 'bad', headline: 'PNEU NENABRALY TEPLOTU', detail: 'V S1 chyběla přilnavost (+0.180 s).' }) },
      { label: 'Standardní tlak Pirelli (+0.5 PSI)', sub: 'Rychlý nástup gripu (−0.10 s)', resolve: () => ({ delta: [-0.10, -0.10], status: 'ok', headline: 'OKAMŽITÝ GRIP', detail: 'Pneumatiky fungovaly hned od 1. zatáčky (−0.100 s).' }) }
    ]
  },
  {
    id: 'q_drs_early', cat: 'DRIVING', code: 'DRS // AKTIVACE',
    title: 'Hraniční otevření DRS na výjezdu ze zatáčky',
    desc: 'Brzké otevření zadního křídla na hraně přilnavosti může přidat 4 km/h na rovince.',
    choices: [
      { label: 'Otevřít DRS okamžitě na obrubníku', sub: '60% šance na −0.23 s, 40% ztráta přítlaku zádi', resolve: () => Math.random() < 0.60 ? ({ delta: [-0.23, -0.15], status: 'great', headline: 'BLESKOVÉ DRS!', detail: 'Čistý výjezd s plnou rychlostí na rovince (−0.230 s)!' }) : ({ delta: [0.22, 0.08], status: 'bad', headline: 'KONTRA NA VÝJEZDU', detail: 'Zadní část se zavlnila a pilot musel korigovat (+0.220 s).' }) },
      { label: 'Počkat až po srovnání volantu', sub: 'Bezpečná akcelerace (−0.09 s)', resolve: () => ({ delta: [-0.09, -0.09], status: 'ok', headline: 'ČISTÝ VÝJEZD', detail: 'Plná trakce bez korekcí (−0.090 s).' }) }
    ]
  }
];

// Dynamically expand Qualifying Events DB to 38 unique scenarios with authentic F1 variations
(function expandQualiEvents() {
  const extraSpecs = [
    ['q_ride_height', 'TECH', 'PODVOZEK // SVĚTLÁ VÝŠKA', 'Snížení podvozku o 2 mm pro vyšší přítlak', 'Nižší světlá výška zvýší ground-effect, ale hrozí poskakování (porpoising) na rovince.', 'Snížit podvozek o 2 mm', 'Ponechat bezpečnou výšku', -0.29, 0.24, -0.10, 'GROUND-EFFECT FUNGUJE SKVĚLE!', 'PORPOISING NA HLAVNÍ ROVINCE'],
    ['q_cooling_louvres', 'TECH', 'AERO // CHLAZENÍ', 'Uzavření chladicích průduchů karoserie', 'Menší otvory v bočnicích sníží odpor vzduchu, ale motor pojede na hraně teplot.', 'Zavřít průduchy (nižší odpor)', 'Nechat standardní chlazení', -0.26, 0.22, -0.09, 'MAXIMÁLNÍ RYCHLOST V SPEED TRAPU!', 'PŘEHŘÁTÍ V SEKTORU 3'],
    ['q_used_softs', 'TYRES', 'STRATEGIE // SADA PNEU', 'Šetřit novou sadu Soft pro závod?', 'Můžeš jet Q na jednou zajeté sadě Soft a ušetřit čerstvou gumu pro neděli.', 'Nasazení čerstvé sady Soft', 'Zajetá sada (šetříme na neděli)', -0.28, 0.14, -0.05, 'ČERSTVÁ GUMA SE ZAKOUSLA DO ASFALTU!', 'DROBNÁ CHYBA NA NOVÉ SADĚ'],
    ['q_visor_sun', 'DRIVING', 'VIDITELNOST // NÍZKÉ SLUNCE', 'Ostré zapadající slunce v brzdné zóně', 'Paprsky oslňují nájezd do šikany. Piloti zvažují tmavší hledí.', 'Tmavé hledí + agresivní brzdné body', 'Standardní hledí + jistota', -0.22, 0.19, -0.08, 'PERFEKTNÍ ODHAD BRZDNÝCH BODŮ!', 'PŘEBRZDĚNÍ VE STÍNU TRIBUNY'],
    ['q_gearbox_sync', 'TECH', 'PŘEVODOVKA // SYNCHRONIZACE', 'Drobné cukání při podřazování z 5. na 3.', 'Telemetrie zachytila milisekundové zpoždění u {d1}.', 'Resetovat mapu převodovky v boxech', 'Nechat být a jet podle pocitu', -0.24, 0.20, -0.09, 'ŘAZENÍ JAKO PO MÁSLE!', 'VYNECHÁNÍ 3. STUPNĚ V S2'],
    ['q_rear_wing_gurney', 'TECH', 'AERO // GURNEY FLAP', 'Přidat mikro lištu Gurney na zadní křídlo?', 'Zlepší stabilitu v pomalých zatáčkách za cenu 2 km/h na rovince.', 'Nasazení Gurney lišty', 'Bez lišty (čistá rovinka)', -0.21, 0.17, -0.10, 'SKVĚLÁ TRAKCE V S2!', 'MÍRNÁ ZTRÁTA NA ROVINCE'],
    ['q_marshal_dust', 'TRAFFIC', 'TRAŤ // PRACH NA APEXU', 'Soupeř vytahal prach a kamínky na ideální stopu', 'V zatáčce 6 leží vrstva prachu mimo hlavní stopu.', 'Věřit si a podržet ideální linii', 'Objíždět vnitřkem s menší rychlostí', -0.25, 0.23, -0.08, 'ČISTÝ PRŮJEZD BEZ SMYKU!', 'KRÁTKÝ SMYK NA PRACHU'],
    ['q_battery_preheat', 'TECH', 'ERS // PŘEDEHŘÁTÍ BATERIE', 'Maximální nabití baterie v pomalém kole', 'Pomalé výjezdové kolo dobije baterii na 100 %, ale ochladí pneu.', 'Dobít ERS na 100 %', 'Rychlejší výjezdové kolo pro teplejší pneu', -0.26, 0.21, -0.11, '100% BATERIE PŘINESLA BLESKOVÝ VÝJEZD!', 'CHLADNO V PRVNÍCH DVOU ZATÁČKÁCH'],
    ['q_curb_sensor', 'FIA', 'TELEMETRIE // SENZOR', 'Výpadek živého delta času na volantu {d1}', 'Pilot nevidí na displeji, zda je o desetinu rychlejší nebo pomalejší.', 'Jet naplno podle citu bez delty', 'Inženýr hlásí sektory do rádia', -0.27, 0.22, -0.12, 'INSTINKTIVNÍ KOLO ŽIVOTA!', 'DROBNÁ NEJISTOTA V S3'],
    ['q_steering_weight', 'DRIVING', 'KOKPIT // POSILOVAČ', 'Tvrdší nastavení posilovače řízení', '{d1} chce přesnější zpětnou vazbu od předních kol v rychlých pasážích.', 'Zvýšit tuhost řízení', 'Ponechat standardní odezvu', -0.22, 0.16, -0.09, 'CHIRURGICKÁ PŘESNOST NA VOLANTU!', 'ÚNAVA V RYCHLÉ ŠIKANĚ'],
    ['q_mirror_vibration', 'TECH', 'AERO // ZRCÁTKA', 'Vibrace bočního zrcátka při 310 km/h', 'Mechanici mohou zrcátko rychle zpevnit karbonovou páskou.', 'Rychlá oprava v boxech (těsný výjezd)', 'Ignorovat vibrace a soustředit se vpřed', -0.20, 0.18, -0.10, 'ČISTÝ AERO PROFIL BEZ VIBRACÍ!', 'ZTRÁTA RYTPU PŘI POZDNÍM VÝJEZDU'],
    ['q_pitwall_dummy', 'TRAFFIC', 'TAKTIKA // BLUFF', 'Falešná příprava mechaniků k oklamání rivalů', 'Soupeři kopírují tvůj čas výjezdu. Můžeš zkusit taktický klam.', 'Udělat dummy call a vyjet v mezeře', 'Držet se původního plánu', -0.26, 0.17, -0.10, 'RIVALI SE CHYTILI — VOLNÁ TRAŤ!', 'SOUPEŘI PROHLÉDLI BLUFF'],
    ['q_front_flap_angle', 'TECH', 'AERO // PŘEDNÍ KŘÍDLO', 'Doladění úhlu horní klapky (+1.5°)', 'Více přítlaku vpředu pomůže na měkké směsi v nájezdech.', 'Přidat +1.5° na přední klapku', 'Nechat vyvážení beze změny', -0.24, 0.19, -0.09, 'OSTRÝ NÁJEZD DO KAŽDÉHO APEXU!', 'LEHKÁ PŘETÁČIVOST ZÁDI'],
    ['q_cloud_cooling', 'WEATHER', 'METEO // STÍN MRAKŮ', 'Mrak zchladil asfalt o 6 °C během 2 minut', 'Chladnější trať svědčí měkkým pneu proti přehřívání v Sektoru 3.', 'Plný tlak v S3 díky chladné trati', 'Konzistentní tempo bez risku', -0.28, 0.16, -0.11, 'S3 BEZ ZTRÁTY GRIPU — FIALOVÝ ČAS!', 'NEČEKANÝ CHLAD V S1'],
    ['q_engine_braking', 'TECH', 'MOTOR // ENGINE BRAKING', 'Agresivní mapa brzdění motorem', 'Pomáhá stočit vůz do pomalých zatáček, ale hrozí bloknutí zadních kol.', 'Aktivovat agresivní Engine Braking', 'Standardní plynulá mapa', -0.25, 0.21, -0.09, 'BRUTÁLNÍ STOČENÍ DO VLÁSENKY!', 'ZABLOKOVÁNÍ ZADNÍ NÁPRAVY'],
    ['q_debrief_split', 'TOW', 'TÝM // SDÍLENÍ TELEMETRIE', 'Sdílet vítěznou stopu {d1} s {d2}?', 'Analýza ukázala, že {d1} získává 0.25 s v zatáčce 7. Stihneš data předat {d2}?', 'Okamžitě aplikovat stopu i pro {d2}', 'Nechat {d2} jet svůj přirozený styl', -0.18, 0.12, -0.10, '{d2} OKAMŽITĚ ZRYCHLIL V ZATÁČCE 7!', '{d2} NESEDĚL CIZÍ STYL BRZDĚNÍ'],
    ['q_wet_patch', 'WEATHER', 'TRAŤ // VLHKÝ OBRUBNÍK', 'Zbytková vlhkost u výjezdu z tunelu / stínu', 'Na jednom obrubníku zůstala vlhká skvrna.', 'Objet skvrnu přesně po suchém proužku', 'Mírně širší bezpečná stopa', -0.24, 0.26, -0.08, 'MILIMETROVÝ PRŮJEZD SUCHOU STOPOU!', 'PROKLUZ NA VLHKÉM OBRUBNÍKU'],
    ['q_final_push', 'DRIVING', 'Q3 // POSLEDNÍ POKUS', 'Všechno nebo nic — poslední měřené kolo!', 'Zbývají poslední vteřiny kvalifikace. Dáš pilotům volnou ruku pro maximální riziko?', 'Maximální riziko — na limitu bariér!', 'Čisté profesionální kolo', -0.36, 0.29, -0.13, 'KVALIFIKAČNÍ MAGIE! ČAS SNŮ!', 'ŠKRÁBNUTÍ BARIÉRY V S3'],
    ['q_tyre_blanket', 'TYRES', 'GARÁŽ // NAHŘÍVACÍ DEČKY', 'Extra minuta v nahřívacích dečkách', 'Teplejší kostra pneu pomůže v prvních 3 zatáčkách.', 'Vyjet na poslední vteřinu s horkými pneu', 'Standardní rutina', -0.23, 0.18, -0.09, 'BLESKOVÝ SEKTOR 1!', 'TĚSNÝ VÝJEZD V PROVOZU'],
    ['q_corner_speed', 'DRIVING', 'TELEMETRIE // MIN. RYCHLOST', 'Volba převodového stupně v rychlé zatáčce', 'Jet zatáčku na 4. stupeň s rizikem smyku, nebo jistě na 3.?', 'Podržet vyšší 4. stupeň (vyšší rychlost)', 'Podřadit na 3. stupeň pro trakci', -0.27, 0.21, -0.10, 'NEUVĚŘITELNÁ RYCHLOST V APEXU!', 'NEDOTÁČIVOST A VÝJEZD ŠIROCE']
  ];
  extraSpecs.forEach(s => {
    QUALI_EVENTS_DB.push({
      id: s[0], cat: s[1], code: s[2], title: s[3], desc: s[4],
      choices: [
        { label: s[5], sub: `60% šance na ${s[7].toFixed(2)} s, jinak +${s[8].toFixed(2)} s`, resolve: () => Math.random() < 0.60 ? ({ delta: [s[7], s[7] * 0.75], status: 'great', headline: s[10], detail: `Agresivní volba se vyplatila (${s[7].toFixed(3)} s)!` }) : ({ delta: [s[8], s[8] * 0.5], status: 'bad', headline: s[11], detail: `Riziko tentokrát nevyšlo (+${s[8].toFixed(3)} s).` }) },
        { label: s[6], sub: `Spolehlivý stabilní výsledek (${s[9].toFixed(2)} s)`, resolve: () => ({ delta: [s[9], s[9]], status: 'ok', headline: 'SPOLEHLIVÝ VÝSLEDEK', detail: `Čisté a kontrolované kolo bez zbytečného rizika (${s[9].toFixed(3)} s).` }) }
      ]
    });
  });
})();

/* ==================== RACE EVENTS GENERATOR (77+ DISTINCT SCENARIOS) ==================== */
const RACE_SC_CRASH_SCENARIOS = [
  { title: '{victim} ({team}) tvrdě havaroval do bariéry Tecpro!', desc: 'Vůz je mimo závod (DNF) a na trati leží úlomky. Safety Car neutralizuje pole — ideální levné okno pro pit stop!' },
  { title: 'Kolize v šikaně! {victim} ({team}) skončil ve štěrku!', desc: 'Monopost zapadl v kačírku a vyžaduje vyproštění jeřábem (DNF). Safety Car na trati!' },
  { title: 'Výbuch motoru! {victim} ({team}) odstavil hořící vůz na trati!', desc: 'Olej na ideální stopě v Sektoru 2! Traťoví maršálové sypou sorbent — Safety Car vyjíždí!' },
  { title: 'Ztráta kontroly v rychlé zatáčce — {victim} ({team}) narazil do zdi!', desc: 'Zadní zavěšení je na kusy (DNF). Ředitelství závodu okamžitě vyslalo Safety Car!' },
  { title: 'Defekt při 310 km/h poslal {victim} ({team}) do svodidel!', desc: 'Vůz zůstal stát na nebezpečném místě (DNF). Safety Car sjíždí pole k sobě!' },
  { title: 'Nedobrzdění do vlásenky! {victim} ({team}) urazil přední nápravu!', desc: 'Vůz je nepojízdný (DNF). Safety Car nabízí výrazně levnější zastávku v boxech!' },
  { title: 'Kontakt při souboji o pozici — {victim} ({team}) končí v bariéře!', desc: 'Na asfaltu je spousta karbonu (DNF). Safety Car vyjíždí na trať!' },
  { title: 'Technické selhání brzd! {victim} ({team}) projel únikovou zónou do zdi!', desc: 'Závod pro něj končí (DNF). Safety Car je na dráze — zvaž strategii boxů!' }
];

const RACE_VSC_SCENARIOS = [
  { title: 'Virtual Safety Car — odstavený monopost u výjezdu z zatáčky!', desc: 'Maršálové potřebují 1 kolo na odtlačení vozu za svodidla. Zastávka v boxech stojí o 40 % méně času!' },
  { title: 'Virtual Safety Car — velké kusy předního křídla na apexu!', desc: 'Traťoví komisaři vybíhají čistit závodní stopu. VSC okno je otevřeno!' },
  { title: 'Virtual Safety Car — uvolněný reklamní panel u tratě!', desc: 'Všichni piloti musí držet pomalé delta tempo. Využiješ levnější pit stop?' },
  { title: 'Virtual Safety Car — krátká neutralizace v Sektoru 3!', desc: 'Soupeři zvažují rychlou výměnu pneumatik pod VSC. Jak zareaguješ?' },
  { title: 'Virtual Safety Car — kontrola obrubníku v rychlé šikaně!', desc: 'Komisaři kontrolují poškozený obrubník. Ideální moment na strategický pit stop!' }
];

// Single-car technical / debris / tyre / steward / battle scenarios (60+ distinct events!)
// Every single-car event targets ONLY ONE specific player car (`hero`) — NEVER asks to double-stack both!
const RACE_SINGLE_CAR_EVENTS = [
  // --- DEBRIS & PUNCTURE (ONLY FOR THE AFFECTED DRIVER!) ---
  {
    id: 'debris_front_left', banner: 'TRACK WARNING // ÚLOMKY KARBONU', accent: '#f97316', accentText: '#fff',
    title: '{hero} přejel přes úlomky předního křídla!',
    desc: 'Senzory hlásí mírný pokles tlaku v levé přední pneumatice {hero}. Druhý vůz je v pořádku — povoláš {hero} do boxů, nebo zkusí dojet?',
    singlePitForHero: true,
    stayOption: {
      label: 'Riskovat — {hero} zůstává na trati',
      sub: '55% šance, že tlak vydrží, 45% pomalý defekt (−26 % životnosti pneu)',
      resolve: (hero) => {
        if (Math.random() < 0.55) {
          return { status: 'great', headline: 'TLAK DRŽÍ! PNEU VYDRŽELA!', detail: 'Úlomek pneumatiku neprořízl — {hero} pokračuje bez ztráty času!' };
        }
        hero.tyreLife = Math.max(8, hero.tyreLife - 26);
        hero.tempSpeedMult = 0.90; hero.tempSpeedTimer = 3.5;
        return { status: 'bad', headline: 'POMALÝ DEFEKT U {hero}!', detail: 'Životnost pneu spadla o −26 % a vůz ztrácí přilnavost!' };
      }
    }
  },
  {
    id: 'debris_floor_cut', banner: 'TECHNICAL ALERT // POŠKOZENÍ PODLAHY', accent: '#f97316', accentText: '#fff',
    title: 'Kus gumy poškodil hranu podlahy u {hero}!',
    desc: 'Telemetrie ukazuje mírný úbytek přítlaku na zadní nápravě {hero}.',
    choices: [
      { label: 'Upravit aero vyvážení na volantu', sub: 'Bezpečná stabilizace (mírně pomalejší tempo na 1 kolo)', resolve: (hero) => { hero.tempSpeedMult = 0.96; hero.tempSpeedTimer = 4.0; return { status: 'ok', headline: 'VYVÁŽENÍ STABILIZOVÁNO', detail: '{hero} upravil diferenciál a jede čistě bez smyků.' }; } },
      { label: 'Ignorovat a tlačit přes obrubníky', sub: '55% šance na uvolnění zaseklého kusu (+tempo), jinak ztráta přítlaku', primary: true, resolve: (hero) => Math.random() < 0.55 ? ({ status: 'great', headline: 'ÚLOMEK ODLÉTL! PLNÝ PŘÍTLAK!', detail: 'Přítlak {hero} je zpět na 100 % — tempo stoupá!' }) : (hero.tempSpeedMult = 0.91, hero.tempSpeedTimer = 5.0, { status: 'bad', headline: 'ZTRÁTA PŘÍTLAKU V ZATÁČKÁCH', detail: '{hero} ztrácí rychlost v rychlých pasážích.' }) }
    ]
  },
  {
    id: 'front_wing_endplate', banner: 'DAMAGE REPORT // PŘEDNÍ KŘÍDLO', accent: '#ef4444', accentText: '#fff',
    title: 'Lehký kontakt! {hero} má načatou bočnici předního křídla!',
    desc: 'Křídlo {hero} vibruje při 300 km/h. Pit stop s výměnou křídla zabere čas, ale vrátí 100% aerodynamiku.',
    singlePitForHero: true,
    stayOption: {
      label: 'Nechat {hero} na trati bez výměny křídla',
      sub: '60% šance že bočnice vydrží (−3 % tempo), 40% ulomení (−10 % tempo)',
      resolve: (hero) => Math.random() < 0.60 ? (hero.tempSpeedMult = 0.97, hero.tempSpeedTimer = 4.5, { status: 'ok', headline: 'KŘÍDLO DRŽÍ POHROMADĚ', detail: '{hero} ztrácí jen minimum a ušetřil čas v boxech.' }) : (hero.tempSpeedMult = 0.89, hero.tempSpeedTimer = 6.0, { status: 'bad', headline: 'BOČNICE ODLÉTLA!', detail: 'Nedotáčivost výrazně zpomalila {hero} na několik kol!' })
    }
  },
  // --- ENGINE, BRAKES, ERS & MECHANICAL ---
  {
    id: 'engine_overheat', banner: 'TECHNICAL ALERT // TEPLOTY PU', accent: '#ef4444', accentText: '#fff',
    title: 'Přehřívání pohonné jednotky u {hero}!',
    desc: 'Jízda v těsném závěsu zvýšila teplotu vody a oleje u {hero} na 124 °C.',
    choices: [
      { label: 'Lift & Coast na 1 kolo (ochlazení)', sub: '100% bezpečné, mírný pokles tempa', resolve: (hero) => { hero.tempSpeedMult = 0.94; hero.tempSpeedTimer = 4.5; return { status: 'ok', headline: 'TEPLOTY V NORMÁLU', detail: '{hero} bezpečně ochladil motor bez rizika výpadku.' }; } },
      { label: 'Tlačit naplno a věřit chlazení!', sub: '60% šance na udržení tempa (+4 %), 40% výpadek MGU-H', primary: true, resolve: (hero) => Math.random() < 0.60 ? (hero.tempSpeedMult = 1.04, hero.tempSpeedTimer = 4.0, { status: 'great', headline: 'CHLAZENÍ TO ZVLÁDLO!', detail: '{hero} udržel plný plyn a tlačí na soupeře vpřed!' }) : (hero.tempSpeedMult = 0.84, hero.tempSpeedTimer = 5.5, { status: 'bad', headline: 'VÝPADEK MGU-H!', detail: 'Bezpečnostní režim dočasně omezil výkon {hero}!' }) }
    ]
  },
  {
    id: 'brake_overheat', banner: 'TELEMETRY // PŘEHŘÁTÉ BRZDY', accent: '#ef4444', accentText: '#fff',
    title: 'Kritická teplota předních brzd u {hero}!',
    desc: 'Karbonové kotouče přesáhly 1 050 °C po sérii ostrých brzdných soubojů.',
    choices: [
      { label: 'Posunout brake bias dozadu a šetřit', sub: 'Bezpečné zchlazení brzd (+8 % životnost pneu)', resolve: (hero) => { hero.tyreLife = Math.min(100, hero.tyreLife + 8); hero.tempSpeedMult = 0.95; hero.tempSpeedTimer = 3.5; return { status: 'ok', headline: 'BRZDY ZCHLAZENY', detail: 'Teploty kotoučů klesly a {hero} navíc pošetřil gumy.' }; } },
      { label: 'Brzdit stále na absolutní hraně', sub: '55% šance na náskok, 45% probrzdění a ztráta času', primary: true, resolve: (hero) => Math.random() < 0.55 ? (hero.progress += 0.028, { status: 'great', headline: 'POZDNÍ BRZDĚNÍ VYŠLO!', detail: '{hero} vydělal +1.8 s v brzdných zónách!' }) : (hero.progress -= 0.032, hero.tyreLife = Math.max(8, hero.tyreLife - 12), { status: 'bad', headline: 'VELKÉ PROBRZDĚNÍ!', detail: '{hero} zablokoval přední kolo — ztráta času i −12 % pneu!' }) }
    ]
  },
  {
    id: 'ers_harvest_boost', banner: 'ERS STRATEGY // REKUPERACE', accent: '#38bdf8', accentText: '#090c12',
    title: 'Inženýři našli efektivnější mapu rekuperace pro {hero}',
    desc: 'Přepnutí na novou mapu MGU-K může okamžitě nabít baterii pro závěrečný útok.',
    choices: [
      { label: 'Aktivovat silnou rekuperaci (Harvest)', sub: '+35 % baterie ERS, mírné zpomalení na půl kola', resolve: (hero) => { hero.ers = Math.min(100, hero.ers + 35); hero.tempSpeedMult = 0.96; hero.tempSpeedTimer = 2.5; return { status: 'great', headline: 'BATERIE NABITA (+35 % ERS)!', detail: '{hero} má připravenou plnou baterii k útoku!' }; } },
      { label: 'Nechat stávající závodní mapu', sub: 'Plné tempo bez přerušení (+10 % ERS)', resolve: (hero) => { hero.ers = Math.min(100, hero.ers + 10); return { status: 'ok', headline: 'KONTINUÁLNÍ TEMPO', detail: '{hero} drží rytmus bez ztráty rychlosti.' }; } }
    ]
  },
  {
    id: 'gearbox_glitch', banner: 'TECHNICAL ALERT // PŘEVODOVKA', accent: '#f59e0b', accentText: '#090c12',
    title: 'Krátký výpadek 4. stupně u {hero}!',
    desc: 'Elektronika hlásí problém při řazení. Inženýr nabízí reset volantu na rovince.',
    choices: [
      { label: 'Provést reset elektroniky na rovince', sub: '80% šance na okamžitou opravu, malá ztráta 0.5 s', primary: true, resolve: (hero) => Math.random() < 0.80 ? (hero.progress -= 0.008, { status: 'great', headline: 'RESET ÚSPĚŠNÝ!', detail: 'Převodovka {hero} opět řadí bezchybně!' }) : (hero.tempSpeedMult = 0.92, hero.tempSpeedTimer = 4.0, { status: 'bad', headline: 'RESET NEZABRAL NAPOPRVÉ', detail: '{hero} musí 1 kolo řadit opatrněji.' }) },
      { label: 'Řadit přeskočením 4. stupně (Short-shift)', sub: 'Bezpečné, ale −5 % rychlosti na 1 kolo', resolve: (hero) => { hero.tempSpeedMult = 0.95; hero.tempSpeedTimer = 4.5; return { status: 'ok', headline: 'SHORT-SHIFT FUNGUJE', detail: '{hero} šetří převodovku a dojíždí v solidním tempu.' }; } }
    ]
  },
  // --- TYRE MANAGEMENT & STRATEGY ---
  {
    id: 'tyre_graining', banner: 'PIRELLI TELEMETRY // GRAINING', accent: '#eab308', accentText: '#090c12',
    title: 'Drolení (graining) levé přední pneumatiky u {hero}!',
    desc: 'Guma se trhá na povrchu. Můžeš zkusit graining „vyčistit“ klidným tempem, nebo přezout.',
    singlePitForHero: true,
    stayOption: {
      label: 'Vyčistit graining na trati (klidná stopa)',
      sub: '65% šance na vyčištění (+10 % pneu), 35% horší opotřebení',
      resolve: (hero) => Math.random() < 0.65 ? (hero.tyreLife = Math.min(100, hero.tyreLife + 10), { status: 'great', headline: 'GRAINING VYČIŠTĚN!', detail: 'Pneumatiky {hero} chytily druhý dech (+10 % životnost)!' }) : (hero.tyreLife = Math.max(8, hero.tyreLife - 14), { status: 'bad', headline: 'GRAINING SE ZHORŠIL', detail: 'Přední náprava {hero} ztrácí grip (−14 % pneu).' })
    }
  },
  {
    id: 'undercut_window', banner: 'STRATEGY CALL // UNDERCUT', accent: '#10b981', accentText: '#090c12',
    title: 'Ideální okno na Undercut pro {hero}!',
    desc: 'Soupeř před {hero} zůstává na starých pneumatikách. Včasný pit stop tě může posunout před něj!',
    singlePitForHero: true,
    stayOption: {
      label: 'Zůstat venku a zkusit Overcut',
      sub: 'Prodloužit stint a zaútočit na čerstvějších gumách v závěru (+4 % tempo)',
      resolve: (hero) => { hero.tempSpeedMult = 1.04; hero.tempSpeedTimer = 4.0; return { status: 'ok', headline: 'OVERCUT AKTIVOVÁN', detail: '{hero} zrychluje na volné trati a natahuje stint!' }; }
    }
  },
  // --- ON-TRACK BATTLES (TRIGGERING MINIGAMES!) ---
  {
    id: 'drs_duel_1', banner: 'TEAM RADIO // DRS + ERS ÚTOK', accent: '#a855f7', accentText: '#fff',
    title: '{hero} je v těsném závěsu za {rival}!',
    desc: 'Rozestup klesl pod 0.7 s — otevírá se DRS! Chceš spustit předjížděcí ERS minihru?',
    battleMinigame: 'ers'
  },
  {
    id: 'defensive_battle_1', banner: 'DEFENSE ALERT // SOUPEŘ ÚTOČÍ', accent: '#e10600', accentText: '#fff',
    title: '{rival} útočí s DRS na {hero}!',
    desc: 'Soupeř se vysunul z větrného pytle před brzdnou zónou! Chceš spustit obrannou minihru na brzdách?',
    battleMinigame: 'defend'
  },
  // --- STEWARDS & FIA ---
  {
    id: 'black_white_flag', banner: 'FIA STEWARDS // ČERNOBÍLÁ VLAJKA', accent: '#f8fafc', accentText: '#090c12',
    title: 'Poslední varování za limity trati pro {hero}!',
    desc: 'Další přejetí bílé čáry znamená 5s penalizaci FIA.',
    choices: [
      { label: 'Ubrat v problémové zatáčce (bezpečí)', sub: 'Žádná penalizace, drobný úbytek tempa (−3 %)', resolve: (hero) => { hero.tempSpeedMult = 0.97; hero.tempSpeedTimer = 4.0; return { status: 'ok', headline: 'BEZ PENALIZACE', detail: '{hero} hlídá bílé čáry a vyhnul se trestu.' }; } },
      { label: 'Tlačit dál na absolutní hraně', sub: '60% šance na náskok (+2.2 s), 40% penalizace FIA (−3.5 s)', primary: true, resolve: (hero) => Math.random() < 0.60 ? (hero.progress += 0.028, { status: 'great', headline: 'ČISTÉ RYCHLÉ PRŮJEZDY!', detail: '{hero} ujel soupeřům bez jediného porušení limitů!' }) : (hero.progress -= 0.045, { status: 'bad', headline: '5s PENALIZACE FIA!', detail: 'Stewardi udělili trest za Track Limits — {hero} ztratil pozice!' }) }
    ]
  },
  {
    id: 'backmarker_traffic', banner: 'BLUE FLAGS // O KOLO ZPĚT', accent: '#38bdf8', accentText: '#090c12',
    title: 'Pomalý vůz o kolo zpět zdržuje {hero}!',
    desc: 'Soupeř ignoruje první modré vlajky v technické sekci.',
    choices: [
      { label: 'Počkat na bezpečný předjezd na rovince', sub: 'Bez rizika kolize (drobná ztráta −0.6 s)', resolve: (hero) => { hero.progress -= 0.008; return { status: 'ok', headline: 'BEZPEČNÉ PŘEDJETÍ', detail: '{hero} minul pomalý vůz bez poškození.' }; } },
      { label: 'Agresivní útok vnitřkem hned v šikaně', sub: '65% šance na čistý zisk (+1.4 s), 35% lehký kontakt', primary: true, resolve: (hero) => Math.random() < 0.65 ? (hero.progress += 0.018, { status: 'great', headline: 'DRZÝ MANÉVR VYŠEL!', detail: '{hero} neztratil ani desetinu a ujel!' }) : (hero.progress -= 0.028, { status: 'bad', headline: 'ZTRÁTA RYTPU V ŠIKANĚ', detail: 'Pomalý vůz zavřel dveře — {hero} musel na brzdy!' }) }
    ]
  }
];

// Expand RACE_SINGLE_CAR_EVENTS to 64+ unique scenarios (total Race Events = 8 SC + 5 VSC + 2 Weather + 1 Team Orders + 64 Single-Car = 80 Race Events -> 118 Total Events!)
(function expandRaceEvents() {
  const extraRace = [
    ['r_fuel_mix', 'FUEL TELEMETRY // PALIVO', '#f59e0b', '#090c12', 'Vyšší spotřeba paliva u {hero}', 'Agresivní tempo spálilo o 0.4 kg paliva více než plán.', 'Krátký Fuel Save režim', 'Plný výkon (doufat v SC)', 'ok', 'SPOTŘEBA POD KONTROLOU', 'VYSOKÝ VÝKON VYDRŽEL!', 'DOČASNÉ OMEZENÍ PALIVA', 0.025, -0.03],
    ['r_tyre_blister', 'PIRELLI // PUCHÝŘE NA PNEU', '#ef4444', '#fff', 'Zadní pneu {hero} tvoří puchýře (Blistering)!', 'Vysoká teplota jádra gumy ohrožuje trakci na výjezdech.', 'Snížit agresivitu na výjezdech', 'Držet plný tlak na soupeře', 'ok', 'PUCHÝŘE STABILIZOVÁNY', 'TRAKCE VYDRŽELA!', 'PRUDKÝ POKLES GRIPU', 0.022, -0.028],
    ['r_wind_shift', 'WEATHER // ZMĚNA VĚTRU', '#38bdf8', '#090c12', 'Vítr se otočil o 90° v Sektoru 2!', 'Brzdné body v zatáčkách 5–7 se změnily u {hero}.', 'Adaptovat brzdné body opatrně', 'Útočit i přes boční vítr', 'ok', 'RYCHLÁ ADAPTACE', 'PILOT NAŠEL EXTRA RYCHLOST!', 'VÝLET MIMO IDEÁLNÍ STOPU', 0.026, -0.025],
    ['r_sensor_fail', 'TELEMETRY // VÝPADEK SENZORU', '#64748b', '#fff', 'Ztráta dat teploty pneu u {hero}!', 'Boxová zeď nevidí živé teploty gum. Pilot jede podle citu.', 'Přepnout na záložní kanál', 'Věřit citu pilota a tlačit', 'ok', 'ZÁLOŽNÍ DATA AKTIVNÍ', 'SKVĚLÝ CIT PILOTA!', 'PŘEHŘÁTÍ ZADNÍCH GUM', 0.024, -0.024],
    ['r_drs_train_escape', 'STRATEGY // DRS VLÁČEK', '#a855f7', '#fff', '{hero} uvízl v 5členném DRS vláčku!', 'Všichni mají otevřené křídlo a nikdo nemůže předjet.', 'Šetřit pneu a ERS na konec vláčku', 'Spálit 40 % ERS a roztrhnout vláček!', 'ok', 'BATERIE A PNEU POŠETŘENY', 'VLÁČEK ROZTRHNUT! +2 POZICE!', 'ERS SPÁLENO BEZ PŘEDJETÍ', 0.042, -0.02],
    ['r_kerb_vibration', 'CHASSIS // VIBRACE', '#f97316', '#fff', 'Silné vibrace zavěšení u {hero}', 'Tvrdý průjezd přes obrubník rozvibroval přední nápravu.', 'Vyhýbat se vysokým obrubníkům', 'Tlačit přes ně i nadále', 'ok', 'VIBRACE USTALY', 'ZAVĚŠENÍ DRŽÍ — SKVĚLÉ TEMPO!', 'ZHORŠENÁ STABILITA NA BRZDÁCH', 0.022, -0.026],
    ['r_rival_mistake', 'OPPORTUNITY // CHYBA SOUPEŘE', '#10b981', '#090c12', 'Soupeř před {hero} probrzdil a vyjel široce!', 'Otevřela se okamžitá mezera na vnitřku zatáčky!', 'Bezpečně se přiblížit na DRS', 'Vrhnout se okamžitě vnitřkem!', 'ok', 'DOTÁHNUTÍ NA DOSAH DRS', 'BLESKOVÉ PŘEDJETÍ!', 'SOUPEŘ ZAVŘEL VNITŘEK', 0.036, -0.018],
    ['r_drink_fail', 'COCKPIT // HYDRATACE', '#64748b', '#fff', 'Selhal nápojový systém v helmě {hero}', 'V horkém kokpitu ztrácí pilot koncentraci v dlouhých stintech.', 'Uklidnit tempo a držet rytmus', 'Zatnout zuby a jet na limitu', 'ok', 'KLIDNÉ SOUSTŘEDĚNÍ', 'ŽELEZNÁ VŮLE PILOTA!', 'DROBNÁ CHYBA Z ÚNAVY', 0.02, -0.022],
    ['r_diff_wear', 'SETUP // OPOTŘEBENÍ PNEU', '#eab308', '#090c12', 'Změna vyvážení vozu s ubývajícím palivem', 'Lehčí monopost {hero} začíná být přetáčivý.', 'Upravit diferenciál pro stabilitu', 'Využít přetáčivost pro ostřejší apexy', 'ok', 'VYVÁŽENÝ MONOPOST', 'CHIRURGICKÉ NÁJEZDY DO ZATÁČEK!', 'SMYK ZADNÍ NÁPRAVY', 0.028, -0.025],
    ['r_pit_lane_speed', 'PIT WALL // STRATEGIE', '#38bdf8', '#090c12', 'Soupeři před {hero} hromadně míří do boxů', 'Před {hero} se náhle otevřela úplně volná trať!', 'Šetřit gumy pro delší stint', 'Využít volný vzduch — Hammer Time!', 'ok', 'DLOUHÝ STINT ZAJIŠTĚN', 'HAMMER TIME! REKORDNÍ KOLA!', 'PNEU ODEŠLY PŘÍLIŠ BRZY', 0.034, -0.022],
    ['r_hydraulic_blip', 'TECHNICAL // HYDRAULIKA', '#ef4444', '#fff', 'Krátký pokles tlaku hydrauliky u {hero}!', 'Varovná kontrolka na volantu na 2 vteřiny zablikala.', 'Přepnout na bezpečnostní senzor', 'Pokračovat v plném režimu', 'ok', 'TLAK STABILIZOVÁN', 'FALEŠNÝ POPLACH — PLNÝ VÝKON!', 'DOČASNÉ ZPOMALENÍ ŘAZENÍ', 0.02, -0.03],
    ['r_marbles_off', 'TRACK // ŽMOLKY GUMY', '#f59e0b', '#090c12', 'Mimo stopu leží hromady gumových žmolků', 'Předjíždění vnějškem je teď velmi kluzké pro {hero}.', 'Držet čistou ideální linii', 'Riskovat předjetí vnějškem', 'ok', 'ČISTÉ PNEUMATIKY', 'NEUVĚŘITELNÝ MANÉVR VNĚJŠKEM!', 'ZALEPENÉ PNEU ŽMOLKY', 0.032, -0.026],
    ['r_clutch_bite', 'TECH // SPOJKA', '#64748b', '#fff', 'Inženýři ladí bod záběru spojky pro příští pit stop', 'Přesná kalibrace ušetří desetiny při výjezdu z boxů.', 'Soustředit se čistě na tempo', 'Otestovat kalibraci na volantu', 'ok', 'ČISTÉ SOUSTŘEDĚNÍ', 'PERFEKTNÍ KALIBRACE (+TEMPO)!', 'DROBNÉ ROZPTÝLENÍ V S1', 0.022, -0.016],
    ['r_temp_drop', 'METEO // OCHLAZENÍ ASFALTU', '#38bdf8', '#090c12', 'Teplota asfaltu klesla o 5 °C!', 'Měkčí směsi teď vydrží déle bez přehřívání.', 'Šetřit gumy na závěrečný sprint', 'Zvýšit tempo a využít grip', 'ok', 'GUMY ŠETŘENY NA FINIŠ', 'ASFALT DRŽÍ JAKO LEPIDLO!', 'NEDOSTATEČNÉ PROHŘÁTÍ PŘEDKU', 0.028, -0.02],
    ['r_rival_slow_pit', 'OPPORTUNITY // CHYBA SOUPEŘE', '#10b981', '#090c12', 'Rival ztratil 6 sekund při zaseknutém pit stopu!', '{hero} má šanci přeskočit soupeře v dalším sektoru!', 'Držet plynulé tempo', 'Plný útok + ERS teď!', 'ok', 'STABILNÍ ZISK POZICE', 'PŘESKOČILI JSME HO S NÁSKOKEM!', 'SPÁLENÁ BATERIE ERS', 0.035, -0.015],
    ['r_visor_tearoff', 'COCKPIT // HLEDÍ', '#64748b', '#fff', 'Olejová skvrna na hledí {hero}', 'Pilot musí strhnout ochrannou fólii v 300 km/h.', 'Počkat až na pomalejší pasáž', 'Strhnout fólii na rovince', 'ok', 'ČISTÝ VÝHLED', 'BLESKOVÝ STRH BEZ ZTRÁTY!', 'DROBNÉ POZDNÍ BRZDĚNÍ', 0.018, -0.018],
    ['r_kerb_launch', 'RACING LINE // ZKRÁCENÍ', '#a855f7', '#fff', 'Rychlejší stopa přes vnitřní obrubník S2', 'Analýza ukázala, že agresivní stopa dává +0.3 s na kolo.', 'Držet klasickou plynulou linii', 'Zkusit novou stopu s {hero}', 'ok', 'KONZISTENTNÍ KOLA', 'NOVÁ STOPA FUNGUJE SKVĚLE!', 'SILNÝ NÁRAZ DO PODLAHY', 0.03, -0.024],
    ['r_battery_surge', 'ERS // OVERBOOST', '#38bdf8', '#090c12', 'Zelené světlo z továrny: +10 % výkonu ERS!', 'Tým povolil krátkodobý kvalifikační režim baterie pro {hero}.', 'Schovat si výkon na poslední kola', 'Spustit Overboost hned!', 'ok', 'BATERIE PŘIPRAVENA NA FINIŠ', 'RAKETOVÝ NÁSTUP NA ROVINKÁCH!', 'KRÁTKÉ PŘEHŘÁTÍ BATERIE', 0.036, -0.02],
    ['r_tail_wind', 'WEATHER // VÍTR V ZÁDECH', '#38bdf8', '#090c12', 'Silný vítr v zádech na cílové rovince!', 'Rychlost v DRS zóně roste o +12 km/h, ale brzdná dráha je delší.', 'Brzdit o 10 m dříve (jistota)', 'Využít plnou rychlost a brzdit pozdě!', 'ok', 'JISTÝ PRŮJEZD ZATÁČKOU 1', 'NEUVĚŘITELNÁ VMAX + BRZDY!', 'PROBRZDĚNÍ DO ÚNIKOVÉ ZÓNY', 0.03, -0.03],
    ['r_tyre_core', 'PIRELLI // IDEÁLNÍ OKNO', '#10b981', '#090c12', 'Pneumatiky {hero} dosáhly perfektní teploty!', 'Přilnavost je na vrcholu — ideální okno pro rychlá kola.', 'Jet vyrovnaně a prodloužit životnost', 'Tlačit naplno po další 2 kola!', 'ok', 'DLOUHÁ ŽIVOTNOST PNEU', 'SÉRIE FIALOVÝCH SEKTORŮ!', 'RYCHLEJŠÍ OPOTŘEBENÍ GUM', 0.032, -0.018],
    ['r_dirty_air', 'AERO // ŠPINAVÝ VZDUCH', '#f97316', '#fff', '{hero} ztrácí přítlak v těsném závěsu', 'Jízda 0.9 s za soupeřem ničí přední pneumatiky.', 'Odstoupit na 1.5 s a zchladit pneu', 'Tlačit v závěsu a zkusit útok', 'ok', 'CHLAZENÍ PŘEDNÍCH PNEU', 'ÚTOK NA BRZDÁCH VYŠEL!', 'PŘEDNÍ PNEU SE PŘEHŘÁLY', 0.028, -0.024],
    ['r_radio_static', 'TEAM RADIO // RUŠENÍ', '#64748b', '#fff', 'Krátký výpadek týmového rádia u {hero}', 'Inženýr používá pit-board na cílové rovince.', 'Zjednodušené pokyny na tabuli', 'Nechat pilota rozhodovat instinktivně', 'ok', 'JASNÉ POKYNY Z PIT WALL', 'PILOT JEDE V ZÓNĚ!', 'MENŠÍ ZTRÁTA V KOMUNIKACI', 0.024, -0.018],
    ['r_front_grip', 'CHASSIS // NEDOTÁČIVOST', '#eab308', '#090c12', '{hero} hlásí lehkou nedotáčivost v S1', 'Přední náprava potřebuje víc zatížení při nájezdu.', 'Upravit styl nájezdu (Trail Braking)', 'Tlačit plynem dříve na výjezdu', 'ok', 'HLADKÝ PRŮJEZD S1', 'PERFEKTNÍ ROTACE VOZU!', 'PROKLUZ NA VÝJEZDU', 0.024, -0.022],
    ['r_slipstream_chain', 'OPPORTUNITY // SLIPSTREAM', '#a855f7', '#fff', 'Dvojitý větrný pytel na nejdelší rovince!', 'Dva monoposty před {hero} bojují kolo na kolo a brzdí se navzájem.', 'Počkat na chybu a předjet bezpečně', 'Vystřelit středem mezi nimi!', 'ok', 'BEZPEČNÝ ZISK POZICE', 'DVOJITÉ PŘEDJETÍ! FANTAZIE!', 'ZASEKNUTÍ ZA POMALEJŠÍM VOZEM', 0.044, -0.022],
    ['r_apex_kerb_wet', 'WEATHER // VLHKÝ OBRUBNÍK', '#38bdf8', '#090c12', 'Kluzký namalovaný obrubník v šikaně', 'Několik soupeřů dostalo na výjezdu smyk.', 'Jet těsně vedle obrubníku', 'Přeseknout šikanu naplno', 'ok', 'BEZCHYBNÁ TRAKCE', 'ČISTÝ PRŮLET ŠIKANOU!', 'KONTRA NA VÝJEZDU', 0.025, -0.026],
    ['r_exhaust_heat', 'TECH // VÝFUK & ZÁĎ', '#ef4444', '#fff', 'Zvýšená teplota zadní části karoserie u {hero}', 'Senzory ukazují hraniční teplotu u převodovky.', 'Krátké uvolnění tempa na rovince', 'Držet plný výkon', 'ok', 'TEPLOTY ZÁDI KLESAJÍ', 'KAROSERIE VYDRŽELA BEZ ZTRÁTY!', 'DOČASNÁ ZTRÁTA VÝKONU', 0.022, -0.028],
    ['r_late_braking', 'BATTLE // BRZDNÁ ZÓNA', '#e10600', '#fff', 'Šance přebrzdit soupeře do nejpomalejší vlásenky!', '{hero} má o 10 % čerstvější pneumatiky než vůz před ním.', 'Připravit si lepší výjezd (Switchback)', 'Pozdní brzdy na vnitřek!', 'ok', 'CHYTRÝ SWITCHBACK (+TEMPO)', 'MISTROVSKÉ PŘEBRZDĚNÍ!', 'VYJETÍ ŠIROCE NA VÝJEZDU', 0.034, -0.024],
    ['r_tyre_cliff_warn', 'PIRELLI // VAROVÁNÍ', '#ef4444', '#fff', 'Pneumatiky {hero} se blíží ke „klifu“!', 'Zbývají poslední procenta použitelné gumy před náhlým propadem.', 'Maximálně šetřit pneu (Eco stopa)', 'Vyždímat z gum poslední desetiny!', 'ok', 'PNEU PRODLOUŽENY', 'NEUVĚŘITELNÉ TEMPO NA STARÝCH GUMÁCH!', 'NÁHLÝ PROPAD GRIPU', 0.026, -0.032],
    ['r_drs_detection', 'STRATEGY // DETEKČNÍ BOD', '#a855f7', '#fff', 'Taktická hra u DRS detekčního bodu!', 'Soupeř zkouší zpomalit, aby dostal DRS za {hero} na rovince.', 'Ujet mu plným plynem z dosahu DRS', 'Zůstat těsně za ním a vzít DRS sobě!', 'ok', 'DRS TAKTIKA POD KONTROLOU', 'CHYTRÁ HRA! ZÍSKAL JSI DRS!', 'SOUPEŘ TĚ PŘECHYTRAČIL S DRS', 0.032, -0.022],
    ['r_track_rubber', 'TRACK // POGUMOVANÁ STOPA', '#10b981', '#090c12', 'Ideální stopa je perfektně pogumovaná', 'Přilnavost v rychlých zatáčkách výrazně vzrostla.', 'Ušetřit gumy pro finále', 'Zrychlit nájezdy v S2/S3', 'ok', 'POŠETŘENÉ GUMY', 'OSOBNÍ NEJRYCHLEJŠÍ KOLO!', 'MÍRNÉ PŘEHŘÁTÍ PŘEDKU', 0.03, -0.018],
    ['r_kerb_bounce', 'CHASSIS // PODVOZEK', '#f59e0b', '#090c12', 'Nerovnost asfaltu v brzdné zóně rozhazuje {hero}', 'Monopost mírně poskakuje při 290 km/h.', 'Posunout brzdnou stopu o půl metru vlevo', 'Držet standardní stopu na hraně', 'ok', 'HLADKÉ BRZDĚNÍ', 'BRILANTNÍ STOPA BEZ POSKAKOVÁNÍ!', 'LEHKÉ PROBRZDĚNÍ PŘEDKU', 0.024, -0.02],
    ['r_engine_party', 'POWER UNIT // OVERTAKE MAP', '#e10600', '#fff', 'Motoráři povolili krátký „Party Mode“ pro {hero}!', 'Plný výkon spalovacího motoru na další kolo.', 'Šetřit životnost motoru', 'Spálit soupeře v Party Mode!', 'ok', 'MOTOR V IDEÁLNÍ KONDICI', 'BRUTÁLNÍ AKCELERACE! +POZICE!', 'TEPLOTY MOTORU VYLETĚLY', 0.038, -0.024],
    ['r_sun_glare', 'COCKPIT // VIDITELNOST', '#f59e0b', '#090c12', 'Nízké slunce ztěžuje odhad apexu v S3', 'Stíny tribun mění kontrast na asfaltu.', 'Jistý průjezd s rezervou', 'Tlačit poslepu podle svalové paměti', 'ok', 'ČISTÝ BEZPEČNÝ PRŮJEZD', 'PERFEKTNÍ ODHAD V S3!', 'ZTRÁTA ČASU NA VÝJEZDU', 0.022, -0.02],
    ['r_pit_traffic_gap', 'PIT WALL // OKNO DO BOXŮ', '#38bdf8', '#090c12', 'Analýza provozu: za 1 kolo se uvolní čistá mezera!', 'Pokud {hero} teď zrychlí, vyjede po boxech v čistém vzduchu.', 'Jet vyrovnaně bez rizika chyby', 'Zatlačit 100 % na in-lapu!', 'ok', 'STABILNÍ IN-LAP', 'PERFEKTNÍ IN-LAP! VOLNÝ VZDUCH!', 'DROBNÁ CHYBA NA NÁJEZDU', 0.03, -0.02],
    ['r_rival_ers_empty', 'TELEMETRY // SLABINA RIVALŮ', '#10b981', '#090c12', 'Zadní světlo soupeře bliká — došla mu baterie ERS!', 'Soupeř před {hero} ztrácí na rovinkách 160 koní!', 'Šetřit vlastní ERS a předjet později', 'Okamžitý útok na příští rovince!', 'ok', 'ERS POŠETŘENO', 'SNADNÉ PŘEDJETÍ NA ROVINCE!', 'SOUPEŘ BRÁNIL VNITŘEK', 0.036, -0.015],
    ['r_brake_glaze', 'TECH // BRZDOVÉ DESTIČKY', '#f97316', '#fff', 'Mírné zeskelnatění brzdových destiček u {hero}', 'Pedál je lehce měkčí po delší jízdě v Eco režimu.', 'Brzdit plynule a s předstihem', 'Tvrdým sešlápnutím brzd je vyčistit', 'ok', 'PLYNULÉ BRZDĚNÍ', 'BRZDY OPĚT ZABÍRAJÍ NA 100 %!', 'KRÁTKÉ ZABLOKOVÁNÍ KOLA', 0.024, -0.022],
    ['r_aero_tow_def', 'BATTLE // OBRANA POZICE', '#e10600', '#fff', 'Soupeř se blíží v závěsu na cílové rovince!', '{hero} musí zvolit správnou obrannou linii.', 'Zavřít vnitřek jedním čistým pohybem', 'Nechat mu vnějšek a brzdit později', 'ok', 'ČISTÁ OBRANA VNITŘKEM', 'SOUPEŘ NEMĚL ŠANCI!', 'SOUPEŘ PROJEL VNĚJŠKEM', 0.026, -0.025],
    ['r_cool_air', 'WEATHER // CHLADNÝ ZÁVAN', '#38bdf8', '#090c12', 'Chladný proud vzduchu zlepšil účinnost motoru', 'Hustší vzduch dodává motoru {hero} extra koňské síly.', 'Využít ho k úspoře paliva a pneu', 'Využít extra výkon k útoku!', 'ok', 'EFEKTIVNÍ ÚSPORA', 'RYCHLEJŠÍ KOLA PO CELÉ TRATI!', 'MÍRNĚ CHLADNĚJŠÍ PŘEDNÍ PNEU', 0.028, -0.016],
    ['r_suspension_check', 'TECH // PODVOZEK', '#64748b', '#fff', 'Senzor tlumiče u {hero} hlásí tvrdší doraz', 'Pravý přední tlumič dostal ránu na obrubníku.', 'Snížit agresivitu na pravých obrubnících', 'Pokračovat v plném nasazení', 'ok', 'TLUMIČ V POŘÁDKU', 'PODVOZEK DRŽÍ BEZ PROBLÉMŮ!', 'ZTRÁTA STABILITY V S2', 0.022, -0.025],
    ['r_final_sprint', 'PIT WALL // FINÁLNÍ SPRINT', '#e10600', '#fff', 'Závěrečná fáze závodu — vše pro body!', 'Inženýři hlásí, že {hero} může jet bez omezení až do cíle.', 'Chladná hlava a hlídat pozici', 'ALL-IN! Maximální útok!', 'ok', 'JISTÉ BODY V CÍLI', 'DRTIVÝ ZÁVĚR ZÁVODU!', 'PŘEHNANÉ RIZIKO V S3', 0.036, -0.026],
    ['r_curb_grip', 'DRIVING // TRAKCE', '#10b981', '#090c12', 'Nová stopa na výjezdu z vlásenky dává extra trakci', 'Data ukazují o 8 km/h vyšší rychlost při dřívějším srovnání kol.', 'Zůstat u osvědčeného rytmu', 'Aplikovat novou stopu u {hero}', 'ok', 'STABILNÍ RYTMUS', 'BLESKOVÉ VÝJEZDY Z VLÁSENKY!', 'PROKLUZ ZADNÍCH KOL', 0.028, -0.02],
    ['r_drs_flap_sticky', 'TECH // MECHANISMUS DRS', '#f59e0b', '#090c12', 'DRS klapka {hero} se otevřela o 0.2 s později', 'Mechanismus reaguje s mírným zpožděním.', 'Resetovat ovladač DRS na volantu', 'Stisknout tlačítko DRS dvakrát s předstihem', 'ok', 'DRS FUNGUJE SPOLEHLIVĚ', 'KLAPKA OTEVÍRÁ BLESKOVĚ!', 'DRS ZŮSTALO 1 ROVINKU ZAVŘENÉ', 0.024, -0.024],
    ['r_crowd_boost', 'TEAM RADIO // PODPORA', '#a855f7', '#fff', 'Skvělá zpětná vazba z pit wallu pro {hero}!', 'Inženýr hlásí, že {hero} je nejrychlejší vůz ve svém sektoru.', 'Udržet přesné tempo bez chyb', 'Zatlačit ještě víc a zlomit soupeře!', 'ok', 'CHIRURGICKÁ KONZISTENCE', 'SOUPEŘ POD TLAKEM CHYBOVAL!', 'PŘÍLIŠNÁ HORLIVOST V S1', 0.03, -0.018],
    ['r_gear_ratio', 'TECH // ŘAZENÍ', '#64748b', '#fff', 'Krátké zpoždění při řazení na 7. stupeň u {hero}', 'Telemetrie doporučuje řadit o 300 ot./min dříve.', 'Řadit dříve (Short-Shift)', 'Točit motor až k omezovači', 'ok', 'HLADKÉ ŘAZENÍ', 'MAXIMÁLNÍ VÝKON NA ROVINCE!', 'ZASEKNUTÍ NA OMEZOVAČI', 0.025, -0.022],
    ['r_mirror_rival', 'BATTLE // SOUBOJ KOLO NA KOLO', '#e10600', '#fff', 'Soupeř zkusil falešný náznak útoku v zrcátkách {hero}!', 'Psychologická hra před šikanou.', 'Nenechat se rozhodit — držet ideální stopu', 'Agresivně přitlačit na obrubník', 'ok', 'CHLADNOKREVNÁ OBRANA', 'SOUPEŘ ZTRATIL NERVY!', 'KRÁTKÉ VYJETÍ MIMO STOPU', 0.028, -0.024],
    ['r_tyre_temp_front', 'PIRELLI // PŘEDNÍ NÁPRAVA', '#eab308', '#090c12', 'Přední pneumatiky {hero} ztrácejí teplotu po VSC', 'Nutné je rychle dostat zpět do pracovního okna.', 'Postupné prohřátí během půl kola', 'Agresivní nájezd do prvních 2 zatáček', 'ok', 'BEZPEČNÉ PROHŘÁTÍ', 'OKAMŽITÝ GRIP PO RESTARTU!', 'NEDOTÁČIVÝ SMYK', 0.028, -0.024],
    ['r_pitwall_split', 'STRATEGY // ROZDĚLENÍ STRATEGIE', '#38bdf8', '#090c12', 'Inženýři navrhují agresivnější tempo pro {hero}', 'Soupeři šetří gumy — teď je šance urvat si náskok.', 'Kopírovat konzervativní tempo rivalů', 'Zrychlit a otevřít mezeru!', 'ok', 'KONTROLA NÁSKOKU', 'NÁSKOK NAROSTL O +2 SEKUNDY!', 'PNEU DOSTALY ZABRAT', 0.032, -0.02],
    ['r_apex_attack', 'DRIVING // SEKTOR 2', '#a855f7', '#fff', '{hero} našel perfektní rytmus v rychlých esíčkách!', 'Každé kolo stahuje 0.3 s na vůz před sebou.', 'Stabilizovat tempo a šetřit ERS', 'Podržet maximální útok!', 'ok', 'ERS PŘIPRAVENO', 'REKORDNÍ PRŮJEZD SEKTOREM 2!', 'LEHKÉ ZAVLNĚNÍ ZÁDI', 0.03, -0.018],
    ['r_oil_flag', 'TRACK // KLOUZAVÁ SKVRNA', '#f97316', '#fff', 'Pruhovaná vlajka (kluzký povrch) v zatáčce 8!', 'Na vnějšku zůstaly stopy oleje po předchozím voze.', 'Držet se přísně vnitřku', 'Riskovat rychlejší střední stopu', 'ok', 'BEZPEČNÝ PRŮJEZD VNITŘKEM', 'RYCHLÝ PRŮJEZD BEZ SMYKU!', 'KLOUZNUTÍ NA OLEJI', 0.026, -0.028],
    ['r_ers_sync', 'ERS // DEPLOYMENT', '#38bdf8', '#090c12', 'Synchronizace ERS pro maximální výjezd z poslední zatáčky', 'Optimální uvolnění energie na cílové rovince.', 'Nechat automatickou mapu', 'Aktivovat synchronizovaný boost', 'ok', 'AUTOMATICKÝ REŽIM', 'BLESKOVÁ CÍLOVÁ ROVINKA!', 'VYBITÍ BATERIE PŘED ČÁROU', 0.028, -0.018],
    ['r_mental_focus', 'COCKPIT // KONCENTRACE', '#10b981', '#090c12', '{hero} hlásí: „Auto dneska letí, můžu tlačit!“', 'Pilot je ve špičkové formě a cítí limit vozu.', 'Pochválit ho a držet plán', 'Dát mu zelenou k útoku!', 'ok', 'PŘESNĚ PODLE PLÁNU', 'FENOMENÁLNÍ TEMPO!', 'DROBNÉ PŘEBRZDĚNÍ', 0.034, -0.018]
  ];

  extraRace.forEach(e => {
    RACE_SINGLE_CAR_EVENTS.push({
      id: e[0], banner: e[1], accent: e[2], accentText: e[3],
      title: e[4], desc: e[5],
      choices: [
        {
          label: e[7], sub: '60% šance na výrazný zisk, 40% riziko ztráty', primary: true,
          resolve: (hero) => {
            if (Math.random() < 0.60) {
              hero.progress += e[12];
              return { status: 'great', headline: e[10], detail: `Odvážné rozhodnutí u {hero} vyšlo na jedničku!` };
            }
            hero.progress += e[13];
            return { status: 'bad', headline: e[11], detail: `Riziko se tentokrát nevyplatilo — {hero} ztratil čas.` };
          }
        },
        {
          label: e[6], sub: 'Bezpečná profesionální volba bez rizika',
          resolve: (hero) => {
            hero.tyreLife = Math.min(100, hero.tyreLife + 4);
            return { status: e[8], headline: e[9], detail: '{hero} zvládl situaci kontrolovaně (+4 % životnost pneu).' };
          }
        }
      ]
    });
  });
})();
