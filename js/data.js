/* ==========================================================================
   F1 ULTIMATE TEAM — GT7 MASTERPIECE EDITION
   1. Complete 60-Driver Database (1950–2026), National SVG Flags, Seasons,
      Packs, Liveries, Tuning Shop & Persistent Inventory/Duplicate State
   ========================================================================== */

const DRIVERS = [
  // ==================== ICON (12 LEGENDS) ====================
  { id:'sen', wiki:'Ayrton_Senna', name:'Ayrton Senna', code:'SEN', nat:'BRA', era:'80s-90s', team:'McLaren', teamColor:'#f97316', rarity:'ICON', ovr:97, stats:{ryc:99,zat:98,pre:97,des:99,obr:93,zku:95}, titles:3, wins:41, number:12, helmet:['#facc15','#16a34a'], bio:'Mistr kvalifikací a absolutní král deště z Brazílie. Jeho průjezdy Monakem patří k nesmrtelným momentům motorsportu.' },
  { id:'msc', wiki:'Michael_Schumacher', name:'Michael Schumacher', code:'MSC', nat:'GER', era:'90s-00s', team:'Ferrari', teamColor:'#dc2626', rarity:'ICON', ovr:97, stats:{ryc:97,zat:97,pre:95,des:99,obr:96,zku:99}, titles:7, wins:91, number:1, helmet:['#dc2626','#facc15'], bio:'Sedminásobný mistr světa, který s Scuderií Ferrari vybudoval nejdominantnější dynastii v dějinách Formule 1.' },
  { id:'fan', wiki:'Juan_Manuel_Fangio', name:'Juan Manuel Fangio', code:'FAN', nat:'ARG', era:'50s-60s', team:'Maserati', teamColor:'#b91c1c', rarity:'ICON', ovr:96, stats:{ryc:96,zat:96,pre:95,des:95,obr:94,zku:99}, titles:5, wins:24, number:2, helmet:['#92400e','#fde68a'], bio:'El Maestro. Pětinásobný šampion padesátých let se čtyřmi různými konstruktéry a nejvyšším procentem výher v historii.' },
  { id:'ham', wiki:'Lewis_Hamilton', name:'Lewis Hamilton', code:'HAM', nat:'GBR', era:'10s-20s', team:'Mercedes', teamColor:'#14b8a6', rarity:'ICON', ovr:96, stats:{ryc:96,zat:96,pre:95,des:97,obr:95,zku:99}, titles:7, wins:105, number:44, helmet:['#d4af37','#1e1b4b'], bio:'Absolutní rekordman v počtu vítězství v Grand Prix i pole positions, sedminásobný mistr světa Formule 1.' },
  { id:'pro', wiki:'Alain_Prost', name:'Alain Prost', code:'PRO', nat:'FRA', era:'80s-90s', team:'McLaren', teamColor:'#f97316', rarity:'ICON', ovr:95, stats:{ryc:94,zat:96,pre:94,des:91,obr:96,zku:98}, titles:4, wins:51, number:2, helmet:['#ffffff','#2563eb'], bio:'Profesor. Čtyřnásobný mistr světa proslulý chirurgicky přesnou stopou, prací s technikou a taktickou genialitou.' },
  { id:'cla', wiki:'Jim_Clark', name:'Jim Clark', code:'CLA', nat:'GBR', era:'50s-60s', team:'Lotus', teamColor:'#15803d', rarity:'ICON', ovr:95, stats:{ryc:98,zat:96,pre:94,des:95,obr:93,zku:93}, titles:2, wins:25, number:5, helmet:['#1e3a8a','#ffffff'], bio:'Čistý přírodní talent ze Skotska, dvojnásobný mistr světa F1 a vítěz Indy 500 v barvách legendárního Lotusu.' },
  { id:'lau', wiki:'Niki_Lauda', name:'Niki Lauda', code:'LAU', nat:'AUT', era:'70s-80s', team:'Ferrari', teamColor:'#dc2626', rarity:'ICON', ovr:94, stats:{ryc:93,zat:95,pre:92,des:91,obr:95,zku:98}, titles:3, wins:25, number:12, helmet:['#dc2626','#ffffff'], bio:'Trojnásobný šampion s Ferrari a McLarenem, ztělesnění analytické přesnosti a nezlomné lidské vůle.' },
  { id:'ste', wiki:'Jackie_Stewart', name:'Jackie Stewart', code:'STE', nat:'GBR', era:'50s-60s', team:'Tyrrell', teamColor:'#2563eb', rarity:'ICON', ovr:94, stats:{ryc:94,zat:95,pre:93,des:96,obr:94,zku:96}, titles:3, wins:27, number:3, helmet:['#ffffff','#166534'], bio:'Létající Skot, trojnásobný mistr světa a muž, který zásadně proměnil bezpečnost moderních okruhů.' },
  { id:'vet', wiki:'Sebastian_Vettel', name:'Sebastian Vettel', code:'VET', nat:'GER', era:'10s-20s', team:'Red Bull', teamColor:'#1d4ed8', rarity:'ICON', ovr:93, stats:{ryc:95,zat:94,pre:92,des:94,obr:92,zku:97}, titles:4, wins:53, number:5, helmet:['#ffffff','#dc2626'], bio:'Nejmladší mistr světa historie a čtyřnásobný šampion éry atmosférických osmiválců s Red Bull Racing.' },
  { id:'mos', wiki:'Stirling_Moss', name:'Stirling Moss', code:'MOS', nat:'GBR', era:'50s-60s', team:'Mercedes', teamColor:'#94a3b8', rarity:'ICON', ovr:92, stats:{ryc:94,zat:93,pre:93,des:92,obr:91,zku:94}, titles:0, wins:16, number:7, helmet:['#ffffff','#1e293b'], bio:'Rytíř motorsportu a nejuznávanější jezdec historie, kterému čtyřikrát těsně unikla koruna mistra světa.' },
  { id:'gvi', wiki:'Gilles_Villeneuve', name:'Gilles Villeneuve', code:'VIL', nat:'CAN', era:'70s-80s', team:'Ferrari', teamColor:'#dc2626', rarity:'ICON', ovr:92, stats:{ryc:96,zat:94,pre:96,des:95,obr:90,zku:88}, titles:0, wins:6, number:27, helmet:['#111827','#dc2626'], bio:'Miláček Enza Ferrariho i Tifosi, jenž krotitelstvím přeplňovaných monopostů definoval čistou odvahu.' },
  { id:'hak', wiki:'Mika_Häkkinen', name:'Mika Häkkinen', code:'HAK', nat:'FIN', era:'90s-00s', team:'McLaren', teamColor:'#f97316', rarity:'ICON', ovr:92, stats:{ryc:95,zat:93,pre:94,des:90,obr:91,zku:93}, titles:2, wins:20, number:1, helmet:['#ffffff','#2563eb'], bio:'Létající Fin, dvojnásobný mistr světa a aktér nejslavnějšího předjetí ve Spa-Francorchamps 2000.' },

  // ==================== HERO (14 CULT CHAMPIONS & ACES) ====================
  { id:'man', wiki:'Nigel_Mansell', name:'Nigel Mansell', code:'MAN', nat:'GBR', era:'80s-90s', team:'Williams', teamColor:'#2563eb', rarity:'HERO', ovr:91, stats:{ryc:93,zat:91,pre:95,des:90,obr:90,zku:93}, titles:1, wins:31, number:5, helmet:['#dc2626','#1d4ed8'], bio:'Il Leone. Mistr světa 1992 s aktivním Williamsem FW14B a symbol nekompromisních soubojů kolo na kolo.' },
  { id:'rai', wiki:'Kimi_Räikkönen', name:'Kimi Räikkönen', code:'RAI', nat:'FIN', era:'90s-00s', team:'Ferrari', teamColor:'#dc2626', rarity:'HERO', ovr:90, stats:{ryc:93,zat:92,pre:91,des:89,obr:91,zku:96}, titles:1, wins:21, number:7, helmet:['#dc2626','#ffffff'], bio:'Iceman. Šampion sezóny 2007 s Ferrari, proslulý bleskovou přirozenou rychlostí a ledovým klidem.' },
  { id:'piq', wiki:'Nelson_Piquet', name:'Nelson Piquet', code:'PIQ', nat:'BRA', era:'70s-80s', team:'Brabham', teamColor:'#0284c7', rarity:'HERO', ovr:90, stats:{ryc:91,zat:91,pre:90,des:89,obr:91,zku:94}, titles:3, wins:23, number:5, helmet:['#ffffff','#dc2626'], bio:'Trojnásobný brazilský mistr světa a brilantní inženýrský vývojář turbo éry osmdesátých let.' },
  { id:'fit', wiki:'Emerson_Fittipaldi', name:'Emerson Fittipaldi', code:'FIT', nat:'BRA', era:'70s-80s', team:'Lotus', teamColor:'#15803d', rarity:'HERO', ovr:90, stats:{ryc:90,zat:91,pre:90,des:89,obr:90,zku:94}, titles:2, wins:14, number:1, helmet:['#111827','#f97316'], bio:'První brazilský mistr světa F1, který otevřel cestu celé generaci jihoamerických šampionů.' },
  { id:'hun', wiki:'James_Hunt', name:'James Hunt', code:'HUN', nat:'GBR', era:'70s-80s', team:'McLaren', teamColor:'#f97316', rarity:'HERO', ovr:89, stats:{ryc:92,zat:89,pre:91,des:88,obr:86,zku:88}, titles:1, wins:10, number:11, helmet:['#111827','#dc2626'], bio:'Charismatický šampion dramatického finále ve Fudži 1976 a nezapomenutelný rival Nikiho Laudy.' },
  { id:'and', wiki:'Mario_Andretti', name:'Mario Andretti', code:'AND', nat:'USA', era:'70s-80s', team:'Lotus', teamColor:'#15803d', rarity:'HERO', ovr:89, stats:{ryc:90,zat:90,pre:90,des:87,obr:88,zku:93}, titles:1, wins:12, number:5, helmet:['#e2e8f0','#dc2626'], bio:'Americká ikona světového motorsportu a mistr světa 1978 v revolučním přísavném Lotusu 79.' },
  { id:'ros', wiki:'Nico_Rosberg', name:'Nico Rosberg', code:'ROS', nat:'GER', era:'10s-20s', team:'Mercedes', teamColor:'#14b8a6', rarity:'HERO', ovr:89, stats:{ryc:91,zat:90,pre:88,des:88,obr:90,zku:92}, titles:1, wins:23, number:6, helmet:['#111827','#14b8a6'], bio:'Mistr světa 2016, který v přímém souboji porazil Lewise Hamiltona a na vrcholu ukončil kariéru.' },
  { id:'dhi', wiki:'Damon_Hill', name:'Damon Hill', code:'DHI', nat:'GBR', era:'90s-00s', team:'Williams', teamColor:'#2563eb', rarity:'HERO', ovr:88, stats:{ryc:89,zat:89,pre:87,des:90,obr:88,zku:90}, titles:1, wins:22, number:0, helmet:['#1e3a8a','#ffffff'], bio:'Šampion roku 1996 s Williamsem-Renault a mistr plynulé jízdy za extrémního deště.' },
  { id:'but', wiki:'Jenson_Button', name:'Jenson Button', code:'BUT', nat:'GBR', era:'10s-20s', team:'McLaren', teamColor:'#f97316', rarity:'HERO', ovr:88, stats:{ryc:87,zat:90,pre:88,des:95,obr:89,zku:95}, titles:1, wins:15, number:22, helmet:['#ffffff','#e11d48'], bio:'Mistr světa 2009 s pohádkovým Brawn GP a vítěz nejdelšího závodu historie v Kanadě 2011.' },
  { id:'jvi', wiki:'Jacques_Villeneuve', name:'Jacques Villeneuve', code:'JVI', nat:'CAN', era:'90s-00s', team:'Williams', teamColor:'#2563eb', rarity:'HERO', ovr:88, stats:{ryc:89,zat:88,pre:89,des:85,obr:87,zku:89}, titles:1, wins:11, number:3, helmet:['#d97706','#2563eb'], bio:'Mistr světa 1997 po legendárním finále v Jerezu proti Michaelu Schumacherovi.' },
  { id:'mon', wiki:'Juan_Pablo_Montoya', name:'Juan Pablo Montoya', code:'MON', nat:'COL', era:'90s-00s', team:'Williams', teamColor:'#2563eb', rarity:'HERO', ovr:88, stats:{ryc:91,zat:88,pre:93,des:85,obr:86,zku:86}, titles:0, wins:7, number:6, helmet:['#facc15','#2563eb'], bio:'Nebojácný kolumbijský střelec desetiválcové éry BMW Williams s drtivou maximální rychlostí.' },
  { id:'mas', wiki:'Felipe_Massa', name:'Felipe Massa', code:'MAS', nat:'BRA', era:'90s-00s', team:'Ferrari', teamColor:'#dc2626', rarity:'HERO', ovr:87, stats:{ryc:88,zat:87,pre:87,des:84,obr:87,zku:91}, titles:0, wins:11, number:19, helmet:['#facc15','#16a34a'], bio:'Jedenáctinásobný vítěz Grand Prix a hrdina Interlagosu 2008 v barvách Scuderie Ferrari.' },
  { id:'ric', wiki:'Daniel_Ricciardo', name:'Daniel Ricciardo', code:'RIC', nat:'AUS', era:'10s-20s', team:'Red Bull', teamColor:'#1d4ed8', rarity:'HERO', ovr:87, stats:{ryc:87,zat:87,pre:93,des:86,obr:85,zku:91}, titles:0, wins:8, number:3, helmet:['#0284c7','#f59e0b'], bio:'Honey Badger. Specialista na bleskové útoky na pozdních brzdách a vítěz GP Monaka 2018.' },
  { id:'bar', wiki:'Rubens_Barrichello', name:'Rubens Barrichello', code:'BAR', nat:'BRA', era:'90s-00s', team:'Ferrari', teamColor:'#dc2626', rarity:'HERO', ovr:87, stats:{ryc:87,zat:88,pre:87,des:91,obr:87,zku:96}, titles:0, wins:11, number:2, helmet:['#ffffff','#dc2626'], bio:'Vítěz 11 Grand Prix, mistr proměnlivého počasí v Hockenheimu a Silverstonu a pilíř zlaté éry Ferrari.' },

  // ==================== GOLD RARE (14 ELITE STARS) ====================
  { id:'ver', wiki:'Max_Verstappen', name:'Max Verstappen', code:'VER', nat:'NED', era:'Modern', team:'Red Bull', teamColor:'#1d4ed8', rarity:'GOLD_RARE', ovr:94, stats:{ryc:97,zat:96,pre:96,des:97,obr:95,zku:93}, titles:4, wins:63, number:1, helmet:['#ffffff','#ea580c'], bio:'Čtyřnásobný mistr světa moderní éry s drtivým tempem na suchu i v lijáku.' },
  { id:'lec', wiki:'Charles_Leclerc', name:'Charles Leclerc', code:'LEC', nat:'MON', era:'Modern', team:'Ferrari', teamColor:'#dc2626', rarity:'GOLD_RARE', ovr:91, stats:{ryc:94,zat:92,pre:91,des:89,obr:90,zku:88}, titles:0, wins:8, number:16, helmet:['#dc2626','#ffffff'], bio:'Il Predestinato. Vítěz domácího Monaka i Monzy a nejrychlejší kvalifikant současného pole.' },
  { id:'nor', wiki:'Lando_Norris', name:'Lando Norris', code:'NOR', nat:'GBR', era:'Modern', team:'McLaren', teamColor:'#f97316', rarity:'GOLD_RARE', ovr:90, stats:{ryc:92,zat:91,pre:90,des:90,obr:88,zku:87}, titles:0, wins:4, number:4, helmet:['#bef264','#111827'], bio:'Lídr znovuzrozeného McLarenu s mimořádným tempem v dlouhých závodních stintech.' },
  { id:'alo', wiki:'Fernando_Alonso', name:'Fernando Alonso', code:'ALO', nat:'ESP', era:'Modern', team:'Aston Martin', teamColor:'#059669', rarity:'GOLD_RARE', ovr:90, stats:{ryc:90,zat:91,pre:92,des:92,obr:95,zku:99}, titles:2, wins:32, number:14, helmet:['#38bdf8','#facc15'], bio:'Dvojnásobný mistr světa s 32 triumfy, neústupnou obranou a nekonečnou závodní inteligencí.' },
  { id:'pia', wiki:'Oscar_Piastri', name:'Oscar Piastri', code:'PIA', nat:'AUS', era:'Modern', team:'McLaren', teamColor:'#f97316', rarity:'GOLD_RARE', ovr:89, stats:{ryc:90,zat:90,pre:91,des:87,obr:90,zku:84}, titles:0, wins:2, number:81, helmet:['#f97316','#1e3a8a'], bio:'Australský talent s chirurgicky klidným projevem v nejtěžších soubojích o vedení.' },
  { id:'rus', wiki:'George_Russell_(racing_driver)', name:'George Russell', code:'RUS', nat:'GBR', era:'Modern', team:'Mercedes', teamColor:'#14b8a6', rarity:'GOLD_RARE', ovr:89, stats:{ryc:91,zat:90,pre:88,des:89,obr:88,zku:87}, titles:0, wins:3, number:63, helmet:['#2563eb','#14b8a6'], bio:'Tovární lídr Mercedesu-AMG s precizní kvalifikační rychlostí a taktickým přehledem.' },
  { id:'sai', wiki:'Carlos_Sainz_Jr.', name:'Carlos Sainz', code:'SAI', nat:'ESP', era:'Modern', team:'Williams', teamColor:'#2563eb', rarity:'GOLD_RARE', ovr:88, stats:{ryc:88,zat:89,pre:88,des:88,obr:89,zku:90}, titles:0, wins:4, number:55, helmet:['#dc2626','#facc15'], bio:'Smooth Operator. Čtyřnásobný vítěz Grand Prix proslulý čtením závodu přímo z kokpitu.' },
  { id:'web', wiki:'Mark_Webber_(racing_driver)', name:'Mark Webber', code:'WEB', nat:'AUS', era:'10s-20s', team:'Red Bull', teamColor:'#1d4ed8', rarity:'GOLD_RARE', ovr:86, stats:{ryc:87,zat:86,pre:86,des:85,obr:86,zku:90}, titles:0, wins:9, number:2, helmet:['#1e3a8a','#facc15'], bio:'Devítinásobný vítěz GP, dvojnásobný král Monaka a mistr vysokorychlostních zatáček.' },
  { id:'cou', wiki:'David_Coulthard', name:'David Coulthard', code:'COU', nat:'GBR', era:'90s-00s', team:'McLaren', teamColor:'#f97316', rarity:'GOLD_RARE', ovr:86, stats:{ryc:86,zat:86,pre:86,des:85,obr:87,zku:92}, titles:0, wins:13, number:2, helmet:['#1d4ed8','#ffffff'], bio:'Skotský gentleman, vítěz 13 Grand Prix za Williams a McLaren-Mercedes.' },
  { id:'kub', wiki:'Robert_Kubica', name:'Robert Kubica', code:'KUB', nat:'POL', era:'90s-00s', team:'BMW', teamColor:'#0284c7', rarity:'GOLD_RARE', ovr:86, stats:{ryc:88,zat:87,pre:86,des:86,obr:86,zku:86}, titles:0, wins:1, number:4, helmet:['#dc2626','#ffffff'], bio:'Vítěz GP Kanady 2008 s BMW Sauber a celkový vítěz 24h Le Mans 2025.' },
  { id:'per', wiki:'Sergio_Pérez', name:'Sergio Pérez', code:'PER', nat:'MEX', era:'Modern', team:'Red Bull', teamColor:'#1d4ed8', rarity:'GOLD_RARE', ovr:85, stats:{ryc:84,zat:85,pre:85,des:83,obr:88,zku:92}, titles:0, wins:6, number:11, helmet:['#16a34a','#facc15'], bio:'Šestinásobný vítěz Grand Prix, mistr šetření pneumatik a specialista na městské tratě.' },
  { id:'bot', wiki:'Valtteri_Bottas', name:'Valtteri Bottas', code:'BOT', nat:'FIN', era:'10s-20s', team:'Mercedes', teamColor:'#14b8a6', rarity:'GOLD_RARE', ovr:84, stats:{ryc:86,zat:84,pre:81,des:81,obr:83,zku:91}, titles:0, wins:10, number:77, helmet:['#38bdf8','#ffffff'], bio:'Desetinásobný vítěz Grand Prix se sérií více než sta postupů do Q3 v řadě.' },
  { id:'gas', wiki:'Pierre_Gasly', name:'Pierre Gasly', code:'GAS', nat:'FRA', era:'Modern', team:'Alpine', teamColor:'#0284c7', rarity:'GOLD_RARE', ovr:84, stats:{ryc:85,zat:84,pre:84,des:85,obr:83,zku:85}, titles:0, wins:1, number:10, helmet:['#1d4ed8','#dc2626'], bio:'Vítěz nezapomenutelné Velké ceny Itálie v Monze 2020 a lídr francouzské stáje Alpine.' },
  { id:'alb', wiki:'Alex_Albon', name:'Alex Albon', code:'ALB', nat:'THA', era:'Modern', team:'Williams', teamColor:'#2563eb', rarity:'GOLD_RARE', ovr:84, stats:{ryc:84,zat:85,pre:85,des:83,obr:86,zku:84}, titles:0, wins:0, number:23, helmet:['#1d4ed8','#f43f5e'], bio:'Opěrný pilíř Williamsu s vynikající obranou na rovinkách a citem pro strategii.' },

  // ==================== SILVER (12 CONTENDERS & RISING ACES) ====================
  { id:'hul', wiki:'Nico_Hülkenberg', name:'Nico Hülkenberg', code:'HUL', nat:'GER', era:'Modern', team:'Sauber', teamColor:'#22c55e', rarity:'SILVER', ovr:83, stats:{ryc:85,zat:83,pre:82,des:84,obr:83,zku:91}, titles:0, wins:0, number:27, helmet:['#22c55e','#111827'], bio:'Zkušený německý kvalifikant, držitel pole position z Interlagosu a šampion Le Mans.' },
  { id:'tsu', wiki:'Yuki_Tsunoda', name:'Yuki Tsunoda', code:'TSU', nat:'JPN', era:'Modern', team:'RB', teamColor:'#3b82f6', rarity:'SILVER', ovr:82, stats:{ryc:83,zat:83,pre:83,des:82,obr:81,zku:81}, titles:0, wins:0, number:22, helmet:['#ffffff','#dc2626'], bio:'Japonský jezdec s bleskovými reflexy v technických pasážích a domácí hvězda Suzuky.' },
  { id:'oco', wiki:'Esteban_Ocon', name:'Esteban Ocon', code:'OCO', nat:'FRA', era:'Modern', team:'Haas', teamColor:'#ef4444', rarity:'SILVER', ovr:82, stats:{ryc:82,zat:82,pre:82,des:84,obr:85,zku:85}, titles:0, wins:1, number:31, helmet:['#dc2626','#111827'], bio:'Vítěz GP Maďarska 2021 proslulý houževnatou obranou a silným výkonem v dešti.' },
  { id:'ant', wiki:'Kimi_Antonelli', name:'Kimi Antonelli', code:'ANT', nat:'ITA', era:'Modern', team:'Mercedes', teamColor:'#14b8a6', rarity:'SILVER', ovr:82, stats:{ryc:85,zat:84,pre:83,des:83,obr:80,zku:74}, titles:0, wins:0, number:12, helmet:['#14b8a6','#1d4ed8'], bio:'Italský generační klenot továrního týmu Mercedes-AMG Petronas.' },
  { id:'had', wiki:'Isack_Hadjar', name:'Isack Hadjar', code:'HAD', nat:'FRA', era:'Modern', team:'RB', teamColor:'#3b82f6', rarity:'SILVER', ovr:81, stats:{ryc:83,zat:82,pre:82,des:80,obr:79,zku:73}, titles:0, wins:0, number:6, helmet:['#1d4ed8','#facc15'], bio:'Dravý francouzský mladík z juniorky Red Bullu s výbušným kvalifikačním potenciálem.' },
  { id:'bea', wiki:'Oliver_Bearman', name:'Oliver Bearman', code:'BEA', nat:'GBR', era:'Modern', team:'Haas', teamColor:'#ef4444', rarity:'SILVER', ovr:80, stats:{ryc:82,zat:81,pre:81,des:80,obr:79,zku:73}, titles:0, wins:0, number:87, helmet:['#1d4ed8','#dc2626'], bio:'Britský talent akademie Ferrari, který bodoval hned při svém debutu v Džiddě.' },
  { id:'law', wiki:'Liam_Lawson', name:'Liam Lawson', code:'LAW', nat:'NZL', era:'Modern', team:'Red Bull', teamColor:'#1d4ed8', rarity:'SILVER', ovr:80, stats:{ryc:81,zat:80,pre:82,des:80,obr:81,zku:75}, titles:0, wins:0, number:30, helmet:['#111827','#f43f5e'], bio:'Novozélandský závodník s nekompromisním nasazením v přímých soubojích.' },
  { id:'mag', wiki:'Kevin_Magnussen', name:'Kevin Magnussen', code:'MAG', nat:'DEN', era:'Modern', team:'Haas', teamColor:'#ef4444', rarity:'SILVER', ovr:80, stats:{ryc:80,zat:79,pre:81,des:79,obr:83,zku:86}, titles:0, wins:0, number:20, helmet:['#dc2626','#ffffff'], bio:'Dánský viking, držitel senzací nabité pole position z Brazílie a mistr prvních kol.' },
  { id:'gro', wiki:'Romain_Grosjean', name:'Romain Grosjean', code:'GRO', nat:'FRA', era:'10s-20s', team:'Haas', teamColor:'#ef4444', rarity:'SILVER', ovr:80, stats:{ryc:82,zat:80,pre:80,des:78,obr:77,zku:86}, titles:0, wins:0, number:8, helmet:['#f97316','#1d4ed8'], bio:'Desetinásobný medailista z pódia F1 s Lotusem a Fénix, jenž vystoupil z plamenů v Bahrajnu.' },
  { id:'str', wiki:'Lance_Stroll', name:'Lance Stroll', code:'STR', nat:'CAN', era:'Modern', team:'Aston Martin', teamColor:'#059669', rarity:'SILVER', ovr:79, stats:{ryc:79,zat:79,pre:79,des:83,obr:78,zku:83}, titles:0, wins:0, number:18, helmet:['#059669','#ffffff'], bio:'Trojnásobný medailista z pódia a držitel mokré pole position v Istanbulu 2020.' },
  { id:'col', wiki:'Franco_Colapinto', name:'Franco Colapinto', code:'COL', nat:'ARG', era:'Modern', team:'Williams', teamColor:'#2563eb', rarity:'SILVER', ovr:79, stats:{ryc:81,zat:80,pre:80,des:78,obr:78,zku:72}, titles:0, wins:0, number:43, helmet:['#38bdf8','#facc15'], bio:'Nová argentinská naděje ve Formuli 1 navazující na odkaz slavných krajanů.' },
  { id:'bor', wiki:'Gabriel_Bortoleto', name:'Gabriel Bortoleto', code:'BOR', nat:'BRA', era:'Modern', team:'Sauber', teamColor:'#22c55e', rarity:'SILVER', ovr:79, stats:{ryc:81,zat:80,pre:80,des:79,obr:78,zku:71}, titles:0, wins:0, number:5, helmet:['#facc15','#16a34a'], bio:'Šampion F3 i F2 v nováčkovských sezónách a návrat Brazílie na startovní rošt F1.' },

  // ==================== BRONZE (8 CHALLENGERS) ====================
  { id:'doo', wiki:'Jack_Doohan', name:'Jack Doohan', code:'DOO', nat:'AUS', era:'Modern', team:'Alpine', teamColor:'#0284c7', rarity:'BRONZE', ovr:77, stats:{ryc:78,zat:77,pre:77,des:76,obr:76,zku:71}, titles:0, wins:0, number:7, helmet:['#38bdf8','#f43f5e'], bio:'Australský jezdec Alpine a syn pětinásobného motocyklového šampiona Micka Doohana.' },
  { id:'zho', wiki:'Zhou_Guanyu', name:'Zhou Guanyu', code:'ZHO', nat:'CHN', era:'Modern', team:'Sauber', teamColor:'#22c55e', rarity:'BRONZE', ovr:77, stats:{ryc:77,zat:77,pre:76,des:77,obr:78,zku:78}, titles:0, wins:0, number:24, helmet:['#d4af37','#dc2626'], bio:'První čínský pilot v dějinách mistrovství světa Formule 1, bodující hned při debutu.' },
  { id:'msc2', wiki:'Mick_Schumacher', name:'Mick Schumacher', code:'MSC', nat:'GER', era:'Modern', team:'Haas', teamColor:'#ef4444', rarity:'BRONZE', ovr:76, stats:{ryc:76,zat:76,pre:76,des:77,obr:75,zku:75}, titles:0, wins:0, number:47, helmet:['#22c55e','#facc15'], bio:'Šampion Formule 2 a pokračovatel nejslavnějšího jména světového motorsportu.' },
  { id:'kob', wiki:'Kamui_Kobayashi', name:'Kamui Kobayashi', code:'KOB', nat:'JPN', era:'10s-20s', team:'Sauber', teamColor:'#22c55e', rarity:'BRONZE', ovr:76, stats:{ryc:77,zat:76,pre:82,des:76,obr:75,zku:79}, titles:0, wins:0, number:10, helmet:['#ffffff','#dc2626'], bio:'Hrdina domácího pódia v Suzuce 2012 s dravými brzdovými manévry ve vlásence.' },
  { id:'sat', wiki:'Takuma_Sato', name:'Takuma Sato', code:'SAT', nat:'JPN', era:'90s-00s', team:'BAR', teamColor:'#f59e0b', rarity:'BRONZE', ovr:76, stats:{ryc:78,zat:75,pre:79,des:75,obr:74,zku:80}, titles:0, wins:0, number:10, helmet:['#ffffff','#2563eb'], bio:'No Attack, No Chance. Medailista z GP USA 2004 a dvojnásobný šampion Indy 500.' },
  { id:'gio', wiki:'Antonio_Giovinazzi', name:'Antonio Giovinazzi', code:'GIO', nat:'ITA', era:'10s-20s', team:'Alfa Romeo', teamColor:'#b91c1c', rarity:'BRONZE', ovr:75, stats:{ryc:76,zat:75,pre:75,des:74,obr:75,zku:77}, titles:0, wins:0, number:99, helmet:['#dc2626','#16a34a'], bio:'Bývalý pilot Alfy Romeo v F1 a vítěz 24h Le Mans s továrním prototypem Ferrari 499P.' },
  { id:'sar', wiki:'Logan_Sargeant', name:'Logan Sargeant', code:'SAR', nat:'USA', era:'Modern', team:'Williams', teamColor:'#2563eb', rarity:'BRONZE', ovr:73, stats:{ryc:74,zat:73,pre:72,des:72,obr:72,zku:72}, titles:0, wins:0, number:2, helmet:['#1d4ed8','#dc2626'], bio:'Americký jezdec Williamsu, který získal mistrovský bod na domácím okruhu COTA v Austinu.' },
  { id:'lat', wiki:'Nicholas_Latifi', name:'Nicholas Latifi', code:'LAT', nat:'CAN', era:'Modern', team:'Williams', teamColor:'#2563eb', rarity:'BRONZE', ovr:72, stats:{ryc:72,zat:72,pre:71,des:73,obr:72,zku:74}, titles:0, wins:0, number:6, helmet:['#dc2626','#ffffff'], bio:'Kanadský pilot Williamsu, který bodoval v chaotické Velké ceně Maďarska 2021.' }
];

const DRIVER_MAP = Object.fromEntries(DRIVERS.map(d => [d.id, d]));

const RARITY_META = {
  ICON: { label: 'ICON', czLabel: 'Ikona F1', color: '#c6a247', sellValue: 24000 },
  HERO: { label: 'HERO', czLabel: 'Hrdina F1', color: '#dc2626', sellValue: 9500 },
  GOLD_RARE: { label: 'GOLD RARE', czLabel: 'Zlatá Rare', color: '#ca8a04', sellValue: 3800 },
  SILVER: { label: 'SILVER', czLabel: 'Stříbrná', color: '#94a3b8', sellValue: 1200 },
  BRONZE: { label: 'BRONZE', czLabel: 'Bronzová', color: '#b45309', sellValue: 450 }
};

/* Crisp Vector Motorsport Flags (works identically on Windows, macOS & Linux — zero broken BR/DE letters!) */
function renderFlagSVG(code, w = 24, h = 16) {
  const flags = {
    BRA: `<rect width="24" height="16" fill="#009b3a"/><polygon points="12,2 22,8 12,14 2,8" fill="#fedf00"/><circle cx="12" cy="8" r="3.4" fill="#002776"/>`,
    GER: `<rect width="24" height="5.34" fill="#111"/><rect y="5.33" width="24" height="5.34" fill="#dd0000"/><rect y="10.66" width="24" height="5.34" fill="#ffce00"/>`,
    ARG: `<rect width="24" height="16" fill="#74acdf"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><circle cx="12" cy="8" r="1.8" fill="#f6b40e"/>`,
    GBR: `<rect width="24" height="16" fill="#012169"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#fff" stroke-width="3"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="#c8102e" stroke-width="1.5"/><path d="M12,0 V16 M0,8 H24" stroke="#fff" stroke-width="5"/><path d="M12,0 V16 M0,8 H24" stroke="#c8102e" stroke-width="3"/>`,
    FRA: `<rect width="8" height="16" fill="#002395"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ed2939"/>`,
    AUT: `<rect width="24" height="5.34" fill="#ed2939"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#ed2939"/>`,
    CAN: `<rect width="24" height="16" fill="#fff"/><rect width="6" height="16" fill="#ff0000"/><rect x="18" width="6" height="16" fill="#ff0000"/><polygon points="12,3.5 13.6,6.8 16,6.8 14,9 14.8,12 12,10.3 9.2,12 10,9 8,6.8 10.4,6.8" fill="#ff0000"/>`,
    FIN: `<rect width="24" height="16" fill="#fff"/><rect x="6.5" width="4" height="16" fill="#003580"/><rect y="6" width="24" height="4" fill="#003580"/>`,
    USA: `<rect width="24" height="16" fill="#b22234"/><path d="M0,2.5 H24 M0,5.5 H24 M0,8.5 H24 M0,11.5 H24 M0,14.5 H24" stroke="#fff" stroke-width="1.3"/><rect width="10.5" height="8.8" fill="#3c3b6e"/>`,
    COL: `<rect width="24" height="8" fill="#fcd116"/><rect y="8" width="24" height="4" fill="#003893"/><rect y="12" width="24" height="4" fill="#ce1126"/>`,
    AUS: `<rect width="24" height="16" fill="#00008b"/><path d="M0,0 L11,7.5 M11,0 L0,7.5" stroke="#fff" stroke-width="1.6"/><path d="M5.5,0 V7.5 M0,3.75 H11" stroke="#fff" stroke-width="2.4"/><path d="M5.5,0 V7.5 M0,3.75 H11" stroke="#c8102e" stroke-width="1.3"/><circle cx="18" cy="4.5" r="1.1" fill="#fff"/><circle cx="20" cy="8" r="1" fill="#fff"/><circle cx="17.5" cy="12" r="1.2" fill="#fff"/><circle cx="6" cy="12" r="1.4" fill="#fff"/>`,
    NED: `<rect width="24" height="5.34" fill="#ae1c28"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#21468b"/>`,
    MON: `<rect width="24" height="8" fill="#ce1126"/><rect y="8" width="24" height="8" fill="#fff"/>`,
    ESP: `<rect width="24" height="16" fill="#aa151b"/><rect y="4" width="24" height="8" fill="#f1bf00"/>`,
    POL: `<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#dc143c"/>`,
    MEX: `<rect width="8" height="16" fill="#006847"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ce1126"/><circle cx="12" cy="8" r="1.7" fill="#85581a"/>`,
    THA: `<rect width="24" height="16" fill="#a51931"/><rect y="2.6" width="24" height="10.8" fill="#f4f5f8"/><rect y="5.2" width="24" height="5.6" fill="#2d2a4a"/>`,
    JPN: `<rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="4.5" fill="#bc002d"/>`,
    ITA: `<rect width="8" height="16" fill="#009246"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ce2b37"/>`,
    NZL: `<rect width="24" height="16" fill="#00247d"/><path d="M0,0 L11,7.5 M11,0 L0,7.5" stroke="#fff" stroke-width="1.5"/><path d="M5.5,0 V7.5 M0,3.75 H11" stroke="#fff" stroke-width="2.2"/><path d="M5.5,0 V7.5 M0,3.75 H11" stroke="#cc142b" stroke-width="1.2"/><circle cx="18" cy="4.5" r="1.1" fill="#cc142b" stroke="#fff" stroke-width="0.4"/><circle cx="18" cy="12" r="1.2" fill="#cc142b" stroke="#fff" stroke-width="0.4"/>`,
    DEN: `<rect width="24" height="16" fill="#c60c30"/><rect x="7" width="3" height="16" fill="#fff"/><rect y="6.5" width="24" height="3" fill="#fff"/>`,
    CHN: `<rect width="24" height="16" fill="#de2910"/><circle cx="5.5" cy="5" r="2.2" fill="#ffde00"/><circle cx="10" cy="2.6" r="0.8" fill="#ffde00"/><circle cx="11.2" cy="4.8" r="0.8" fill="#ffde00"/><circle cx="10" cy="7.2" r="0.8" fill="#ffde00"/>`,
    BHR: `<rect width="24" height="16" fill="#ce1126"/><polygon points="0,0 8,0 11,2 8,4 11,6 8,8 11,10 8,12 11,14 8,16 0,16" fill="#fff"/>`,
    BEL: `<rect width="8" height="16" fill="#111"/><rect x="8" width="8" height="16" fill="#fae042"/><rect x="16" width="8" height="16" fill="#ed2939"/>`,
    SGP: `<rect width="24" height="8" fill="#ef3340"/><rect y="8" width="24" height="8" fill="#fff"/><circle cx="5.5" cy="4" r="2.3" fill="#fff"/><circle cx="6.6" cy="4" r="2.1" fill="#ef3340"/>`,
    UAE: `<rect width="24" height="5.34" fill="#00732f"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#111"/><rect width="6.5" height="16" fill="#ff0000"/>`
  };
  return `<svg width="${w}" height="${h}" viewBox="0 0 24 16" style="display:block;border-radius:2px;box-shadow:0 1px 4px rgba(0,0,0,0.45)">${flags[code] || flags.GBR}</svg>`;
}

const PACKS = [
  {
    id: 'bronze',
    name: 'Challenger Pack',
    czSub: 'Základní skauting',
    price: 3500,
    count: 3,
    img: './assets/images/pack-bronze.png',
    foilBg: 'linear-gradient(155deg, #6b3416 0%, #1c0f08 55%, #9a4b21 100%)',
    accent: '#d97706',
    glow: 'rgba(180, 83, 9, 0.35)',
    rates: { BRONZE: 65, SILVER: 29, GOLD_RARE: 5.5, HERO: 0.5, ICON: 0 },
    desc: '3 karty jezdců. Rozjezd klubu, hledání nováčků a budování skladu duplikátů.'
  },
  {
    id: 'silver',
    name: 'Grand Prix Silver',
    czSub: 'Klubová edice',
    price: 9500,
    count: 3,
    img: './assets/images/pack-silver.png',
    foilBg: 'linear-gradient(155deg, #94a3b8 0%, #1e293b 55%, #cbd5e1 100%)',
    accent: '#cbd5e1',
    glow: 'rgba(148, 163, 184, 0.38)',
    rates: { BRONZE: 12, SILVER: 58, GOLD_RARE: 26, HERO: 3.5, ICON: 0.5 },
    desc: '3 karty s garancí minimálně Stříbrného pilota a reálnou šancí na Gold Rare.'
  },
  {
    id: 'gold',
    name: 'Paddock Gold Rare',
    czSub: 'Oficiální F1 výběr',
    price: 24000,
    count: 3,
    img: './assets/images/pack-gold.png',
    foilBg: 'linear-gradient(155deg, #b88a1e 0%, #1e1706 52%, #e5c158 100%)',
    accent: '#eab308',
    glow: 'rgba(202, 138, 4, 0.45)',
    rates: { BRONZE: 0, SILVER: 22, GOLD_RARE: 66, HERO: 10, ICON: 2 },
    desc: '3 karty s garancí Gold Rare+ hvězdy. Zásadní posílení pro boj o stupně vítězů.'
  },
  {
    id: 'hero',
    name: 'Motorsport Heroes',
    czSub: 'Mistři a kultovní esa',
    price: 58000,
    count: 3,
    img: './assets/images/pack-hero.png',
    foilBg: 'linear-gradient(155deg, #b91c1c 0%, #18080c 52%, #dc2626 100%)',
    accent: '#ef4444',
    glow: 'rgba(220, 38, 38, 0.48)',
    rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 42, HERO: 48, ICON: 10 },
    desc: '3 elitní karty. 100% garantovaný HERO nebo ICON Walkout v tunelu.'
  },
  {
    id: 'icon',
    name: 'GT7 Golden Vault ICON',
    czSub: 'Síň slávy 1950–2026',
    price: 135000,
    count: 1,
    img: './assets/images/pack-icon.png',
    foilBg: 'linear-gradient(155deg, #e5c158 0%, #6b4e11 48%, #100e08 82%, #f5d77f 100%)',
    accent: '#d4af37',
    glow: 'rgba(212, 175, 55, 0.6)',
    rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 0, HERO: 45, ICON: 55 },
    desc: '1 mistrovská karta ze Zlatého trezoru — 55% šance na 92–97 ICON legendu.'
  }
];

const DIFFICULTIES = {
  amateur: { id: 'amateur', name: 'Amateur', peppers: 1, aiBonus: -1.2, aiErs: false, rewardMult: 0.85, desc: 'Mírnější tempo soupeřů pro rozjezd nové stáje.' },
  pro:     { id: 'pro',     name: 'Pro',     peppers: 2, aiBonus: 2.4,  aiErs: true,  rewardMult: 1.25, desc: 'Autentické tempo FIA F1. Soupeři využívají ERS i strategii pneumatik.' },
  legend:  { id: 'legend',  name: 'GT Master', peppers: 3, aiBonus: 5.4, aiErs: true, rewardMult: 1.75, desc: 'Neúprosné mistrovské tempo, agresivní undercuty a trestání chyb.' }
};

const SEASON_CALENDAR = [
  { id:'bahrain', name:'GP Bahrajnu', track:'Sakhir International', nat:'BHR', type:'Vyvážený noční okruh', idealAero:5, idealSusp:6, laps:10, rainChance:0.05, reward:4200, color:'#e10600', pts:[[0.15,0.82],[0.82,0.82],[0.88,0.68],[0.62,0.58],[0.78,0.42],[0.55,0.22],[0.38,0.36],[0.24,0.20],[0.12,0.45]] },
  { id:'imola', name:'GP Emilia Romagna', track:'Autodromo Enzo e Dino Ferrari', nat:'ITA', type:'Technický klasický okruh', idealAero:7, idealSusp:6, laps:10, rainChance:0.25, reward:4800, color:'#10b981', pts:[[0.14,0.72],[0.45,0.78],[0.78,0.72],[0.90,0.50],[0.72,0.32],[0.48,0.22],[0.26,0.34],[0.16,0.52]] },
  { id:'monaco', name:'GP Monaka', track:'Circuit de Monaco', nat:'MON', type:'Maximální přítlak / Ulice', idealAero:10, idealSusp:4, laps:12, rainChance:0.20, reward:6200, color:'#d4af37', pts:[[0.16,0.76],[0.48,0.78],[0.72,0.66],[0.88,0.72],[0.90,0.46],[0.74,0.38],[0.76,0.20],[0.48,0.18],[0.42,0.38],[0.22,0.30],[0.12,0.52]] },
  { id:'silverstone', name:'GP Velké Británie', track:'Silverstone Circuit', nat:'GBR', type:'Rychlé aero pasáže', idealAero:6, idealSusp:7, laps:10, rainChance:0.45, reward:5800, color:'#2563eb', pts:[[0.20,0.82],[0.65,0.82],[0.85,0.68],[0.80,0.45],[0.62,0.48],[0.55,0.26],[0.75,0.18],[0.35,0.16],[0.18,0.34],[0.28,0.55],[0.12,0.68]] },
  { id:'spa', name:'GP Belgie', track:'Spa-Francorchamps', nat:'BEL', type:'Ardeny / Vysoké riziko deště', idealAero:4, idealSusp:4, laps:10, rainChance:0.65, reward:6500, color:'#f59e0b', pts:[[0.16,0.82],[0.45,0.78],[0.78,0.84],[0.90,0.62],[0.72,0.44],[0.82,0.22],[0.52,0.16],[0.32,0.32],[0.22,0.20],[0.12,0.48]] },
  { id:'monza', name:'GP Itálie', track:'Autodromo Nazionale Monza', nat:'ITA', type:'Chrám rychlosti (Nízký přítlak)', idealAero:1, idealSusp:8, laps:10, rainChance:0.10, reward:6800, color:'#dc2626', pts:[[0.14,0.78],[0.86,0.78],[0.91,0.68],[0.85,0.55],[0.62,0.52],[0.54,0.28],[0.38,0.20],[0.20,0.28],[0.15,0.52],[0.10,0.68]] },
  { id:'singapore', name:'GP Singapuru', track:'Marina Bay Street Circuit', nat:'SGP', type:'Noční ulice / Vysoký přítlak', idealAero:9, idealSusp:5, laps:12, rainChance:0.30, reward:7400, color:'#0284c7', pts:[[0.16,0.78],[0.52,0.82],[0.84,0.74],[0.88,0.48],[0.68,0.42],[0.76,0.22],[0.44,0.18],[0.28,0.36],[0.14,0.28],[0.12,0.56]] },
  { id:'suzuka', name:'GP Japonska', track:'Suzuka International', nat:'JPN', type:'Technická osmička', idealAero:8, idealSusp:7, laps:10, rainChance:0.35, reward:8000, color:'#e10600', pts:[[0.14,0.75],[0.45,0.75],[0.62,0.52],[0.86,0.48],[0.90,0.26],[0.68,0.20],[0.50,0.38],[0.32,0.22],[0.12,0.32],[0.24,0.55]] },
  { id:'interlagos', name:'GP Brazílie', track:'Autódromo José Carlos Pace', nat:'BRA', type:'Proměnlivé klima / Převýšení', idealAero:6, idealSusp:5, laps:10, rainChance:0.55, reward:8800, color:'#10b981', pts:[[0.18,0.78],[0.72,0.82],[0.88,0.62],[0.70,0.46],[0.52,0.58],[0.42,0.34],[0.64,0.20],[0.32,0.18],[0.14,0.44]] },
  { id:'abudhabi', name:'GP Abú Zabí', track:'Yas Marina Circuit', nat:'UAE', type:'Velké finále šampionátu', idealAero:5, idealSusp:7, laps:12, rainChance:0.02, reward:13500, color:'#d4af37', pts:[[0.14,0.78],[0.68,0.82],[0.88,0.66],[0.76,0.44],[0.86,0.24],[0.52,0.18],[0.38,0.42],[0.20,0.26],[0.12,0.52]] }
];

const RIVAL_TEAMS = [
  { id:'redbull', name:'Oracle Red Bull Racing', color:'#1d4ed8', carBonus:4.2, drivers:['ver','law'] },
  { id:'ferrari', name:'Scuderia Ferrari HP', color:'#dc2626', carBonus:4.0, drivers:['lec','ham'] },
  { id:'mclaren', name:'McLaren Formula 1', color:'#f97316', carBonus:4.1, drivers:['nor','pia'] },
  { id:'mercedes', name:'Mercedes-AMG Petronas', color:'#14b8a6', carBonus:3.2, drivers:['rus','ant'] },
  { id:'aston', name:'Aston Martin Aramco', color:'#059669', carBonus:1.6, drivers:['alo','str'] },
  { id:'williams', name:'Atlassian Williams Racing', color:'#2563eb', carBonus:0.9, drivers:['sai','alb'] },
  { id:'alpine', name:'BWT Alpine F1 Team', color:'#0284c7', carBonus:0.5, drivers:['gas','doo'] },
  { id:'haas', name:'MoneyGram Haas F1', color:'#ef4444', carBonus:0.3, drivers:['oco','bea'] },
  { id:'rb', name:'Visa Cash App Racing Bulls', color:'#3b82f6', carBonus:0.5, drivers:['tsu','had'] }
];

const LIVERIES = [
  { id:'rosso', name:'Scuderia Rosso Corsa', primary:'#c8102e', secondary:'#facc15', accent:'#111827', wheel:'#facc15' },
  { id:'jps', name:'Lotus Heritage Black & Gold', primary:'#111318', secondary:'#d4af37', accent:'#f5d77f', wheel:'#d4af37' },
  { id:'silver', name:'Silberpfeil AMG', primary:'#cbd5e1', secondary:'#14b8a6', accent:'#0f172a', wheel:'#14b8a6' },
  { id:'papaya', name:'Woking Papaya Carbon', primary:'#f97316', secondary:'#141821', accent:'#38bdf8', wheel:'#f97316' },
  { id:'gtblue', name:'Gran Turismo Racing Blue', primary:'#1e3a8a', secondary:'#e2e8f0', accent:'#e10600', wheel:'#38bdf8' },
  { id:'brg', name:'British Racing Green', primary:'#064e3b', secondary:'#d4af37', accent:'#090d14', wheel:'#a3e635' },
  { id:'weiss', name:'Suzuka Championship White', primary:'#f1f5f9', secondary:'#dc2626', accent:'#111827', wheel:'#dc2626' },
  { id:'navy', name:'Milton Keynes Matte Navy', primary:'#172554', secondary:'#facc15', accent:'#e10600', wheel:'#ef4444' }
];

const TUNING_TIERS = [
  { level: 1, name: 'Club Sports', costMult: 1.0 },
  { level: 2, name: 'Semi-Racing', costMult: 2.4 },
  { level: 3, name: 'Racing', costMult: 5.2 },
  { level: 4, name: 'Extreme FIA', costMult: 10.5 }
];

const TUNING_CATEGORIES = [
  { id:'power', name:'Pohonná jednotka V6 Turbo-Hybrid', code:'ICE / MGU-K', baseCost:4500, desc:'Zvyšuje maximální výkon na rovinkách (+34 HP / úroveň) a zrychluje rekuperaci ERS.' },
  { id:'aero', name:'Aerodynamický paket & Venturiho podlaha', code:'CFD / WIND', baseCost:4500, desc:'Zvyšuje přítlak v rychlých pasážích bez nárůstu odporu vzduchu na rovinkách.' },
  { id:'chassis', name:'Karbonový monokok & keramické brzdy', code:'CHASSIS', baseCost:4000, desc:'Redukce hmotnosti na limit FIA a kratší brzdná dráha při předjíždění.' },
  { id:'tires', name:'Kinematika zavěšení & chlazení pneu', code:'SUSPENSION', baseCost:4000, desc:'Snižuje degradaci směsí Pirelli o 7 % na úroveň a zlepšuje trakci v dešti.' },
  { id:'pitcrew', name:'Pit Wall telemetrie & pneumatické utahováky', code:'PIT CREW', baseCost:3500, desc:'Zkracuje zastávku v boxech z 3.40 s až na špičkových 1.90 s.' }
];

const MENU_BOOKS = [
  { id:'mb1', num:'No. 01', title:'Vstup do Paddocku', desc:'Otevři alespoň 2 balíčky v Brand Central.', rewardText:'3 000 Cr. + 150 XP', credits:3000, xp:150, pack:false, check:(s)=>s.packsOpened >= 2 },
  { id:'mb2', num:'No. 02', title:'Aerodynamický tunel', desc:'Zvyš výkonnostní index monopostu v Tuning Hangáru alespoň na 760 PP.', rewardText:'4 500 Cr. + 200 XP', credits:4500, xp:200, pack:false, check:()=>calculatePP() >= 760 },
  { id:'mb3', num:'No. 03', title:'Dotek historie', desc:'Získej do klubu alespoň 1 kartu kategorie HERO nebo ICON.', rewardText:'6 500 Cr. + 1× Balíček', credits:6500, xp:250, pack:true, check:(s)=>s.owned.some(id=>['HERO','ICON'].includes(DRIVER_MAP[id]?.rarity)) },
  { id:'mb4', num:'No. 04', title:'Šampaňské na pódiu', desc:'Dokonči libovolnou Grand Prix sezóny na stupních vítězů (TOP 3).', rewardText:'8 000 Cr. + 300 XP', credits:8000, xp:300, pack:false, check:(s)=>s.podiums >= 1 },
  { id:'mb5', num:'No. 05', title:'Sběratel F1', desc:'Shromáždi v Muzeu jezdců alespoň 14 unikátních pilotů.', rewardText:'11 000 Cr. + 1× Balíček', credits:11000, xp:350, pack:true, check:(s)=>s.owned.length >= 14 },
  { id:'mb6', num:'No. 06', title:'Koruna šampionátu', desc:'Dokonči kompletní 10závodovou sezónu FIA Formula 1.', rewardText:'22 000 Cr. + 1× Balíček', credits:22000, xp:500, pack:true, check:(s)=>s.season > 1 }
];

/* ==================== 6 CREATIVE 30-MIN ROTATING LIVE EVENTS ==================== */
const LIVE_EVENT_PERIOD_MS = 30 * 60 * 1000; // 30 minutes

const LIVE_EVENTS = [
  {
    id: 'icons_festival',
    artKey: 'icons',
    code: 'EVT-01',
    name: 'ICONS FESTIVAL',
    subtitle: 'Síň slávy Formule 1 · 1950–2026',
    titleFont: "'Cinzel', Georgia, serif",
    accent: '#d4af37',
    pinBg: '#1c1810',
    bonusText: '+30 % Cr. za závod',
    raceCreditMult: 1.30,
    raceXpMult: 1.2,
    poolDesc: 'Zvýšená šance na všech 12 ICON legend (92–97 OVR) a kultovní HERO mistry.',
    poolFilter: (d) => ['ICON', 'HERO', 'GOLD_RARE'].includes(d.rarity),
    pack: {
      id: 'evt_pack_icons',
      artCode: 'ART. 901.001',
      name: 'ICONS Festival Vault',
      price: 68000,
      limit: 2,
      count: 2,
      minRarity: 'HERO',
      rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 22, HERO: 44, ICON: 34 },
      desc: '2 elitní karty z festivalové edice s masivní 34% šancí na ICON Walkout.'
    }
  },
  {
    id: 'fiesta_espanola',
    artKey: 'spanish',
    code: 'EVT-02',
    name: 'FIESTA ESPAÑOLA & LATINA',
    subtitle: 'Španělsko · Brazílie · Argentina · Mexiko · Kolumbie',
    titleFont: "'Playfair Display', Georgia, serif",
    accent: '#dc2626',
    pinBg: '#7f1d1d',
    bonusText: '+25 % Cr. + 1.5× XP',
    raceCreditMult: 1.25,
    raceXpMult: 1.5,
    poolDesc: 'Pouze španělští a hispánští / latinskoameričtí piloti (Alonso, Sainz, Senna, Fangio, Piquet, Pérez, Montoya…).',
    poolFilter: (d) => ['ESP', 'BRA', 'ARG', 'MEX', 'COL'].includes(d.nat),
    pack: {
      id: 'evt_pack_spanish',
      artCode: 'ART. 901.002',
      name: 'Edición Fiesta Pack',
      price: 19500,
      limit: 3,
      count: 3,
      minRarity: 'GOLD_RARE',
      rates: { BRONZE: 0, SILVER: 20, GOLD_RARE: 52, HERO: 20, ICON: 8 },
      desc: '3 karty výhradně z iberského a latinskoamerického poolu včetně Alonsa, Sainze, Senny a Fangia.'
    }
  },
  {
    id: 'british_heritage',
    artKey: 'british',
    code: 'EVT-03',
    name: 'British Racing Heritage',
    subtitle: 'Silverstone · Královská tradice motorsportu',
    titleFont: "'Cormorant Garamond', Georgia, serif",
    accent: '#15803d',
    pinBg: '#064e3b',
    bonusText: '2× XP do GT Café',
    raceCreditMult: 1.15,
    raceXpMult: 2.0,
    poolDesc: 'Pouze britští piloti napříč dekádami (Hamilton, Clark, Stewart, Moss, Mansell, Hunt, Button, Norris, Russell…).',
    poolFilter: (d) => d.nat === 'GBR',
    pack: {
      id: 'evt_pack_british',
      artCode: 'ART. 901.003',
      name: 'Silverstone Heritage Pack',
      price: 22000,
      limit: 3,
      count: 3,
      minRarity: 'GOLD_RARE',
      rates: { BRONZE: 0, SILVER: 15, GOLD_RARE: 48, HERO: 27, ICON: 10 },
      desc: '3 čistě britské karty. Ideální cesta ke 100% národnostní chemii v Garáži.'
    }
  },
  {
    id: 'tifosi_rosso',
    artKey: 'tifosi',
    code: 'EVT-04',
    name: 'TIFOSI ROSSO CORSA',
    subtitle: 'Maranello & Monza · Rudá vášeň Itálie',
    titleFont: "'Oswald', sans-serif",
    accent: '#e10600',
    pinBg: '#991b1b',
    bonusText: '+35 % Cr. za závod',
    raceCreditMult: 1.35,
    raceXpMult: 1.1,
    poolDesc: 'Pouze legendy Ferrari a italští piloti (Schumacher, Lauda, Villeneuve, Räikkönen, Leclerc, Massa, Barrichello, Antonelli…).',
    poolFilter: (d) => d.team === 'Ferrari' || d.nat === 'ITA',
    pack: {
      id: 'evt_pack_tifosi',
      artCode: 'ART. 901.004',
      name: 'Scuderia Tifosi Edition',
      price: 28000,
      limit: 2,
      count: 2,
      minRarity: 'GOLD_RARE',
      rates: { BRONZE: 0, SILVER: 10, GOLD_RARE: 42, HERO: 32, ICON: 16 },
      desc: '2 karty ze stáje Ferrari a italského poolu s vysokou šancí na Schumachera, Laudu nebo Leclerca.'
    }
  },
  {
    id: 'rain_masters',
    artKey: 'rain',
    code: 'EVT-05',
    name: 'MONSOON RAIN MASTERS',
    subtitle: 'Noční liják · Mistři mokrého asfaltu',
    titleFont: "'Space Grotesk', sans-serif",
    accent: '#0284c7',
    pinBg: '#0c4a6e',
    bonusText: '+20 % Cr. + 1.5× XP',
    raceCreditMult: 1.20,
    raceXpMult: 1.5,
    poolDesc: 'Výhradně jezdci s hodnocením jízdy na mokru DÉŠ 88+ (Senna, Schumacher, Verstappen, Hamilton, Button, Stewart, Alonso…).',
    poolFilter: (d) => d.stats && d.stats.des >= 88,
    pack: {
      id: 'evt_pack_rain',
      artCode: 'ART. 901.005',
      name: 'Monsoon Wet-Track Pack',
      price: 32000,
      limit: 2,
      count: 2,
      minRarity: 'GOLD_RARE',
      rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 46, HERO: 36, ICON: 18 },
      desc: '2 karty mistrů deště (všichni s DÉŠ 88–99) — žádný Bronze ani Silver.'
    }
  },
  {
    id: 'nextgen_academy',
    artKey: 'nextgen',
    code: 'EVT-06',
    name: 'NEXT-GEN ACADEMY',
    subtitle: 'Moderní generace F1 · 2024–2026',
    titleFont: "'Orbitron', sans-serif",
    accent: '#0058a3',
    pinBg: '#0058a3',
    bonusText: '2× XP pro Evoluce & Café',
    raceCreditMult: 1.15,
    raceXpMult: 2.0,
    poolDesc: 'Pouze moderní piloti současného roštu (Verstappen, Leclerc, Norris, Piastri, Russell, Antonelli, Bearman, Hadjar, Colapinto…).',
    poolFilter: (d) => d.era === 'Modern',
    pack: {
      id: 'evt_pack_nextgen',
      artCode: 'ART. 901.006',
      name: 'Next-Gen Studio Pack',
      price: 12500,
      limit: 3,
      count: 3,
      minRarity: 'SILVER',
      rates: { BRONZE: 10, SILVER: 44, GOLD_RARE: 46, HERO: 0, ICON: 0 },
      desc: '3 moderní piloti s velkou šancí na Gold Rare (Verstappen, Leclerc, Norris, Piastri) i talenty do EVO Labu.'
    }
  }
];

/* ==================== SQUAD BUILDING CHALLENGES (SBC) ==================== */
const SBC_CHALLENGES = [
  {
    id: 'sbc_bronze_up',
    code: 'SBC-01',
    name: 'Bronzový Upgrade',
    category: 'Opakovatelné',
    repeatable: true,
    slots: 3,
    minAvgOvr: 72,
    ruleType: 'any',
    ruleText: '3 libovolné karty (min. průměr 72 OVR)',
    rewardType: 'pack',
    rewardLabel: '2× Stříbrný+ Balíček',
    rewardPack: { id: 'sbc_silver', name: 'SBC Stříbrný+ Balíček', count: 2, img: 'silver', accent: '#94a3b8', glow: 'rgba(148,163,184,0.45)', minRarity: 'SILVER', rates: { BRONZE: 0, SILVER: 64, GOLD_RARE: 31, HERO: 4.5, ICON: 0.5 } }
  },
  {
    id: 'sbc_83_pick',
    code: 'SBC-02',
    name: '83+ Player Pick (1 ze 3)',
    category: 'Opakovatelné',
    repeatable: true,
    slots: 3,
    minAvgOvr: 78,
    ruleType: 'any',
    ruleText: '3 karty s průměrným hodnocením min. 78 OVR',
    rewardType: 'pick',
    rewardLabel: 'Výběr 1 ze 3 (83+ OVR)',
    pickRates: { BRONZE: 0, SILVER: 14, GOLD_RARE: 64, HERO: 18, ICON: 4 },
    pickMinOvr: 83
  },
  {
    id: 'sbc_era_link',
    code: 'SBC-03',
    name: 'Synergie Éry & Národa',
    category: 'Týmová výzva',
    repeatable: true,
    slots: 2,
    minAvgOvr: 80,
    ruleType: 'same_era_or_nat',
    ruleText: '2 karty ze stejné éry NEBO stejné národnosti (průměr 80+)',
    rewardType: 'pack',
    rewardLabel: 'Paddock Gold Rare (2×)',
    rewardPack: { id: 'sbc_gold', name: 'SBC Gold Rare Balíček', count: 2, img: 'gold', accent: '#eab308', glow: 'rgba(234,179,8,0.45)', minRarity: 'GOLD_RARE', rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 74, HERO: 21, ICON: 5 } }
  },
  {
    id: 'sbc_hero_pack',
    code: 'SBC-04',
    name: 'Motorsport HERO Upgrade',
    category: 'Elitní SBC',
    repeatable: true,
    slots: 4,
    minAvgOvr: 84,
    ruleType: 'any',
    ruleText: '4 karty s průměrem min. 84 OVR',
    rewardType: 'pack',
    rewardLabel: 'Garantovaný HERO / ICON',
    rewardPack: { id: 'sbc_hero', name: 'SBC HERO / ICON Pack', count: 1, img: 'hero', accent: '#dc2626', glow: 'rgba(220,38,38,0.52)', minRarity: 'HERO', rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 0, HERO: 80, ICON: 20 } }
  },
  {
    id: 'sbc_icon_vault',
    code: 'SBC-05',
    name: 'Síň slávy ICON SBC',
    category: 'Mistrovská výzva',
    repeatable: false,
    slots: 5,
    minAvgOvr: 87,
    ruleType: 'any',
    ruleText: '5 elitních karet s průměrem min. 87 OVR',
    rewardType: 'pack',
    rewardLabel: '100% ICON Walkout (92–97)',
    rewardPack: { id: 'sbc_icon', name: 'SBC ICON Trezor', count: 1, img: 'icon', accent: '#d4af37', glow: 'rgba(212,175,55,0.65)', minRarity: 'ICON', rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 0, HERO: 0, ICON: 100 } }
  }
];

/* ==================== DRIVER EVOLUTIONS (EVO LAB) ==================== */
const EVOLUTIONS = [
  {
    id: 'evo_future_star',
    code: 'EVO-01',
    name: 'Future Star Academy',
    cost: 0,
    maxBaseOvr: 82,
    racesRequired: 2,
    ovrBoost: 5,
    statBoost: { ryc: 6, zat: 5, pre: 5, des: 4, obr: 5, zku: 6 },
    desc: 'Zdarma vylepši mladý talent nebo bronzového/stříbrného jezdce (max 82 OVR) o +5 OVR po odjetí 2 závodů.'
  },
  {
    id: 'evo_rain_master',
    code: 'EVO-02',
    name: 'Monako Rain Master Lab',
    cost: 4000,
    maxBaseOvr: 86,
    racesRequired: 2,
    ovrBoost: 4,
    statBoost: { ryc: 3, zat: 5, pre: 4, des: 9, obr: 4, zku: 4 },
    desc: 'Specializovaný trénink na mokru (+9 DÉŠ, +4 OVR) pro jezdce do 86 OVR. Vyžaduje 2 závody v sestavě.'
  },
  {
    id: 'evo_quali_beast',
    code: 'EVO-03',
    name: 'Pole Position Specialist',
    cost: 7500,
    maxBaseOvr: 89,
    racesRequired: 3,
    ovrBoost: 3,
    statBoost: { ryc: 6, zat: 4, pre: 4, des: 2, obr: 3, zku: 3 },
    desc: 'Posuň špičkového Gold Rare pilota (max 89 OVR) na úroveň šampionů (+6 RYC, +3 OVR) po 3 závodech.'
  }
];

/* ==================== GT CAFÉ COLLECTOR LEVEL GIFTS (20 LEVELS) ==================== */
const CAFE_LEVEL_REWARDS = [
  { level: 2,  title: 'Uvítací grant',          label: '3 500 Cr.',               type: 'credits', amount: 3500 },
  { level: 3,  title: 'Skauting balíček',       label: 'Challenger Pack',         type: 'pack',    packId: 'bronze' },
  { level: 4,  title: 'Klubový příspěvek',      label: '5 500 Cr.',               type: 'credits', amount: 5500 },
  { level: 5,  title: 'Stříbrná edice',         label: 'Grand Prix Silver',       type: 'pack',    packId: 'silver' },
  { level: 6,  title: 'Výběr šéfinženýra',      label: '83+ Player Pick (1/3)',   type: 'pick',    minOvr: 83 },
  { level: 7,  title: 'Sponzorská prémie',      label: '8 500 Cr.',               type: 'credits', amount: 8500 },
  { level: 8,  title: 'Zlatý výběr Paddocku',   label: 'Paddock Gold Rare',       type: 'pack',    packId: 'gold' },
  { level: 9,  title: 'Mistrovský grant FIA',   label: '12 000 Cr.',              type: 'credits', amount: 12000 },
  { level: 10, title: 'Elitní skauting',        label: '85+ Player Pick (1/3)',   type: 'pick',    minOvr: 85 },
  { level: 11, title: 'Vývojový rozpočet',      label: '15 000 Cr.',              type: 'credits', amount: 15000 },
  { level: 12, title: 'Edice šampionů',         label: 'Paddock Gold Rare',       type: 'pack',    packId: 'gold' },
  { level: 13, title: 'Hvězdný výběr',          label: '87+ Player Pick (1/3)',   type: 'pick',    minOvr: 87 },
  { level: 14, title: 'Prémie Scuderie',        label: '20 000 Cr.',              type: 'credits', amount: 20000 },
  { level: 15, title: 'Dar kurátora GT Café',   label: 'Motorsport HERO Pack',    type: 'pack',    packId: 'hero' },
  { level: 16, title: 'Rozpočet továrního týmu',label: '25 000 Cr.',              type: 'credits', amount: 25000 },
  { level: 17, title: 'Výběr mistrů světa',     label: '88+ Player Pick (1/3)',   type: 'pick',    minOvr: 88 },
  { level: 18, title: 'Kultovní edice',         label: 'Motorsport HERO Pack',    type: 'pack',    packId: 'hero' },
  { level: 19, title: 'Zlatá rezerva FIA',      label: '35 000 Cr.',              type: 'credits', amount: 35000 },
  { level: 20, title: 'Královský výběr legend', label: '90+ Player Pick (1/3)',   type: 'pick',    minOvr: 90 },
  { level: 21, title: 'Poklad Síně slávy',      label: 'GT7 Golden Vault ICON',   type: 'pack',    packId: 'icon' }
];

/* ==================== PERSISTENT STATE WITH FULL DUPLICATE INVENTORY ==================== */
const SAVE_KEY = 'f1_ut_gt7_masterpiece_v4';
const LEGACY_SAVE_KEY = 'f1_ut_gt7_masterpiece_v3';

function createFreshSeasonState() {
  const wdc = {};
  const wcc = { player: 0 };
  RIVAL_TEAMS.forEach(t => {
    wcc[t.id] = 0;
    t.drivers.forEach(dId => { wdc[dId] = 0; });
  });
  return { round: 0, results: [], wdc, wcc };
}

const DEFAULT_STATE = {
  teamName: 'Scuderia Praha GT',
  livery: 'rosso',
  difficulty: 'pro',
  godMode: false,
  forcedEventId: null,
  credits: 4500,
  xp: 120,
  freePacks: 1,
  dailyClaimedDate: '',
  owned: ['msc2', 'sar'],
  duplicates: {},
  lineup: ['msc2', 'sar'],
  tuning: { power: 0, aero: 0, chassis: 0, tires: 0, pitcrew: 0 },
  setup: { aero: 5, susp: 6, ers: 5 },
  season: 1,
  seasonData: createFreshSeasonState(),
  packsOpened: 0,
  podiums: 0,
  racesCompleted: 0,
  claimedBooks: [],
  promoBought: {},      // { [`${windowId}_${promoId}`]: count }
  sbcCompleted: {},     // { [sbcId]: count }
  evoUpgrades: {},      // { [driverId]: { ovrAdd, statsAdd, evoName } }
  activeEvo: null,      // { evoId, driverId, progress, required }
  passClaimed: []       // [1, 2, ...]
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const p = JSON.parse(raw);
    const merged = {
      ...structuredClone(DEFAULT_STATE),
      ...p,
      difficulty: DIFFICULTIES[p.difficulty] ? p.difficulty : 'pro',
      duplicates: { ...(p.duplicates || {}) },
      promoBought: { ...(p.promoBought || {}) },
      sbcCompleted: { ...(p.sbcCompleted || {}) },
      evoUpgrades: { ...(p.evoUpgrades || {}) },
      passClaimed: Array.isArray(p.passClaimed) ? [...p.passClaimed] : [],
      tuning: { ...DEFAULT_STATE.tuning, ...(p.tuning || {}) },
      setup: { ...DEFAULT_STATE.setup, ...(p.setup || {}) },
      seasonData: p.seasonData || createFreshSeasonState()
    };
    merged.owned = Array.from(new Set(merged.owned.filter(id => DRIVER_MAP[id])));
    if (merged.owned.length < 2) {
      ['msc2', 'sar'].forEach(id => { if (!merged.owned.includes(id)) merged.owned.push(id); });
    }
    if (!merged.owned.includes(merged.lineup[0])) merged.lineup[0] = merged.owned[0];
    if (!merged.owned.includes(merged.lineup[1]) || merged.lineup[1] === merged.lineup[0]) {
      merged.lineup[1] = merged.owned.find(id => id !== merged.lineup[0]) || merged.owned[0];
    }
    return merged;
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

/* Returns driver object with any permanent Evolution upgrades applied */
function getEffectiveDriver(id) {
  const base = DRIVER_MAP[id];
  if (!base) return null;
  const evo = state && state.evoUpgrades && state.evoUpgrades[id];
  if (!evo) return base;
  const stats = {};
  for (const k of Object.keys(base.stats)) {
    stats[k] = Math.min(99, base.stats[k] + (evo.statsAdd?.[k] || 0));
  }
  return {
    ...base,
    ovr: Math.min(99, base.ovr + (evo.ovrAdd || 0)),
    stats,
    isEvo: true,
    evoName: evo.evoName || 'EVO'
  };
}

function saveState() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  if (typeof updateHUD === 'function') updateHUD();
}

function addXP(amount) {
  state.xp += amount;
  saveState();
}

function getCollectorLevel() {
  const lv = Math.floor(state.xp / 250) + 1;
  const pct = Math.round(((state.xp % 250) / 250) * 100);
  return { lv, pct };
}

function calculatePP() {
  const t = state.tuning;
  const totalLv = t.power + t.aero + t.chassis + t.tires + t.pitcrew;
  return Math.min(995, 700 + totalLv * 14.75);
}

function getLivery() {
  return LIVERIES.find(l => l.id === state.livery) || LIVERIES[0];
}

function getDuplicateStats() {
  let totalCount = 0;
  let totalValue = 0;
  const entries = [];
  for (const [id, count] of Object.entries(state.duplicates || {})) {
    const d = DRIVER_MAP[id];
    if (d && count > 0) {
      const unitVal = RARITY_META[d.rarity].sellValue;
      totalCount += count;
      totalValue += unitVal * count;
      entries.push({ driver: d, count, unitVal, stackVal: unitVal * count });
    }
  }
  entries.sort((a, b) => b.driver.ovr - a.driver.ovr);
  return { totalCount, totalValue, entries };
}

function calculateSquad() {
  const d1 = getEffectiveDriver(state.lineup[0]) || DRIVERS[0];
  const d2 = getEffectiveDriver(state.lineup[1]) || DRIVERS[1];
  let chem = 0;
  const links = [];
  if (d1.team === d2.team) { chem += 35; links.push(`Stejná stáj (${d1.team})`); }
  if (d1.nat === d2.nat) { chem += 30; links.push(`Stejná národnost (${d1.nat})`); }
  if (d1.era === d2.era) { chem += 20; links.push(`Stejná éra (${d1.era})`); }
  if (d1.rarity === 'ICON' || d2.rarity === 'ICON') { chem += 35; links.push('ICON synergie (+35)'); }
  chem = Math.min(100, chem);
  const ovrBonus = Math.round(chem / 20);
  const teamOvr = Math.min(99, Math.round((d1.ovr + d2.ovr) / 2) + ovrBonus);
  return { d1, d2, chem, ovrBonus, teamOvr, links };
}
