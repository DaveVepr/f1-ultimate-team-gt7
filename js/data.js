/* ==========================================================================
   F1 ULTIMATE TEAM — GT7 MASTERPIECE EDITION
   1. Complete 200-Driver Database (1950–2026), National SVG Flags, Seasons,
      Balanced Packs, Liveries, Tuning Shop & Persistent Inventory/Duplicate State
   ========================================================================== */

const DRIVERS = [
  // ==================== ICON ====================
  {"id": "sen", "wiki": "Ayrton_Senna", "name": "Ayrton Senna", "code": "SEN", "nat": "BRA", "era": "80s-90s", "team": "McLaren", "teamColor": "#f97316", "rarity": "ICON", "ovr": 97, "stats": {"ryc": 99, "zat": 98, "pre": 97, "des": 99, "obr": 93, "zku": 95}, "titles": 3, "wins": 41, "number": 12, "helmet": ["#facc15", "#16a34a"], "bio": "Mistr kvalifikací a absolutní král deště z Brazílie. Jeho průjezdy Monakem patří k nesmrtelným momentům motorsportu."},
  {"id": "msc", "wiki": "Michael_Schumacher", "name": "Michael Schumacher", "code": "MSC", "nat": "GER", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "ICON", "ovr": 97, "stats": {"ryc": 97, "zat": 97, "pre": 95, "des": 99, "obr": 96, "zku": 99}, "titles": 7, "wins": 91, "number": 1, "helmet": ["#dc2626", "#facc15"], "bio": "Sedminásobný mistr světa, který se Scuderií Ferrari vybudoval nejdominantnější dynastii v dějinách Formule 1."},
  {"id": "fan", "wiki": "Juan_Manuel_Fangio", "name": "Juan Manuel Fangio", "code": "FAN", "nat": "ARG", "era": "50s-60s", "team": "Maserati", "teamColor": "#b91c1c", "rarity": "ICON", "ovr": 96, "stats": {"ryc": 96, "zat": 96, "pre": 95, "des": 95, "obr": 94, "zku": 99}, "titles": 5, "wins": 24, "number": 2, "helmet": ["#92400e", "#fde68a"], "bio": "El Maestro. Pětinásobný šampion padesátých let se čtyřmi různými konstruktéry a nejvyšším procentem výher v historii."},
  {"id": "ham", "wiki": "Lewis_Hamilton", "name": "Lewis Hamilton", "code": "HAM", "nat": "GBR", "era": "10s-20s", "team": "Mercedes", "teamColor": "#14b8a6", "rarity": "ICON", "ovr": 96, "stats": {"ryc": 96, "zat": 96, "pre": 95, "des": 97, "obr": 95, "zku": 99}, "titles": 7, "wins": 105, "number": 44, "helmet": ["#d4af37", "#1e1b4b"], "bio": "Absolutní rekordman v počtu vítězství v Grand Prix i pole positions, sedminásobný mistr světa Formule 1."},
  {"id": "pro", "wiki": "Alain_Prost", "name": "Alain Prost", "code": "PRO", "nat": "FRA", "era": "80s-90s", "team": "McLaren", "teamColor": "#f97316", "rarity": "ICON", "ovr": 95, "stats": {"ryc": 94, "zat": 96, "pre": 94, "des": 91, "obr": 96, "zku": 98}, "titles": 4, "wins": 51, "number": 2, "helmet": ["#ffffff", "#2563eb"], "bio": "Profesor. Čtyřnásobný mistr světa proslulý chirurgicky přesnou stopou, prací s technikou a taktickou genialitou."},
  {"id": "cla", "wiki": "Jim_Clark", "name": "Jim Clark", "code": "CLA", "nat": "GBR", "era": "50s-60s", "team": "Lotus", "teamColor": "#15803d", "rarity": "ICON", "ovr": 95, "stats": {"ryc": 98, "zat": 96, "pre": 94, "des": 95, "obr": 93, "zku": 93}, "titles": 2, "wins": 25, "number": 5, "helmet": ["#1e3a8a", "#ffffff"], "bio": "Čistý přírodní talent ze Skotska, dvojnásobný mistr světa F1 a vítěz Indy 500 v barvách legendárního Lotusu."},
  {"id": "asc", "wiki": "Alberto_Ascari", "name": "Alberto Ascari", "code": "ASC", "nat": "ITA", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "ICON", "ovr": 94, "stats": {"ryc": 95, "zat": 95, "pre": 93, "des": 91, "obr": 93, "zku": 96}, "titles": 2, "wins": 13, "number": 1, "helmet": ["#38bdf8", "#ffffff"], "bio": "První dvojnásobný šampion s Ferrari a držitel série devíti vítězných závodů Grand Prix v řadě."},
  {"id": "lau", "wiki": "Niki_Lauda", "name": "Niki Lauda", "code": "LAU", "nat": "AUT", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "ICON", "ovr": 94, "stats": {"ryc": 93, "zat": 95, "pre": 92, "des": 91, "obr": 95, "zku": 98}, "titles": 3, "wins": 25, "number": 12, "helmet": ["#dc2626", "#ffffff"], "bio": "Trojnásobný šampion s Ferrari a McLarenem, ztělesnění analytické přesnosti a nezlomné lidské vůle."},
  {"id": "ste", "wiki": "Jackie_Stewart", "name": "Jackie Stewart", "code": "STE", "nat": "GBR", "era": "50s-60s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "ICON", "ovr": 94, "stats": {"ryc": 94, "zat": 95, "pre": 93, "des": 96, "obr": 94, "zku": 96}, "titles": 3, "wins": 27, "number": 3, "helmet": ["#ffffff", "#166534"], "bio": "Létající Skot, trojnásobný mistr světa a muž, který zásadně proměnil bezpečnost moderních okruhů."},
  {"id": "bra", "wiki": "Jack_Brabham", "name": "Jack Brabham", "code": "BRA", "nat": "AUS", "era": "50s-60s", "team": "Brabham", "teamColor": "#065f46", "rarity": "ICON", "ovr": 93, "stats": {"ryc": 92, "zat": 93, "pre": 91, "des": 90, "obr": 94, "zku": 98}, "titles": 3, "wins": 14, "number": 8, "helmet": ["#111827", "#facc15"], "bio": "Jediný jezdec historie, který vybojoval titul mistra světa Formule 1 ve voze vlastní konstrukce."},
  {"id": "vet", "wiki": "Sebastian_Vettel", "name": "Sebastian Vettel", "code": "VET", "nat": "GER", "era": "10s-20s", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "ICON", "ovr": 93, "stats": {"ryc": 95, "zat": 94, "pre": 92, "des": 94, "obr": 92, "zku": 97}, "titles": 4, "wins": 53, "number": 5, "helmet": ["#ffffff", "#dc2626"], "bio": "Nejmladší mistr světa historie a čtyřnásobný šampion éry atmosférických osmiválců s Red Bull Racing."},
  {"id": "mos", "wiki": "Stirling_Moss", "name": "Stirling Moss", "code": "MOS", "nat": "GBR", "era": "50s-60s", "team": "Mercedes", "teamColor": "#94a3b8", "rarity": "ICON", "ovr": 92, "stats": {"ryc": 94, "zat": 93, "pre": 93, "des": 92, "obr": 91, "zku": 94}, "titles": 0, "wins": 16, "number": 7, "helmet": ["#ffffff", "#1e293b"], "bio": "Rytíř motorsportu a nejuznávanější jezdec historie, kterému čtyřikrát těsně unikla koruna mistra světa."},
  {"id": "gvi", "wiki": "Gilles_Villeneuve", "name": "Gilles Villeneuve", "code": "VIL", "nat": "CAN", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "ICON", "ovr": 92, "stats": {"ryc": 96, "zat": 94, "pre": 96, "des": 95, "obr": 90, "zku": 88}, "titles": 0, "wins": 6, "number": 27, "helmet": ["#111827", "#dc2626"], "bio": "Miláček Enza Ferrariho i Tifosi, jenž krotitelstvím přeplňovaných monopostů definoval čistou odvahu."},
  {"id": "hak", "wiki": "Mika_Häkkinen", "name": "Mika Häkkinen", "code": "HAK", "nat": "FIN", "era": "90s-00s", "team": "McLaren", "teamColor": "#f97316", "rarity": "ICON", "ovr": 92, "stats": {"ryc": 95, "zat": 93, "pre": 94, "des": 90, "obr": 91, "zku": 93}, "titles": 2, "wins": 20, "number": 1, "helmet": ["#ffffff", "#2563eb"], "bio": "Létající Fin, dvojnásobný mistr světa a aktér nejslavnějšího předjetí ve Spa-Francorchamps 2000."},
  {"id": "ghi", "wiki": "Graham_Hill", "name": "Graham Hill", "code": "HIL", "nat": "GBR", "era": "50s-60s", "team": "Lotus", "teamColor": "#15803d", "rarity": "ICON", "ovr": 92, "stats": {"ryc": 91, "zat": 93, "pre": 91, "des": 93, "obr": 92, "zku": 96}, "titles": 2, "wins": 14, "number": 10, "helmet": ["#1e3a8a", "#ffffff"], "bio": "Mr. Monaco. Jediný držitel trojité koruny motorsportu (F1 Monaco, Indy 500, 24h Le Mans)."},
  {"id": "rin", "wiki": "Jochen_Rindt", "name": "Jochen Rindt", "code": "RIN", "nat": "AUT", "era": "50s-60s", "team": "Lotus", "teamColor": "#15803d", "rarity": "ICON", "ovr": 92, "stats": {"ryc": 95, "zat": 93, "pre": 94, "des": 89, "obr": 90, "zku": 89}, "titles": 1, "wins": 6, "number": 2, "helmet": ["#dc2626", "#ffffff"], "bio": "Jeden z nejrychlejších jezdců přelomu šedesátých a sedmdesátých let a šampion sezóny 1970 s Lotusem 72."},
  {"id": "far", "wiki": "Giuseppe_Farina", "name": "Nino Farina", "code": "FAR", "nat": "ITA", "era": "50s-60s", "team": "Alfa Romeo", "teamColor": "#991b1b", "rarity": "ICON", "ovr": 92, "stats": {"ryc": 92, "zat": 92, "pre": 91, "des": 89, "obr": 91, "zku": 95}, "titles": 1, "wins": 5, "number": 2, "helmet": ["#78350f", "#ffffff"], "bio": "Historicky úplně první mistr světa Formule 1 (1950) v kokpitu legendární Alfy Romeo 158 Alfetta."},
  // ==================== HERO ====================
  {"id": "man", "wiki": "Nigel_Mansell", "name": "Nigel Mansell", "code": "MAN", "nat": "GBR", "era": "80s-90s", "team": "Williams", "teamColor": "#2563eb", "rarity": "HERO", "ovr": 91, "stats": {"ryc": 93, "zat": 91, "pre": 95, "des": 90, "obr": 90, "zku": 93}, "titles": 1, "wins": 31, "number": 5, "helmet": ["#dc2626", "#1d4ed8"], "bio": "Il Leone. Mistr světa 1992 s aktivním Williamsem FW14B a symbol nekompromisních soubojů kolo na kolo."},
  {"id": "rai", "wiki": "Kimi_Räikkönen", "name": "Kimi Räikkönen", "code": "RAI", "nat": "FIN", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 90, "stats": {"ryc": 93, "zat": 92, "pre": 91, "des": 89, "obr": 91, "zku": 96}, "titles": 1, "wins": 21, "number": 7, "helmet": ["#dc2626", "#ffffff"], "bio": "Iceman. Šampion sezóny 2007 s Ferrari, proslulý bleskovou přirozenou rychlostí a ledovým klidem."},
  {"id": "piq", "wiki": "Nelson_Piquet", "name": "Nelson Piquet", "code": "PIQ", "nat": "BRA", "era": "70s-80s", "team": "Brabham", "teamColor": "#0284c7", "rarity": "HERO", "ovr": 90, "stats": {"ryc": 91, "zat": 91, "pre": 90, "des": 89, "obr": 91, "zku": 94}, "titles": 3, "wins": 23, "number": 5, "helmet": ["#ffffff", "#dc2626"], "bio": "Trojnásobný brazilský mistr světa a brilantní inženýrský vývojář turbo éry osmdesátých let."},
  {"id": "fit", "wiki": "Emerson_Fittipaldi", "name": "Emerson Fittipaldi", "code": "FIT", "nat": "BRA", "era": "70s-80s", "team": "Lotus", "teamColor": "#15803d", "rarity": "HERO", "ovr": 90, "stats": {"ryc": 90, "zat": 91, "pre": 90, "des": 89, "obr": 90, "zku": 94}, "titles": 2, "wins": 14, "number": 1, "helmet": ["#111827", "#f97316"], "bio": "První brazilský mistr světa F1, který otevřel cestu celé generaci jihoamerických šampionů."},
  {"id": "sur", "wiki": "John_Surtees", "name": "John Surtees", "code": "SUR", "nat": "GBR", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 90, "stats": {"ryc": 90, "zat": 91, "pre": 89, "des": 90, "obr": 90, "zku": 94}, "titles": 1, "wins": 6, "number": 7, "helmet": ["#ffffff", "#2563eb"], "bio": "Big John. Jediný mistr světa na dvou i čtyřech kolech (MotoGP i Formule 1 1964 s Ferrari)."},
  {"id": "hun", "wiki": "James_Hunt", "name": "James Hunt", "code": "HUN", "nat": "GBR", "era": "70s-80s", "team": "McLaren", "teamColor": "#f97316", "rarity": "HERO", "ovr": 89, "stats": {"ryc": 92, "zat": 89, "pre": 91, "des": 88, "obr": 86, "zku": 88}, "titles": 1, "wins": 10, "number": 11, "helmet": ["#111827", "#dc2626"], "bio": "Charismatický šampion dramatického finále ve Fudži 1976 a nezapomenutelný rival Nikiho Laudy."},
  {"id": "and", "wiki": "Mario_Andretti", "name": "Mario Andretti", "code": "AND", "nat": "USA", "era": "70s-80s", "team": "Lotus", "teamColor": "#15803d", "rarity": "HERO", "ovr": 89, "stats": {"ryc": 90, "zat": 90, "pre": 90, "des": 87, "obr": 88, "zku": 93}, "titles": 1, "wins": 12, "number": 5, "helmet": ["#e2e8f0", "#dc2626"], "bio": "Americká ikona světového motorsportu a mistr světa 1978 v revolučním přísavném Lotusu 79."},
  {"id": "ros", "wiki": "Nico_Rosberg", "name": "Nico Rosberg", "code": "ROS", "nat": "GER", "era": "10s-20s", "team": "Mercedes", "teamColor": "#14b8a6", "rarity": "HERO", "ovr": 89, "stats": {"ryc": 91, "zat": 90, "pre": 88, "des": 88, "obr": 90, "zku": 92}, "titles": 1, "wins": 23, "number": 6, "helmet": ["#111827", "#14b8a6"], "bio": "Mistr světa 2016, který v přímém souboji porazil Lewise Hamiltona a na vrcholu ukončil kariéru."},
  {"id": "jon", "wiki": "Alan_Jones_(racing_driver)", "name": "Alan Jones", "code": "JON", "nat": "AUS", "era": "70s-80s", "team": "Williams", "teamColor": "#2563eb", "rarity": "HERO", "ovr": 89, "stats": {"ryc": 89, "zat": 90, "pre": 90, "des": 86, "obr": 89, "zku": 92}, "titles": 1, "wins": 12, "number": 27, "helmet": ["#ffffff", "#166534"], "bio": "První šampion týmu Williams (1980), tvrdý bojovník a ikona australského motorsportu."},
  {"id": "sch", "wiki": "Jody_Scheckter", "name": "Jody Scheckter", "code": "SCH", "nat": "RSA", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 89, "stats": {"ryc": 88, "zat": 90, "pre": 88, "des": 89, "obr": 90, "zku": 92}, "titles": 1, "wins": 10, "number": 11, "helmet": ["#facc15", "#1e3a8a"], "bio": "Jihoafrický šampion 1979 v barvách Ferrari 312T4 a jediný vítěz F1 se šestikolovým Tyrrellem P34."},
  {"id": "ick", "wiki": "Jacky_Ickx", "name": "Jacky Ickx", "code": "ICK", "nat": "BEL", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 89, "stats": {"ryc": 89, "zat": 90, "pre": 88, "des": 96, "obr": 88, "zku": 94}, "titles": 0, "wins": 8, "number": 4, "helmet": ["#1e293b", "#ffffff"], "bio": "Belgický král deště a Nürburgringu, dvojnásobný vicemistr F1 s Ferrari a šestinásobný vítěz Le Mans."},
  {"id": "dhi", "wiki": "Damon_Hill", "name": "Damon Hill", "code": "DHI", "nat": "GBR", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "HERO", "ovr": 88, "stats": {"ryc": 89, "zat": 89, "pre": 87, "des": 90, "obr": 88, "zku": 90}, "titles": 1, "wins": 22, "number": 0, "helmet": ["#1e3a8a", "#ffffff"], "bio": "Šampion roku 1996 s Williamsem-Renault a mistr plynulé jízdy za extrémního deště."},
  {"id": "but", "wiki": "Jenson_Button", "name": "Jenson Button", "code": "BUT", "nat": "GBR", "era": "10s-20s", "team": "McLaren", "teamColor": "#f97316", "rarity": "HERO", "ovr": 88, "stats": {"ryc": 87, "zat": 90, "pre": 88, "des": 95, "obr": 89, "zku": 95}, "titles": 1, "wins": 15, "number": 22, "helmet": ["#ffffff", "#e11d48"], "bio": "Mistr světa 2009 s pohádkovým Brawn GP a vítěz nejdelšího závodu historie v Kanadě 2011."},
  {"id": "jvi", "wiki": "Jacques_Villeneuve", "name": "Jacques Villeneuve", "code": "JVI", "nat": "CAN", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "HERO", "ovr": 88, "stats": {"ryc": 89, "zat": 88, "pre": 89, "des": 85, "obr": 87, "zku": 89}, "titles": 1, "wins": 11, "number": 3, "helmet": ["#d97706", "#2563eb"], "bio": "Mistr světa 1997 po legendárním finále v Jerezu proti Michaelu Schumacherovi."},
  {"id": "mon", "wiki": "Juan_Pablo_Montoya", "name": "Juan Pablo Montoya", "code": "MON", "nat": "COL", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "HERO", "ovr": 88, "stats": {"ryc": 91, "zat": 88, "pre": 93, "des": 85, "obr": 86, "zku": 86}, "titles": 0, "wins": 7, "number": 6, "helmet": ["#facc15", "#2563eb"], "bio": "Nebojácný kolumbijský střelec desetiválcové éry BMW Williams s drtivou maximální rychlostí."},
  {"id": "kro", "wiki": "Keke_Rosberg", "name": "Keke Rosberg", "code": "KRO", "nat": "FIN", "era": "70s-80s", "team": "Williams", "teamColor": "#2563eb", "rarity": "HERO", "ovr": 88, "stats": {"ryc": 90, "zat": 89, "pre": 91, "des": 89, "obr": 86, "zku": 90}, "titles": 1, "wins": 5, "number": 6, "helmet": ["#ffffff", "#2563eb"], "bio": "První finský mistr světa (1982) s jedním vítězstvím v sezóně a nekompromisním stylem na mokru."},
  {"id": "hulm", "wiki": "Denny_Hulme", "name": "Denny Hulme", "code": "HUL", "nat": "NZL", "era": "50s-60s", "team": "McLaren", "teamColor": "#f97316", "rarity": "HERO", "ovr": 88, "stats": {"ryc": 88, "zat": 89, "pre": 87, "des": 87, "obr": 89, "zku": 93}, "titles": 1, "wins": 8, "number": 2, "helmet": ["#ffffff", "#111827"], "bio": "Medvěd z Nového Zélandu, mistr světa 1967 a dlouholetý pilíř papájového týmu Bruce McLarena."},
  {"id": "pet", "wiki": "Ronnie_Peterson", "name": "Ronnie Peterson", "code": "PET", "nat": "SWE", "era": "70s-80s", "team": "Lotus", "teamColor": "#111827", "rarity": "HERO", "ovr": 88, "stats": {"ryc": 94, "zat": 90, "pre": 92, "des": 91, "obr": 84, "zku": 87}, "titles": 0, "wins": 10, "number": 6, "helmet": ["#2563eb", "#facc15"], "bio": "SuperSwede. Nejčistší bokem jdoucí talent sedmdesátých let v černozlatém Lotusu 72 a 79."},
  {"id": "mas", "wiki": "Felipe_Massa", "name": "Felipe Massa", "code": "MAS", "nat": "BRA", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 87, "stats": {"ryc": 88, "zat": 87, "pre": 87, "des": 84, "obr": 87, "zku": 91}, "titles": 0, "wins": 11, "number": 19, "helmet": ["#facc15", "#16a34a"], "bio": "Jedenáctinásobný vítěz Grand Prix a hrdina Interlagosu 2008 v barvách Scuderie Ferrari."},
  {"id": "ric", "wiki": "Daniel_Ricciardo", "name": "Daniel Ricciardo", "code": "RIC", "nat": "AUS", "era": "10s-20s", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "HERO", "ovr": 87, "stats": {"ryc": 87, "zat": 87, "pre": 93, "des": 86, "obr": 85, "zku": 91}, "titles": 0, "wins": 8, "number": 3, "helmet": ["#0284c7", "#f59e0b"], "bio": "Honey Badger. Specialista na bleskové útoky na pozdních brzdách a vítěz GP Monaka 2018."},
  {"id": "bar", "wiki": "Rubens_Barrichello", "name": "Rubens Barrichello", "code": "BAR", "nat": "BRA", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 87, "stats": {"ryc": 87, "zat": 88, "pre": 87, "des": 91, "obr": 87, "zku": 96}, "titles": 0, "wins": 11, "number": 2, "helmet": ["#ffffff", "#dc2626"], "bio": "Vítěz 11 Grand Prix, mistr proměnlivého počasí a pilíř zlaté éry Ferrari."},
  {"id": "haw", "wiki": "Mike_Hawthorn", "name": "Mike Hawthorn", "code": "HAW", "nat": "GBR", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 87, "stats": {"ryc": 88, "zat": 87, "pre": 87, "des": 86, "obr": 86, "zku": 90}, "titles": 1, "wins": 3, "number": 4, "helmet": ["#15803d", "#facc15"], "bio": "První britský mistr světa Formule 1 (1958) v ikonickém Ferrari 246 Dino s motýlkem za volantem."},
  {"id": "phi", "wiki": "Phil_Hill", "name": "Phil Hill", "code": "PHI", "nat": "USA", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "HERO", "ovr": 87, "stats": {"ryc": 87, "zat": 88, "pre": 86, "des": 86, "obr": 87, "zku": 92}, "titles": 1, "wins": 3, "number": 2, "helmet": ["#38bdf8", "#ffffff"], "bio": "První americký mistr světa Formule 1 (1961) a legenda vytrvalostních závodů v Maranellu."},
  // ==================== GOLD_RARE ====================
  {"id": "ver", "wiki": "Max_Verstappen", "name": "Max Verstappen", "code": "VER", "nat": "NED", "era": "Modern", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "GOLD_RARE", "ovr": 94, "stats": {"ryc": 97, "zat": 96, "pre": 96, "des": 97, "obr": 95, "zku": 93}, "titles": 4, "wins": 63, "number": 1, "helmet": ["#ffffff", "#ea580c"], "bio": "Čtyřnásobný mistr světa moderní éry s drtivým tempem na suchu i v lijáku."},
  {"id": "lec", "wiki": "Charles_Leclerc", "name": "Charles Leclerc", "code": "LEC", "nat": "MON", "era": "Modern", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 91, "stats": {"ryc": 94, "zat": 92, "pre": 91, "des": 89, "obr": 90, "zku": 88}, "titles": 0, "wins": 8, "number": 16, "helmet": ["#dc2626", "#ffffff"], "bio": "Il Predestinato. Vítěz domácího Monaka i Monzy a nejrychlejší kvalifikant současného pole."},
  {"id": "nor", "wiki": "Lando_Norris", "name": "Lando Norris", "code": "NOR", "nat": "GBR", "era": "Modern", "team": "McLaren", "teamColor": "#f97316", "rarity": "GOLD_RARE", "ovr": 90, "stats": {"ryc": 92, "zat": 91, "pre": 90, "des": 90, "obr": 88, "zku": 87}, "titles": 0, "wins": 4, "number": 4, "helmet": ["#bef264", "#111827"], "bio": "Lídr znovuzrozeného McLarenu s mimořádným tempem v dlouhých závodních stintech."},
  {"id": "alo", "wiki": "Fernando_Alonso", "name": "Fernando Alonso", "code": "ALO", "nat": "ESP", "era": "Modern", "team": "Aston Martin", "teamColor": "#059669", "rarity": "GOLD_RARE", "ovr": 90, "stats": {"ryc": 90, "zat": 91, "pre": 92, "des": 92, "obr": 95, "zku": 99}, "titles": 2, "wins": 32, "number": 14, "helmet": ["#38bdf8", "#facc15"], "bio": "Dvojnásobný mistr světa s 32 triumfy, neústupnou obranou a nekonečnou závodní inteligencí."},
  {"id": "pia", "wiki": "Oscar_Piastri", "name": "Oscar Piastri", "code": "PIA", "nat": "AUS", "era": "Modern", "team": "McLaren", "teamColor": "#f97316", "rarity": "GOLD_RARE", "ovr": 89, "stats": {"ryc": 90, "zat": 90, "pre": 91, "des": 87, "obr": 90, "zku": 84}, "titles": 0, "wins": 2, "number": 81, "helmet": ["#f97316", "#1e3a8a"], "bio": "Australský talent s chirurgicky klidným projevem v nejtěžších soubojích o vedení."},
  {"id": "rus", "wiki": "George_Russell_(racing_driver)", "name": "George Russell", "code": "RUS", "nat": "GBR", "era": "Modern", "team": "Mercedes", "teamColor": "#14b8a6", "rarity": "GOLD_RARE", "ovr": 89, "stats": {"ryc": 91, "zat": 90, "pre": 88, "des": 89, "obr": 88, "zku": 87}, "titles": 0, "wins": 3, "number": 63, "helmet": ["#2563eb", "#14b8a6"], "bio": "Tovární lídr Mercedesu-AMG s precizní kvalifikační rychlostí a taktickým přehledem."},
  {"id": "sai", "wiki": "Carlos_Sainz_Jr.", "name": "Carlos Sainz", "code": "SAI", "nat": "ESP", "era": "Modern", "team": "Williams", "teamColor": "#2563eb", "rarity": "GOLD_RARE", "ovr": 88, "stats": {"ryc": 88, "zat": 89, "pre": 88, "des": 88, "obr": 89, "zku": 90}, "titles": 0, "wins": 4, "number": 55, "helmet": ["#dc2626", "#facc15"], "bio": "Smooth Operator. Čtyřnásobný vítěz Grand Prix proslulý čtením závodu přímo z kokpitu."},
  {"id": "web", "wiki": "Mark_Webber_(racing_driver)", "name": "Mark Webber", "code": "WEB", "nat": "AUS", "era": "10s-20s", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "GOLD_RARE", "ovr": 86, "stats": {"ryc": 87, "zat": 86, "pre": 86, "des": 85, "obr": 86, "zku": 90}, "titles": 0, "wins": 9, "number": 2, "helmet": ["#1e3a8a", "#facc15"], "bio": "Devítinásobný vítěz GP, dvojnásobný král Monaka a mistr vysokorychlostních zatáček."},
  {"id": "cou", "wiki": "David_Coulthard", "name": "David Coulthard", "code": "COU", "nat": "GBR", "era": "90s-00s", "team": "McLaren", "teamColor": "#f97316", "rarity": "GOLD_RARE", "ovr": 86, "stats": {"ryc": 86, "zat": 86, "pre": 86, "des": 85, "obr": 87, "zku": 92}, "titles": 0, "wins": 13, "number": 2, "helmet": ["#1d4ed8", "#ffffff"], "bio": "Skotský gentleman, vítěz 13 Grand Prix za Williams a McLaren-Mercedes."},
  {"id": "ber", "wiki": "Gerhard_Berger", "name": "Gerhard Berger", "code": "BER", "nat": "AUT", "era": "80s-90s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 86, "stats": {"ryc": 87, "zat": 86, "pre": 85, "des": 86, "obr": 85, "zku": 91}, "titles": 0, "wins": 10, "number": 28, "helmet": ["#dc2626", "#1e3a8a"], "bio": "Desetinásobný vítěz Grand Prix za Ferrari, McLaren a Benetton a týmový parťák Ayrtona Senny."},
  {"id": "reu", "wiki": "Carlos_Reutemann", "name": "Carlos Reutemann", "code": "REU", "nat": "ARG", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 86, "stats": {"ryc": 87, "zat": 86, "pre": 85, "des": 88, "obr": 86, "zku": 89}, "titles": 0, "wins": 12, "number": 11, "helmet": ["#ffffff", "#1e3a8a"], "bio": "Lole. Dvanáctinásobný vítěz GP pro Ferrari, Brabham a Williams a vicemistr světa 1981."},
  {"id": "kub", "wiki": "Robert_Kubica", "name": "Robert Kubica", "code": "KUB", "nat": "POL", "era": "90s-00s", "team": "BMW", "teamColor": "#0284c7", "rarity": "GOLD_RARE", "ovr": 85, "stats": {"ryc": 87, "zat": 86, "pre": 86, "des": 86, "obr": 85, "zku": 86}, "titles": 0, "wins": 1, "number": 4, "helmet": ["#dc2626", "#ffffff"], "bio": "Vítěz GP Kanady 2008 s BMW Sauber a celkový vítěz 24h Le Mans 2025."},
  {"id": "reg", "wiki": "Clay_Regazzoni", "name": "Clay Regazzoni", "code": "REG", "nat": "SUI", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 85, "stats": {"ryc": 85, "zat": 86, "pre": 86, "des": 89, "obr": 87, "zku": 90}, "titles": 0, "wins": 5, "number": 11, "helmet": ["#dc2626", "#ffffff"], "bio": "Švýcarský srdcař, vicemistr světa 1974 v barvách Ferrari a autor prvního vítězství týmu Williams."},
  {"id": "mcl", "wiki": "Bruce_McLaren", "name": "Bruce McLaren", "code": "MCL", "nat": "NZL", "era": "50s-60s", "team": "McLaren", "teamColor": "#f97316", "rarity": "GOLD_RARE", "ovr": 85, "stats": {"ryc": 85, "zat": 86, "pre": 84, "des": 86, "obr": 86, "zku": 92}, "titles": 0, "wins": 4, "number": 4, "helmet": ["#15803d", "#f97316"], "bio": "Vizionářský zakladatel stáje McLaren, konstruktér a vítěz GP Belgie 1968 ve vlastním voze."},
  {"id": "gur", "wiki": "Dan_Gurney", "name": "Dan Gurney", "code": "GUR", "nat": "USA", "era": "50s-60s", "team": "Brabham", "teamColor": "#065f46", "rarity": "GOLD_RARE", "ovr": 85, "stats": {"ryc": 86, "zat": 85, "pre": 85, "des": 84, "obr": 85, "zku": 90}, "titles": 0, "wins": 4, "number": 36, "helmet": ["#111827", "#ffffff"], "bio": "Americký inovátor přilby s integrálním hledím a vítěz GP Belgie 1967 na vlastním voze Eagle."},
  {"id": "amo", "wiki": "Chris_Amon", "name": "Chris Amon", "code": "AMO", "nat": "NZL", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 84, "stats": {"ryc": 88, "zat": 86, "pre": 84, "des": 85, "obr": 82, "zku": 85}, "titles": 0, "wins": 0, "number": 9, "helmet": ["#2563eb", "#ffffff"], "bio": "Podle Enza Ferrariho nejlepší pilot historie, který nikdy nevyhrál mistrovský závod F1."},
  {"id": "cev", "wiki": "François_Cevert", "name": "François Cevert", "code": "CEV", "nat": "FRA", "era": "70s-80s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "GOLD_RARE", "ovr": 84, "stats": {"ryc": 86, "zat": 85, "pre": 85, "des": 85, "obr": 83, "zku": 82}, "titles": 0, "wins": 1, "number": 6, "helmet": ["#38bdf8", "#dc2626"], "bio": "Francouzský elegán týmu Tyrrell a vítěz GP USA 1971 ve Watkins Glen."},
  {"id": "per", "wiki": "Sergio_Pérez", "name": "Sergio Pérez", "code": "PER", "nat": "MEX", "era": "Modern", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "GOLD_RARE", "ovr": 83, "stats": {"ryc": 82, "zat": 83, "pre": 84, "des": 81, "obr": 86, "zku": 91}, "titles": 0, "wins": 6, "number": 11, "helmet": ["#16a34a", "#facc15"], "bio": "Šestinásobný vítěz Grand Prix, mistr šetření pneumatik a specialista na městské tratě."},
  {"id": "bot", "wiki": "Valtteri_Bottas", "name": "Valtteri Bottas", "code": "BOT", "nat": "FIN", "era": "10s-20s", "team": "Mercedes", "teamColor": "#14b8a6", "rarity": "GOLD_RARE", "ovr": 83, "stats": {"ryc": 85, "zat": 83, "pre": 80, "des": 80, "obr": 82, "zku": 90}, "titles": 0, "wins": 10, "number": 77, "helmet": ["#38bdf8", "#ffffff"], "bio": "Desetinásobný vítěz Grand Prix se sérií více než sta postupů do Q3 v řadě."},
  {"id": "arn", "wiki": "René_Arnoux", "name": "René Arnoux", "code": "ARN", "nat": "FRA", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 83, "stats": {"ryc": 86, "zat": 83, "pre": 86, "des": 82, "obr": 81, "zku": 84}, "titles": 0, "wins": 7, "number": 28, "helmet": ["#2563eb", "#ffffff"], "bio": "Mistr přeplňovaných turbo motorů Renaultu a Ferrari, účastník epického souboje v Dijonu 1979."},
  {"id": "ale", "wiki": "Jean_Alesi", "name": "Jean Alesi", "code": "ALE", "nat": "FRA", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 83, "stats": {"ryc": 85, "zat": 84, "pre": 86, "des": 90, "obr": 81, "zku": 86}, "titles": 0, "wins": 1, "number": 27, "helmet": ["#111827", "#ffffff"], "bio": "Miláček Tifosi s číslem 27 na rudém Ferrari, mistr jízdy na vodě a vítěz GP Kanady 1995."},
  {"id": "pat", "wiki": "Riccardo_Patrese", "name": "Riccardo Patrese", "code": "PAT", "nat": "ITA", "era": "80s-90s", "team": "Williams", "teamColor": "#2563eb", "rarity": "GOLD_RARE", "ovr": 83, "stats": {"ryc": 83, "zat": 83, "pre": 82, "des": 83, "obr": 84, "zku": 92}, "titles": 0, "wins": 6, "number": 6, "helmet": ["#2563eb", "#ffffff"], "bio": "Italský rekordman své éry s 256 starty v GP, šesti výhrami a vicemistrovským titulem 1992."},
  {"id": "alb2", "wiki": "Michele_Alboreto", "name": "Michele Alboreto", "code": "ALB", "nat": "ITA", "era": "80s-90s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 83, "stats": {"ryc": 84, "zat": 84, "pre": 83, "des": 84, "obr": 83, "zku": 88}, "titles": 0, "wins": 5, "number": 27, "helmet": ["#facc15", "#2563eb"], "bio": "Poslední italský jezdec, který s Ferrari reálně bojoval o titul mistra světa (1985)."},
  {"id": "gas", "wiki": "Pierre_Gasly", "name": "Pierre Gasly", "code": "GAS", "nat": "FRA", "era": "Modern", "team": "Alpine", "teamColor": "#0284c7", "rarity": "GOLD_RARE", "ovr": 82, "stats": {"ryc": 83, "zat": 82, "pre": 83, "des": 84, "obr": 82, "zku": 84}, "titles": 0, "wins": 1, "number": 10, "helmet": ["#1d4ed8", "#dc2626"], "bio": "Vítěz nezapomenutelné Velké ceny Itálie v Monze 2020 a lídr francouzské stáje Alpine."},
  {"id": "alb", "wiki": "Alex_Albon", "name": "Alex Albon", "code": "ALB", "nat": "THA", "era": "Modern", "team": "Williams", "teamColor": "#2563eb", "rarity": "GOLD_RARE", "ovr": 82, "stats": {"ryc": 82, "zat": 83, "pre": 83, "des": 82, "obr": 84, "zku": 83}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#1d4ed8", "#f43f5e"], "bio": "Opěrný pilíř Williamsu s vynikající obranou na rovinkách a citem pro strategii."},
  {"id": "irv", "wiki": "Eddie_Irvine", "name": "Eddie Irvine", "code": "IRV", "nat": "GBR", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "GOLD_RARE", "ovr": 82, "stats": {"ryc": 82, "zat": 82, "pre": 84, "des": 83, "obr": 84, "zku": 86}, "titles": 0, "wins": 4, "number": 4, "helmet": ["#f97316", "#16a34a"], "bio": "Čtyřnásobný vítěz GP s Ferrari a vicemistr světa sezóny 1999 po boku Michaela Schumachera."},
  {"id": "fre", "wiki": "Heinz-Harald_Frentzen", "name": "Heinz-Harald Frentzen", "code": "FRE", "nat": "GER", "era": "90s-00s", "team": "Jordan", "teamColor": "#eab308", "rarity": "GOLD_RARE", "ovr": 82, "stats": {"ryc": 83, "zat": 83, "pre": 81, "des": 84, "obr": 82, "zku": 85}, "titles": 0, "wins": 3, "number": 8, "helmet": ["#ffffff", "#111827"], "bio": "Vicemistr světa 1997 a strůjce zlaté sezóny Jordanu 1999 se dvěma nezapomenutelnými triumfy."},
  {"id": "ral", "wiki": "Ralf_Schumacher", "name": "Ralf Schumacher", "code": "RAL", "nat": "GER", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "GOLD_RARE", "ovr": 82, "stats": {"ryc": 83, "zat": 82, "pre": 82, "des": 81, "obr": 82, "zku": 85}, "titles": 0, "wins": 6, "number": 4, "helmet": ["#facc15", "#dc2626"], "bio": "Šestinásobný vítěz Grand Prix v silné éře BMW Williams na začátku nového tisíciletí."},
  {"id": "fis", "wiki": "Giancarlo_Fisichella", "name": "Giancarlo Fisichella", "code": "FIS", "nat": "ITA", "era": "90s-00s", "team": "Renault", "teamColor": "#eab308", "rarity": "GOLD_RARE", "ovr": 81, "stats": {"ryc": 82, "zat": 82, "pre": 81, "des": 88, "obr": 81, "zku": 86}, "titles": 0, "wins": 3, "number": 2, "helmet": ["#38bdf8", "#dc2626"], "bio": "Vítěz GP Brazílie 2003 s Jordanem v dešti, dvojnásobný šampion konstruktérů s Renaultem a pilot Ferrari."},
  {"id": "tru", "wiki": "Jarno_Trulli", "name": "Jarno Trulli", "code": "TRU", "nat": "ITA", "era": "90s-00s", "team": "Renault", "teamColor": "#eab308", "rarity": "GOLD_RARE", "ovr": 81, "stats": {"ryc": 84, "zat": 81, "pre": 78, "des": 80, "obr": 87, "zku": 86}, "titles": 0, "wins": 1, "number": 7, "helmet": ["#94a3b8", "#2563eb"], "bio": "Vítěz GP Monaka 2004 a autor pověstného 'Trulliho vláčku' díky neproniknutelné obraně stopy."},
  {"id": "hei", "wiki": "Nick_Heidfeld", "name": "Nick Heidfeld", "code": "HEI", "nat": "GER", "era": "90s-00s", "team": "BMW", "teamColor": "#0284c7", "rarity": "GOLD_RARE", "ovr": 81, "stats": {"ryc": 81, "zat": 82, "pre": 80, "des": 82, "obr": 83, "zku": 87}, "titles": 0, "wins": 0, "number": 9, "helmet": ["#2563eb", "#ffffff"], "bio": "Quick Nick. Třináctinásobný medailista z pódia F1 s mimořádnou konzistencí v BMW Sauber."},
  // ==================== SILVER ====================
  {"id": "hul", "wiki": "Nico_Hülkenberg", "name": "Nico Hülkenberg", "code": "HUL", "nat": "GER", "era": "Modern", "team": "Sauber", "teamColor": "#22c55e", "rarity": "SILVER", "ovr": 80, "stats": {"ryc": 83, "zat": 80, "pre": 79, "des": 82, "obr": 80, "zku": 89}, "titles": 0, "wins": 0, "number": 27, "helmet": ["#22c55e", "#111827"], "bio": "Zkušený německý kvalifikant, držitel pole position z Interlagosu a vítěz 24h Le Mans."},
  {"id": "dea", "wiki": "Elio_de_Angelis", "name": "Elio de Angelis", "code": "DEA", "nat": "ITA", "era": "70s-80s", "team": "Lotus", "teamColor": "#111827", "rarity": "SILVER", "ovr": 80, "stats": {"ryc": 81, "zat": 81, "pre": 80, "des": 81, "obr": 80, "zku": 82}, "titles": 0, "wins": 2, "number": 11, "helmet": ["#ffffff", "#dc2626"], "bio": "Poslední klasický gentleman F1, vítěz GP Rakouska 1982 o pět setin sekundy před Keke Rosbergem."},
  {"id": "pir", "wiki": "Didier_Pironi", "name": "Didier Pironi", "code": "PIR", "nat": "FRA", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 80, "stats": {"ryc": 82, "zat": 81, "pre": 82, "des": 80, "obr": 79, "zku": 82}, "titles": 0, "wins": 3, "number": 28, "helmet": ["#ffffff", "#2563eb"], "bio": "Třínásobný vítěz GP a hvězda Ferrari v dramatickém boji o titul sezóny 1982."},
  {"id": "laf", "wiki": "Jacques_Laffite", "name": "Jacques Laffite", "code": "LAF", "nat": "FRA", "era": "70s-80s", "team": "Ligier", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 80, "stats": {"ryc": 80, "zat": 80, "pre": 80, "des": 81, "obr": 79, "zku": 85}, "titles": 0, "wins": 6, "number": 26, "helmet": ["#38bdf8", "#ffffff"], "bio": "Šestinásobný vítěz Grand Prix v modrobílém francouzském monopostu Ligier."},
  {"id": "bro", "wiki": "Tony_Brooks_(racing_driver)", "name": "Tony Brooks", "code": "BRO", "nat": "GBR", "era": "50s-60s", "team": "Vanwall", "teamColor": "#15803d", "rarity": "SILVER", "ovr": 80, "stats": {"ryc": 81, "zat": 80, "pre": 79, "des": 80, "obr": 80, "zku": 83}, "titles": 0, "wins": 6, "number": 8, "helmet": ["#15803d", "#ffffff"], "bio": "Závodící zubař a šestinásobný vítěz GP padesátých let pro Vanwall a Ferrari."},
  {"id": "oco", "wiki": "Esteban_Ocon", "name": "Esteban Ocon", "code": "OCO", "nat": "FRA", "era": "Modern", "team": "Haas", "teamColor": "#ef4444", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 79, "zat": 80, "pre": 79, "des": 83, "obr": 83, "zku": 82}, "titles": 0, "wins": 1, "number": 31, "helmet": ["#dc2626", "#111827"], "bio": "Vítěz GP Maďarska 2021 proslulý houževnatou obranou a silným výkonem v dešti."},
  {"id": "ant", "wiki": "Kimi_Antonelli", "name": "Kimi Antonelli", "code": "ANT", "nat": "ITA", "era": "Modern", "team": "Mercedes", "teamColor": "#14b8a6", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 82, "zat": 81, "pre": 80, "des": 80, "obr": 77, "zku": 70}, "titles": 0, "wins": 0, "number": 12, "helmet": ["#14b8a6", "#1d4ed8"], "bio": "Italský generační klenot továrního týmu Mercedes-AMG Petronas."},
  {"id": "dep", "wiki": "Patrick_Depailler", "name": "Patrick Depailler", "code": "DEP", "nat": "FRA", "era": "70s-80s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 80, "zat": 80, "pre": 80, "des": 88, "obr": 78, "zku": 80}, "titles": 0, "wins": 2, "number": 4, "helmet": ["#2563eb", "#ffffff"], "bio": "Dvounásobný vítěz GP v Monaku a Jaramy, specialista na mokré tratě a šestikolku Tyrrell."},
  {"id": "bel", "wiki": "Stefan_Bellof", "name": "Stefan Bellof", "code": "BEL", "nat": "GER", "era": "80s-90s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 83, "zat": 81, "pre": 83, "des": 93, "obr": 75, "zku": 74}, "titles": 0, "wins": 0, "number": 4, "helmet": ["#111827", "#facc15"], "bio": "Držitel historického rekordu Nordschleife a hrdina deštivého Monaka 1984 za volantem Tyrrellu."},
  {"id": "wat", "wiki": "John_Watson_(racing_driver)", "name": "John Watson", "code": "WAT", "nat": "GBR", "era": "70s-80s", "team": "McLaren", "teamColor": "#f97316", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 79, "zat": 79, "pre": 84, "des": 80, "obr": 78, "zku": 84}, "titles": 0, "wins": 5, "number": 7, "helmet": ["#ffffff", "#2563eb"], "bio": "Wattie. Pětinásobný vítěz GP, který v Long Beach 1983 vyhrál až z 22. místa na startu."},
  {"id": "tam", "wiki": "Patrick_Tambay", "name": "Patrick Tambay", "code": "TAM", "nat": "FRA", "era": "70s-80s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 79, "zat": 80, "pre": 78, "des": 79, "obr": 79, "zku": 82}, "titles": 0, "wins": 2, "number": 27, "helmet": ["#ffffff", "#2563eb"], "bio": "Nástupce Gillese Villeneuva u Ferrari a dojemný vítěz GP San Marina 1983 v Imole."},
  {"id": "bou", "wiki": "Thierry_Boutsen", "name": "Thierry Boutsen", "code": "BOU", "nat": "BEL", "era": "80s-90s", "team": "Williams", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 79, "zat": 80, "pre": 78, "des": 89, "obr": 80, "zku": 83}, "titles": 0, "wins": 3, "number": 5, "helmet": ["#111827", "#facc15"], "bio": "Belgický vítěz 3 Grand Prix pro Williams včetně legendární průtrže mračen v Montrealu 1989."},
  {"id": "col2", "wiki": "Peter_Collins_(racing_driver)", "name": "Peter Collins", "code": "COL", "nat": "GBR", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 79, "zat": 80, "pre": 79, "des": 78, "obr": 79, "zku": 81}, "titles": 0, "wins": 3, "number": 26, "helmet": ["#38bdf8", "#ffffff"], "bio": "Rytíř z Maranella, který v Monze 1956 gentlemansky přenechal svůj vůz Fangiově cestě za titulem."},
  {"id": "pac", "wiki": "Carlos_Pace", "name": "Carlos Pace", "code": "PAC", "nat": "BRA", "era": "70s-80s", "team": "Brabham", "teamColor": "#0284c7", "rarity": "SILVER", "ovr": 79, "stats": {"ryc": 81, "zat": 80, "pre": 79, "des": 79, "obr": 77, "zku": 79}, "titles": 0, "wins": 1, "number": 8, "helmet": ["#16a34a", "#facc15"], "bio": "Vítěz domácí GP Brazílie 1975 na Interlagosu, po němž dnes celý okruh nese jméno."},
  {"id": "tsu", "wiki": "Yuki_Tsunoda", "name": "Yuki Tsunoda", "code": "TSU", "nat": "JPN", "era": "Modern", "team": "RB", "teamColor": "#3b82f6", "rarity": "SILVER", "ovr": 78, "stats": {"ryc": 80, "zat": 79, "pre": 79, "des": 78, "obr": 77, "zku": 78}, "titles": 0, "wins": 0, "number": 22, "helmet": ["#ffffff", "#dc2626"], "bio": "Japonský jezdec s bleskovými reflexy v technických pasážích a domácí hvězda Suzuky."},
  {"id": "pan", "wiki": "Olivier_Panis", "name": "Olivier Panis", "code": "PAN", "nat": "FRA", "era": "90s-00s", "team": "Ligier", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 78, "stats": {"ryc": 78, "zat": 78, "pre": 79, "des": 90, "obr": 78, "zku": 82}, "titles": 0, "wins": 1, "number": 9, "helmet": ["#2563eb", "#facc15"], "bio": "Hrdina chaotického deštivého Monaka 1996, kde ve voze Ligier porazil celé pole."},
  {"id": "her", "wiki": "Johnny_Herbert", "name": "Johnny Herbert", "code": "HER", "nat": "GBR", "era": "90s-00s", "team": "Benetton", "teamColor": "#38bdf8", "rarity": "SILVER", "ovr": 78, "stats": {"ryc": 78, "zat": 78, "pre": 78, "des": 80, "obr": 78, "zku": 82}, "titles": 0, "wins": 3, "number": 2, "helmet": ["#16a34a", "#facc15"], "bio": "Trojnásobný vítěz GP v barvách Benettonu a Stewartu a šampion 24h Le Mans."},
  {"id": "bru", "wiki": "Martin_Brundle", "name": "Martin Brundle", "code": "BRU", "nat": "GBR", "era": "80s-90s", "team": "Benetton", "teamColor": "#38bdf8", "rarity": "SILVER", "ovr": 78, "stats": {"ryc": 78, "zat": 78, "pre": 79, "des": 80, "obr": 78, "zku": 83}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#ffffff", "#1e3a8a"], "bio": "Devítinásobný medailista z pódia F1, týmový kolega Schumachera i Häkkinena a hlas moderní F1."},
  {"id": "ban", "wiki": "Lorenzo_Bandini", "name": "Lorenzo Bandini", "code": "BAN", "nat": "ITA", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 78, "stats": {"ryc": 78, "zat": 79, "pre": 77, "des": 78, "obr": 78, "zku": 80}, "titles": 0, "wins": 1, "number": 18, "helmet": ["#ffffff", "#dc2626"], "bio": "Vítěz GP Rakouska 1964 a klíčový týmový opěrný bod Scuderie Ferrari v šedesátých letech."},
  {"id": "had", "wiki": "Isack_Hadjar", "name": "Isack Hadjar", "code": "HAD", "nat": "FRA", "era": "Modern", "team": "RB", "teamColor": "#3b82f6", "rarity": "SILVER", "ovr": 77, "stats": {"ryc": 80, "zat": 78, "pre": 78, "des": 76, "obr": 75, "zku": 70}, "titles": 0, "wins": 0, "number": 6, "helmet": ["#1d4ed8", "#facc15"], "bio": "Dravý francouzský mladík z juniorky Red Bullu s výbušným kvalifikačním potenciálem."},
  {"id": "bea", "wiki": "Oliver_Bearman", "name": "Oliver Bearman", "code": "BEA", "nat": "GBR", "era": "Modern", "team": "Haas", "teamColor": "#ef4444", "rarity": "SILVER", "ovr": 77, "stats": {"ryc": 79, "zat": 78, "pre": 78, "des": 77, "obr": 76, "zku": 70}, "titles": 0, "wins": 0, "number": 87, "helmet": ["#1d4ed8", "#dc2626"], "bio": "Britský talent akademie Ferrari, který bodoval hned při svém debutu v Džiddě."},
  {"id": "mag", "wiki": "Kevin_Magnussen", "name": "Kevin Magnussen", "code": "MAG", "nat": "DEN", "era": "Modern", "team": "Haas", "teamColor": "#ef4444", "rarity": "SILVER", "ovr": 77, "stats": {"ryc": 77, "zat": 76, "pre": 79, "des": 76, "obr": 81, "zku": 83}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#dc2626", "#ffffff"], "bio": "Dánský viking, držitel senzací nabité pole position z Brazílie a mistr prvních kol."},
  {"id": "gro", "wiki": "Romain_Grosjean", "name": "Romain Grosjean", "code": "GRO", "nat": "FRA", "era": "10s-20s", "team": "Haas", "teamColor": "#ef4444", "rarity": "SILVER", "ovr": 77, "stats": {"ryc": 79, "zat": 77, "pre": 77, "des": 75, "obr": 75, "zku": 82}, "titles": 0, "wins": 0, "number": 8, "helmet": ["#f97316", "#1d4ed8"], "bio": "Desetinásobný medailista z pódia F1 s Lotusem a Fénix, jenž vystoupil z plamenů v Bahrajnu."},
  {"id": "war", "wiki": "Derek_Warwick", "name": "Derek Warwick", "code": "WAR", "nat": "GBR", "era": "80s-90s", "team": "Renault", "teamColor": "#eab308", "rarity": "SILVER", "ovr": 77, "stats": {"ryc": 78, "zat": 77, "pre": 77, "des": 78, "obr": 77, "zku": 80}, "titles": 0, "wins": 0, "number": 16, "helmet": ["#2563eb", "#ffffff"], "bio": "Respektovaný britský bojovník osmdesátých let pro Toleman, Renault a Arrows."},
  {"id": "joh", "wiki": "Stefan_Johansson", "name": "Stefan Johansson", "code": "JOH", "nat": "SWE", "era": "80s-90s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 77, "stats": {"ryc": 77, "zat": 77, "pre": 77, "des": 78, "obr": 77, "zku": 80}, "titles": 0, "wins": 0, "number": 28, "helmet": ["#facc15", "#2563eb"], "bio": "Švédský jezdec Ferrari a McLarenu s dvanácti pódiovými umístěními ve Formuli 1."},
  {"id": "bri", "wiki": "Jean-Pierre_Beltoise", "name": "Jean-Pierre Beltoise", "code": "BEL", "nat": "FRA", "era": "70s-80s", "team": "BRM", "teamColor": "#15803d", "rarity": "SILVER", "ovr": 77, "stats": {"ryc": 77, "zat": 77, "pre": 76, "des": 89, "obr": 76, "zku": 80}, "titles": 0, "wins": 1, "number": 17, "helmet": ["#ffffff", "#2563eb"], "bio": "Autor jednoho z nejpřesvědčivějších dešťových triumfů v dějinách v Monaku 1972."},
  {"id": "law", "wiki": "Liam_Lawson", "name": "Liam Lawson", "code": "LAW", "nat": "NZL", "era": "Modern", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 78, "zat": 77, "pre": 79, "des": 76, "obr": 77, "zku": 72}, "titles": 0, "wins": 0, "number": 30, "helmet": ["#111827", "#f43f5e"], "bio": "Novozélandský závodník s nekompromisním nasazením v přímých soubojích."},
  {"id": "kov", "wiki": "Heikki_Kovalainen", "name": "Heikki Kovalainen", "code": "KOV", "nat": "FIN", "era": "90s-00s", "team": "McLaren", "teamColor": "#f97316", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 77, "zat": 76, "pre": 75, "des": 76, "obr": 76, "zku": 79}, "titles": 0, "wins": 1, "number": 23, "helmet": ["#16a34a", "#ffffff"], "bio": "Vítěz GP Maďarska 2008 s McLarenem-Mercedes a držitel pole position ze Silverstonu."},
  {"id": "glo", "wiki": "Timo_Glock", "name": "Timo Glock", "code": "GLO", "nat": "GER", "era": "10s-20s", "team": "Toyota", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 76, "zat": 76, "pre": 75, "des": 75, "obr": 76, "zku": 79}, "titles": 0, "wins": 0, "number": 10, "helmet": ["#111827", "#facc15"], "bio": "Německý medailista ze Singapuru a Hockenheimu a aktér nezapomenutelného finále v Brazílii 2008."},
  {"id": "sut", "wiki": "Adrian_Sutil", "name": "Adrian Sutil", "code": "SUT", "nat": "GER", "era": "10s-20s", "team": "Force India", "teamColor": "#f97316", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 77, "zat": 76, "pre": 76, "des": 78, "obr": 75, "zku": 78}, "titles": 0, "wins": 0, "number": 99, "helmet": ["#dc2626", "#ffffff"], "bio": "Nejlepší pilot historie týmu Spyker/Force India v první řadě GP Itálie 2009 v Monze."},
  {"id": "wur", "wiki": "Alexander_Wurz", "name": "Alexander Wurz", "code": "WUR", "nat": "AUT", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 76, "zat": 76, "pre": 76, "des": 77, "obr": 77, "zku": 80}, "titles": 0, "wins": 0, "number": 17, "helmet": ["#dc2626", "#2563eb"], "bio": "Rakouský medailista s Benettonem, McLarenem i Williamsem a dvojnásobný vítěz Le Mans."},
  {"id": "dlr", "wiki": "Pedro_de_la_Rosa", "name": "Pedro de la Rosa", "code": "DLR", "nat": "ESP", "era": "90s-00s", "team": "McLaren", "teamColor": "#f97316", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 76, "zat": 76, "pre": 75, "des": 76, "obr": 76, "zku": 82}, "titles": 0, "wins": 0, "number": 22, "helmet": ["#dc2626", "#ffffff"], "bio": "Španělský veterán, medailista z Hungaroringu 2006 s McLarenem a uznávaný testovací jezdec."},
  {"id": "sal", "wiki": "Mika_Salo", "name": "Mika Salo", "code": "SAL", "nat": "FIN", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 77, "zat": 76, "pre": 76, "des": 77, "obr": 76, "zku": 79}, "titles": 0, "wins": 0, "number": 3, "helmet": ["#2563eb", "#ffffff"], "bio": "Zkušený Fin, jenž v roce 1999 zaskočil za zraněného Schumachera u Ferrari a dovezl pódia v Monze a na Hockenheimu."},
  {"id": "cap", "wiki": "Ivan_Capelli", "name": "Ivan Capelli", "code": "CAP", "nat": "ITA", "era": "80s-90s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 77, "zat": 76, "pre": 76, "des": 75, "obr": 75, "zku": 76}, "titles": 0, "wins": 0, "number": 16, "helmet": ["#38bdf8", "#1e3a8a"], "bio": "Italská hvězda aerodynamického Leyton House a pozdější pilot tovární Scuderie Ferrari."},
  {"id": "bia", "wiki": "Jules_Bianchi", "name": "Jules Bianchi", "code": "BIA", "nat": "FRA", "era": "10s-20s", "team": "Marussia", "teamColor": "#b91c1c", "rarity": "SILVER", "ovr": 76, "stats": {"ryc": 78, "zat": 77, "pre": 77, "des": 77, "obr": 75, "zku": 73}, "titles": 0, "wins": 0, "number": 17, "helmet": ["#f97316", "#dc2626"], "bio": "Talent akademie Ferrari, jenž v Monaku 2014 vybojoval legendární první body pro tým Marussia."},
  {"id": "str", "wiki": "Lance_Stroll", "name": "Lance Stroll", "code": "STR", "nat": "CAN", "era": "Modern", "team": "Aston Martin", "teamColor": "#059669", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 75, "zat": 75, "pre": 76, "des": 81, "obr": 74, "zku": 79}, "titles": 0, "wins": 0, "number": 18, "helmet": ["#059669", "#ffffff"], "bio": "Trojnásobný medailista z pódia a držitel mokré pole position v Istanbulu 2020."},
  {"id": "col", "wiki": "Franco_Colapinto", "name": "Franco Colapinto", "code": "COL", "nat": "ARG", "era": "Modern", "team": "Williams", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 77, "zat": 76, "pre": 76, "des": 74, "obr": 74, "zku": 69}, "titles": 0, "wins": 0, "number": 43, "helmet": ["#38bdf8", "#facc15"], "bio": "Nová argentinská naděje ve Formuli 1 navazující na odkaz slavných krajanů."},
  {"id": "bor", "wiki": "Gabriel_Bortoleto", "name": "Gabriel Bortoleto", "code": "BOR", "nat": "BRA", "era": "Modern", "team": "Sauber", "teamColor": "#22c55e", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 77, "zat": 76, "pre": 76, "des": 75, "obr": 74, "zku": 69}, "titles": 0, "wins": 0, "number": 5, "helmet": ["#facc15", "#16a34a"], "bio": "Šampion F3 i F2 v nováčkovských sezónách a návrat Brazílie na startovní rošt F1."},
  {"id": "kob", "wiki": "Kamui_Kobayashi", "name": "Kamui Kobayashi", "code": "KOB", "nat": "JPN", "era": "10s-20s", "team": "Sauber", "teamColor": "#22c55e", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 76, "zat": 75, "pre": 82, "des": 75, "obr": 74, "zku": 78}, "titles": 0, "wins": 0, "number": 10, "helmet": ["#ffffff", "#dc2626"], "bio": "Hrdina domácího pódia v Suzuce 2012 s dravými brzdovými manévry ve vlásence."},
  {"id": "jver", "wiki": "Jos_Verstappen", "name": "Jos Verstappen", "code": "VER", "nat": "NED", "era": "90s-00s", "team": "Arrows", "teamColor": "#f97316", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 76, "zat": 75, "pre": 78, "des": 88, "obr": 74, "zku": 76}, "titles": 0, "wins": 0, "number": 19, "helmet": ["#ea580c", "#1e3a8a"], "bio": "Jos the Boss. Nizozemský průkopník s pódii v Benettonu a dravým stylem v dešti."},
  {"id": "kvy", "wiki": "Daniil_Kvyat", "name": "Daniil Kvyat", "code": "KVY", "nat": "RUS", "era": "10s-20s", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 76, "zat": 75, "pre": 77, "des": 76, "obr": 74, "zku": 76}, "titles": 0, "wins": 0, "number": 26, "helmet": ["#dc2626", "#2563eb"], "bio": "Torpédo. Trojnásobný medailista z pódia F1 za Red Bull Racing a Toro Rosso."},
  {"id": "mal", "wiki": "Pastor_Maldonado", "name": "Pastor Maldonado", "code": "MAL", "nat": "VEN", "era": "10s-20s", "team": "Williams", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 78, "zat": 75, "pre": 76, "des": 74, "obr": 72, "zku": 74}, "titles": 0, "wins": 1, "number": 13, "helmet": ["#facc15", "#dc2626"], "bio": "Senzační vítěz GP Španělska 2012 v Barceloně pro Williams a nejrychlejší pilot jednoho dne."},
  {"id": "ver2", "wiki": "Jean-Éric_Vergne", "name": "Jean-Éric Vergne", "code": "JEV", "nat": "FRA", "era": "10s-20s", "team": "Toro Rosso", "teamColor": "#1e3a8a", "rarity": "SILVER", "ovr": 75, "stats": {"ryc": 76, "zat": 75, "pre": 76, "des": 76, "obr": 75, "zku": 76}, "titles": 0, "wins": 0, "number": 25, "helmet": ["#2563eb", "#dc2626"], "bio": "Dvojnásobný šampion Formule E a dlouholetý tahoun juniorského týmu Toro Rosso."},
  {"id": "dir", "wiki": "Paul_di_Resta", "name": "Paul di Resta", "code": "DIR", "nat": "GBR", "era": "10s-20s", "team": "Force India", "teamColor": "#f97316", "rarity": "SILVER", "ovr": 74, "stats": {"ryc": 74, "zat": 75, "pre": 73, "des": 74, "obr": 75, "zku": 76}, "titles": 0, "wins": 0, "number": 14, "helmet": ["#1e3a8a", "#ffffff"], "bio": "Skotský šampion DTM a spolehlivý sběratel bodů pro Force India."},
  {"id": "pet2", "wiki": "Vitaly_Petrov", "name": "Vitaly Petrov", "code": "PET", "nat": "RUS", "era": "10s-20s", "team": "Renault", "teamColor": "#eab308", "rarity": "SILVER", "ovr": 74, "stats": {"ryc": 74, "zat": 74, "pre": 74, "des": 74, "obr": 77, "zku": 75}, "titles": 0, "wins": 0, "number": 10, "helmet": ["#1d4ed8", "#dc2626"], "bio": "Vítěz pódia v Melbourne 2011 s Lotusem Renault a první ruský pilot na startovním roštu F1."},
  {"id": "alg", "wiki": "Jaime_Alguersuari", "name": "Jaime Alguersuari", "code": "ALG", "nat": "ESP", "era": "10s-20s", "team": "Toro Rosso", "teamColor": "#1e3a8a", "rarity": "SILVER", "ovr": 74, "stats": {"ryc": 75, "zat": 74, "pre": 74, "des": 74, "obr": 74, "zku": 73}, "titles": 0, "wins": 0, "number": 19, "helmet": ["#dc2626", "#facc15"], "bio": "Španělský mladík, jenž v roce 2009 debutoval u Toro Rosso jako nejmladší pilot své éry."},
  {"id": "nas", "wiki": "Felipe_Nasr", "name": "Felipe Nasr", "code": "NAS", "nat": "BRA", "era": "10s-20s", "team": "Sauber", "teamColor": "#2563eb", "rarity": "SILVER", "ovr": 74, "stats": {"ryc": 75, "zat": 74, "pre": 74, "des": 75, "obr": 74, "zku": 74}, "titles": 0, "wins": 0, "number": 12, "helmet": ["#16a34a", "#facc15"], "bio": "Brazilský pilot Sauberu, který pátým místem v Melbourne a body v Interlagosu zachránil tým."},
  {"id": "gug", "wiki": "Maurício_Gugelmin", "name": "Maurício Gugelmin", "code": "GUG", "nat": "BRA", "era": "80s-90s", "team": "Leyton House", "teamColor": "#06b6d4", "rarity": "SILVER", "ovr": 74, "stats": {"ryc": 75, "zat": 74, "pre": 74, "des": 73, "obr": 73, "zku": 75}, "titles": 0, "wins": 0, "number": 15, "helmet": ["#16a34a", "#facc15"], "bio": "Brazilský medailista z domácí GP v Riu 1989 s Marchem a stálice éry IndyCar."},
  {"id": "gut", "wiki": "Esteban_Gutiérrez", "name": "Esteban Gutiérrez", "code": "GUT", "nat": "MEX", "era": "10s-20s", "team": "Sauber", "teamColor": "#334155", "rarity": "SILVER", "ovr": 73, "stats": {"ryc": 74, "zat": 73, "pre": 73, "des": 72, "obr": 73, "zku": 74}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#16a34a", "#ffffff"], "bio": "Mexický šampion GP3 Series, autor nejrychlejšího kola GP Španělska 2013 za Sauber."},
  {"id": "mor", "wiki": "Roberto_Moreno", "name": "Roberto Moreno", "code": "MOR", "nat": "BRA", "era": "80s-90s", "team": "Benetton", "teamColor": "#38bdf8", "rarity": "SILVER", "ovr": 73, "stats": {"ryc": 74, "zat": 73, "pre": 73, "des": 74, "obr": 73, "zku": 76}, "titles": 0, "wins": 0, "number": 19, "helmet": ["#facc15", "#16a34a"], "bio": "Pupo. Hrdina dvojitého brazilského pódia v Suzuce 1990 za stáj Benetton."},
  {"id": "suz", "wiki": "Aguri_Suzuki", "name": "Aguri Suzuki", "code": "SUZ", "nat": "JPN", "era": "80s-90s", "team": "Larrousse", "teamColor": "#0284c7", "rarity": "SILVER", "ovr": 73, "stats": {"ryc": 74, "zat": 73, "pre": 73, "des": 73, "obr": 72, "zku": 75}, "titles": 0, "wins": 0, "number": 30, "helmet": ["#ffffff", "#dc2626"], "bio": "První japonský pilot na stupních vítězů Formule 1 díky senzaci v Suzuce 1990."},
  // ==================== BRONZE ====================
  {"id": "doo", "wiki": "Jack_Doohan", "name": "Jack Doohan", "code": "DOO", "nat": "AUS", "era": "Modern", "team": "Alpine", "teamColor": "#0284c7", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 74, "zat": 72, "pre": 72, "des": 71, "obr": 71, "zku": 68}, "titles": 0, "wins": 0, "number": 7, "helmet": ["#38bdf8", "#f43f5e"], "bio": "Australský nováček Alpine a syn pětinásobného motocyklového šampiona Micka Doohana."},
  {"id": "zho", "wiki": "Zhou_Guanyu", "name": "Zhou Guanyu", "code": "ZHO", "nat": "CHN", "era": "Modern", "team": "Sauber", "teamColor": "#22c55e", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 72, "zat": 72, "pre": 71, "des": 72, "obr": 73, "zku": 74}, "titles": 0, "wins": 0, "number": 24, "helmet": ["#d4af37", "#dc2626"], "bio": "První čínský pilot v dějinách mistrovství světa Formule 1, bodující hned při debutu."},
  {"id": "sat", "wiki": "Takuma_Sato", "name": "Takuma Sato", "code": "SAT", "nat": "JPN", "era": "90s-00s", "team": "BAR", "teamColor": "#f59e0b", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 74, "zat": 71, "pre": 76, "des": 71, "obr": 70, "zku": 75}, "titles": 0, "wins": 0, "number": 10, "helmet": ["#ffffff", "#2563eb"], "bio": "No Attack, No Chance. Medailista z GP USA 2004 a dvojnásobný šampion Indy 500."},
  {"id": "blu", "wiki": "Mark_Blundell", "name": "Mark Blundell", "code": "BLU", "nat": "GBR", "era": "90s-00s", "team": "McLaren", "teamColor": "#f97316", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 73, "zat": 72, "pre": 72, "des": 73, "obr": 71, "zku": 74}, "titles": 0, "wins": 0, "number": 7, "helmet": ["#1e3a8a", "#ffffff"], "bio": "Britský trojnásobný medailista z pódia F1 s týmy Ligier a Tyrrell a vítěz Le Mans."},
  {"id": "bse", "wiki": "Bruno_Senna", "name": "Bruno Senna", "code": "SEN", "nat": "BRA", "era": "10s-20s", "team": "Williams", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 73, "zat": 72, "pre": 72, "des": 72, "obr": 72, "zku": 73}, "titles": 0, "wins": 0, "number": 19, "helmet": ["#facc15", "#16a34a"], "bio": "Synovec Ayrtona Senny s bodovými dojezdy pro Renault a Williams včetně nejrychlejšího kola v Monaku."},
  {"id": "van", "wiki": "Stoffel_Vandoorne", "name": "Stoffel Vandoorne", "code": "VAN", "nat": "BEL", "era": "10s-20s", "team": "McLaren", "teamColor": "#f97316", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 73, "zat": 72, "pre": 72, "des": 71, "obr": 72, "zku": 72}, "titles": 0, "wins": 0, "number": 2, "helmet": ["#111827", "#f97316"], "bio": "Dominantní šampion GP2 i Formule E, jenž v F1 bodoval hned při svém záskoku v Bahrajnu."},
  {"id": "weh", "wiki": "Pascal_Wehrlein", "name": "Pascal Wehrlein", "code": "WEH", "nat": "GER", "era": "10s-20s", "team": "Sauber", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 73, "zat": 72, "pre": 72, "des": 72, "obr": 71, "zku": 73}, "titles": 0, "wins": 0, "number": 94, "helmet": ["#111827", "#dc2626"], "bio": "Nejmladší šampion DTM a bodující pilot malých stájí Manor i Sauber."},
  {"id": "bue", "wiki": "Sébastien_Buemi", "name": "Sébastien Buemi", "code": "BUE", "nat": "SUI", "era": "90s-00s", "team": "Toro Rosso", "teamColor": "#1e3a8a", "rarity": "BRONZE", "ovr": 72, "stats": {"ryc": 72, "zat": 72, "pre": 72, "des": 72, "obr": 72, "zku": 75}, "titles": 0, "wins": 0, "number": 18, "helmet": ["#dc2626", "#ffffff"], "bio": "Švýcarský pilot Toro Rosso, mistr světa Formule E a čtyřnásobný vítěz 24h Le Mans."},
  {"id": "msc2", "wiki": "Mick_Schumacher", "name": "Mick Schumacher", "code": "MSC", "nat": "GER", "era": "Modern", "team": "Haas", "teamColor": "#ef4444", "rarity": "BRONZE", "ovr": 71, "stats": {"ryc": 72, "zat": 71, "pre": 71, "des": 72, "obr": 70, "zku": 71}, "titles": 0, "wins": 0, "number": 47, "helmet": ["#22c55e", "#facc15"], "bio": "Šampion Formule 2 a pokračovatel slavného jména s body ze Silverstonu a Spielbergu."},
  {"id": "gio", "wiki": "Antonio_Giovinazzi", "name": "Antonio Giovinazzi", "code": "GIO", "nat": "ITA", "era": "10s-20s", "team": "Alfa Romeo", "teamColor": "#b91c1c", "rarity": "BRONZE", "ovr": 71, "stats": {"ryc": 72, "zat": 71, "pre": 71, "des": 70, "obr": 71, "zku": 73}, "titles": 0, "wins": 0, "number": 99, "helmet": ["#dc2626", "#16a34a"], "bio": "Bývalý italský pilot Alfy Romeo v F1 a vítěz 24h Le Mans s prototypem Ferrari 499P."},
  {"id": "eri", "wiki": "Marcus_Ericsson", "name": "Marcus Ericsson", "code": "ERI", "nat": "SWE", "era": "10s-20s", "team": "Sauber", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 71, "stats": {"ryc": 71, "zat": 71, "pre": 71, "des": 71, "obr": 72, "zku": 74}, "titles": 0, "wins": 0, "number": 9, "helmet": ["#2563eb", "#facc15"], "bio": "Pětisezónní dělník středu pole za Caterham a Sauber a vítěz slavné Indy 500 2022."},
  {"id": "bou2", "wiki": "Sébastien_Bourdais", "name": "Sébastien Bourdais", "code": "BOU", "nat": "FRA", "era": "90s-00s", "team": "Toro Rosso", "teamColor": "#1e3a8a", "rarity": "BRONZE", "ovr": 71, "stats": {"ryc": 72, "zat": 71, "pre": 71, "des": 73, "obr": 70, "zku": 73}, "titles": 0, "wins": 0, "number": 14, "helmet": ["#1e3a8a", "#dc2626"], "bio": "Čtyřnásobný šampion americké Champ Car a týmový kolega Vettela u Toro Rosso."},
  {"id": "dce", "wiki": "Andrea_de_Cesaris", "name": "Andrea de Cesaris", "code": "DEC", "nat": "ITA", "era": "80s-90s", "team": "Jordan", "teamColor": "#16a34a", "rarity": "BRONZE", "ovr": 71, "stats": {"ryc": 74, "zat": 71, "pre": 73, "des": 70, "obr": 68, "zku": 74}, "titles": 0, "wins": 0, "number": 32, "helmet": ["#ffffff", "#dc2626"], "bio": "Kultovní italský střelec s 208 starty v GP, pole position z Long Beach a divokými haváriemi."},
  {"id": "mod", "wiki": "Stefano_Modena", "name": "Stefano Modena", "code": "MOD", "nat": "ITA", "era": "80s-90s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 71, "stats": {"ryc": 72, "zat": 71, "pre": 71, "des": 71, "obr": 70, "zku": 72}, "titles": 0, "wins": 0, "number": 4, "helmet": ["#ffffff", "#16a34a"], "bio": "Italský pilot Brabhamu a Tyrrellu s památnou první řadou a 2. místem v Kanadě 1991."},
  {"id": "jpal", "wiki": "Jolyon_Palmer", "name": "Jolyon Palmer", "code": "PAL", "nat": "GBR", "era": "10s-20s", "team": "Renault", "teamColor": "#eab308", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 70, "zat": 70, "pre": 70, "des": 70, "obr": 70, "zku": 71}, "titles": 0, "wins": 0, "number": 30, "helmet": ["#facc15", "#111827"], "bio": "Šampion GP2 2014 a tovární jezdec Renaultu s 6. místem v deštivém Singapuru."},
  {"id": "wil", "wiki": "Justin_Wilson_(racing_driver)", "name": "Justin Wilson", "code": "WIL", "nat": "GBR", "era": "90s-00s", "team": "Jaguar", "teamColor": "#065f46", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 71, "zat": 70, "pre": 70, "des": 71, "obr": 70, "zku": 71}, "titles": 0, "wins": 0, "number": 12, "helmet": ["#2563eb", "#ffffff"], "bio": "Nejvyšší pilot moderní F1, šampion F3000 a bodující jezdec Jaguaru v GP USA 2003."},
  {"id": "por", "wiki": "Alfonso_de_Portago", "name": "Alfonso de Portago", "code": "POR", "nat": "ESP", "era": "50s-60s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 71, "zat": 70, "pre": 70, "des": 69, "obr": 70, "zku": 70}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#dc2626", "#facc15"], "bio": "První Španěl na pódiu Formule 1 díky sdílenému 2. místu s Peterem Collinsem v Silverstonu 1956."},
  {"id": "morb", "wiki": "Gianni_Morbidelli", "name": "Gianni Morbidelli", "code": "MOR", "nat": "ITA", "era": "80s-90s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 70, "zat": 70, "pre": 70, "des": 71, "obr": 70, "zku": 71}, "titles": 0, "wins": 0, "number": 9, "helmet": ["#dc2626", "#2563eb"], "bio": "Bývalý testovací a závodní jezdec Ferrari s pódiem ve zkrácené GP Austrálie 1995."},
  {"id": "mar2", "wiki": "Pierluigi_Martini", "name": "Pierluigi Martini", "code": "MAR", "nat": "ITA", "era": "80s-90s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 72, "zat": 70, "pre": 70, "des": 70, "obr": 70, "zku": 72}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#ffffff", "#2563eb"], "bio": "Největší legenda stáje Minardi, jenž ji v Phoenixu 1990 postavil do první řady na roštu."},
  {"id": "zan", "wiki": "Alex_Zanardi", "name": "Alex Zanardi", "code": "ZAN", "nat": "ITA", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 71, "zat": 70, "pre": 71, "des": 69, "obr": 69, "zku": 72}, "titles": 0, "wins": 0, "number": 5, "helmet": ["#dc2626", "#1e3a8a"], "bio": "Dvojnásobný šampion CART, pilot Lotusu a Williamsu a mnohonásobný paralympijský vítěz."},
  {"id": "liu", "wiki": "Vitantonio_Liuzzi", "name": "Vitantonio Liuzzi", "code": "LIU", "nat": "ITA", "era": "90s-00s", "team": "Toro Rosso", "teamColor": "#1e3a8a", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 71, "zat": 70, "pre": 70, "des": 71, "obr": 69, "zku": 72}, "titles": 0, "wins": 0, "number": 15, "helmet": ["#16a34a", "#dc2626"], "bio": "Bývalý jezdec Red Bullu, Toro Rosso a Force India, známý agresivními starty."},
  {"id": "dev", "wiki": "Nyck_de_Vries", "name": "Nyck de Vries", "code": "DEV", "nat": "NED", "era": "Modern", "team": "AlphaTauri", "teamColor": "#1e293b", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 71, "zat": 70, "pre": 70, "des": 70, "obr": 69, "zku": 71}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#ea580c", "#111827"], "bio": "Šampion F2 i Formule E, který zazářil při záskoku v Monze 2022 ziskem bodů pro Williams."},
  {"id": "cli", "wiki": "Christian_Klien", "name": "Christian Klien", "code": "KLI", "nat": "AUT", "era": "90s-00s", "team": "Red Bull", "teamColor": "#1d4ed8", "rarity": "BRONZE", "ovr": 70, "stats": {"ryc": 70, "zat": 70, "pre": 70, "des": 70, "obr": 70, "zku": 71}, "titles": 0, "wins": 0, "number": 15, "helmet": ["#dc2626", "#ffffff"], "bio": "První bodující jezdec nové stáje Red Bull Racing v její premiérové sezóně 2005."},
  {"id": "dav", "wiki": "Anthony_Davidson", "name": "Anthony Davidson", "code": "DAV", "nat": "GBR", "era": "90s-00s", "team": "Super Aguri", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 69, "stats": {"ryc": 70, "zat": 69, "pre": 69, "des": 69, "obr": 69, "zku": 71}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#ffffff", "#2563eb"], "bio": "Mistr světa vytrvalostních závodů WEC a bojovný pilot skromného týmu Super Aguri."},
  {"id": "jopa", "wiki": "Jonathan_Palmer", "name": "Jonathan Palmer", "code": "PAL", "nat": "GBR", "era": "80s-90s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 69, "stats": {"ryc": 69, "zat": 69, "pre": 68, "des": 70, "obr": 69, "zku": 71}, "titles": 0, "wins": 0, "number": 3, "helmet": ["#ffffff", "#1e3a8a"], "bio": "Vystudovaný lékař a otec Jolyona, jenž dovezl Tyrrell ke čtvrtému místu v GP Austrálie 1987."},
  {"id": "gen", "wiki": "Marc_Gené", "name": "Marc Gené", "code": "GEN", "nat": "ESP", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 69, "stats": {"ryc": 69, "zat": 69, "pre": 69, "des": 69, "obr": 69, "zku": 72}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#dc2626", "#facc15"], "bio": "Španělský bodující hrdina Minardi na Nürburgringu 1999 a pozdější dlouholetý testovač Ferrari."},
  {"id": "piq2", "wiki": "Nelson_Piquet_Jr.", "name": "Nelson Piquet Jr.", "code": "PIQ", "nat": "BRA", "era": "90s-00s", "team": "Renault", "teamColor": "#eab308", "rarity": "BRONZE", "ovr": 69, "stats": {"ryc": 70, "zat": 69, "pre": 69, "des": 68, "obr": 68, "zku": 69}, "titles": 0, "wins": 0, "number": 6, "helmet": ["#facc15", "#16a34a"], "bio": "Syn trojnásobného mistra světa s druhým místem v Hockenheimu 2008 a prvním titulem Formule E."},
  {"id": "lar", "wiki": "Nicola_Larini", "name": "Nicola Larini", "code": "LAR", "nat": "ITA", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 69, "stats": {"ryc": 69, "zat": 69, "pre": 69, "des": 69, "obr": 69, "zku": 71}, "titles": 0, "wins": 0, "number": 27, "helmet": ["#ffffff", "#2563eb"], "bio": "Šampion DTM s Alfou Romeo a držitel 2. místa za volantem Ferrari v Imole 1994."},
  {"id": "har", "wiki": "Brendon_Hartley", "name": "Brendon Hartley", "code": "HAR", "nat": "NZL", "era": "10s-20s", "team": "Toro Rosso", "teamColor": "#1e3a8a", "rarity": "BRONZE", "ovr": 69, "stats": {"ryc": 69, "zat": 69, "pre": 69, "des": 69, "obr": 69, "zku": 72}, "titles": 0, "wins": 0, "number": 28, "helmet": ["#111827", "#14b8a6"], "bio": "Novozélandský jezdec Toro Rosso a čtyřnásobný celkový vítěz 24h Le Mans."},
  {"id": "nak", "wiki": "Kazuki_Nakajima", "name": "Kazuki Nakajima", "code": "NAK", "nat": "JPN", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 69, "stats": {"ryc": 69, "zat": 69, "pre": 69, "des": 69, "obr": 69, "zku": 71}, "titles": 0, "wins": 0, "number": 8, "helmet": ["#ffffff", "#2563eb"], "bio": "Pilot Williamsu s bodovými dojezdy v roce 2008 a trojnásobný vítěz Le Mans s Toyotou."},
  {"id": "mcn", "wiki": "Allan_McNish", "name": "Allan McNish", "code": "MCN", "nat": "GBR", "era": "90s-00s", "team": "Toyota", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 68, "stats": {"ryc": 68, "zat": 68, "pre": 68, "des": 69, "obr": 68, "zku": 71}, "titles": 0, "wins": 0, "number": 25, "helmet": ["#2563eb", "#ffffff"], "bio": "Skotský nováček tovární Toyoty 2002 a legendární vytrvalec se třemi triumfy v Le Mans."},
  {"id": "din", "wiki": "Pedro_Diniz", "name": "Pedro Diniz", "code": "DIN", "nat": "BRA", "era": "90s-00s", "team": "Sauber", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 68, "stats": {"ryc": 68, "zat": 68, "pre": 68, "des": 69, "obr": 68, "zku": 70}, "titles": 0, "wins": 0, "number": 12, "helmet": ["#16a34a", "#facc15"], "bio": "Brazilský pilot Fortti, Ligieru, Arrows a Sauberu, který postupně umlčel kritiky bodovými dojezdy."},
  {"id": "piz", "wiki": "Antônio_Pizzonia", "name": "Antônio Pizzonia", "code": "PIZ", "nat": "BRA", "era": "90s-00s", "team": "Williams", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 68, "stats": {"ryc": 70, "zat": 68, "pre": 68, "des": 67, "obr": 67, "zku": 68}, "titles": 0, "wins": 0, "number": 4, "helmet": ["#16a34a", "#2563eb"], "bio": "Jungle Boy. Držitel řady rekordů v rychlosti během testů BMW Williams."},
  {"id": "caf", "wiki": "Alex_Caffi", "name": "Alex Caffi", "code": "CAF", "nat": "ITA", "era": "80s-90s", "team": "Dallara", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 68, "stats": {"ryc": 69, "zat": 68, "pre": 68, "des": 68, "obr": 68, "zku": 70}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#ffffff", "#2563eb"], "bio": "Italský outsider, který v ulicích Phoenixu 1989 a Monaka 1990 dotáhl Dallaru na 4. a 5. místo."},
  {"id": "sir", "wiki": "Sergey_Sirotkin", "name": "Sergey Sirotkin", "code": "SIR", "nat": "RUS", "era": "10s-20s", "team": "Williams", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 68, "stats": {"ryc": 69, "zat": 68, "pre": 68, "des": 67, "obr": 68, "zku": 68}, "titles": 0, "wins": 0, "number": 35, "helmet": ["#1e3a8a", "#dc2626"], "bio": "Ruský inženýr-závodník Williamsu, který v obtížném voze FW41 vybojoval bod v Monze."},
  {"id": "mon2", "wiki": "Tiago_Monteiro", "name": "Tiago Monteiro", "code": "MON", "nat": "POR", "era": "90s-00s", "team": "Jordan", "teamColor": "#eab308", "rarity": "BRONZE", "ovr": 68, "stats": {"ryc": 68, "zat": 68, "pre": 67, "des": 67, "obr": 69, "zku": 71}, "titles": 0, "wins": 0, "number": 18, "helmet": ["#16a34a", "#dc2626"], "bio": "První Portugalec na pódiu F1 (GP USA 2005) a rekordman v počtu dojetých závodů v řadě."},
  {"id": "kat", "wiki": "Ukyo_Katayama", "name": "Ukyo Katayama", "code": "KAT", "nat": "JPN", "era": "90s-00s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 68, "stats": {"ryc": 70, "zat": 68, "pre": 68, "des": 68, "obr": 66, "zku": 69}, "titles": 0, "wins": 0, "number": 3, "helmet": ["#ffffff", "#dc2626"], "bio": "Populární japonský jezdec Tyrrellu s několika kvalifikačními top-6 výkony v roce 1994."},
  {"id": "reb", "wiki": "Héctor_Rebaque", "name": "Héctor Rebaque", "code": "REB", "nat": "MEX", "era": "70s-80s", "team": "Brabham", "teamColor": "#0284c7", "rarity": "BRONZE", "ovr": 67, "stats": {"ryc": 67, "zat": 67, "pre": 67, "des": 66, "obr": 67, "zku": 69}, "titles": 0, "wins": 0, "number": 6, "helmet": ["#16a34a", "#dc2626"], "bio": "Mexický závodník a týmový parťák Nelsona Piqueta při jeho prvním titulu s Brabhamem 1981."},
  {"id": "sar", "wiki": "Logan_Sargeant", "name": "Logan Sargeant", "code": "SAR", "nat": "USA", "era": "Modern", "team": "Williams", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 66, "stats": {"ryc": 67, "zat": 66, "pre": 65, "des": 65, "obr": 65, "zku": 66}, "titles": 0, "wins": 0, "number": 2, "helmet": ["#1d4ed8", "#dc2626"], "bio": "Americký jezdec Williamsu, který získal svůj jediný mistrovský bod na domácím okruhu COTA."},
  {"id": "per2", "wiki": "Luis_Pérez-Sala", "name": "Luis Pérez-Sala", "code": "PER", "nat": "ESP", "era": "80s-90s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 66, "stats": {"ryc": 67, "zat": 66, "pre": 66, "des": 65, "obr": 66, "zku": 67}, "titles": 0, "wins": 0, "number": 24, "helmet": ["#dc2626", "#facc15"], "bio": "Španělský průkopník konce osmdesátých let, bodující za skromnou stáj Minardi v Silverstonu."},
  {"id": "dig", "wiki": "Lucas_di_Grassi", "name": "Lucas di Grassi", "code": "DIG", "nat": "BRA", "era": "10s-20s", "team": "Virgin", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 66, "stats": {"ryc": 67, "zat": 66, "pre": 66, "des": 66, "obr": 66, "zku": 68}, "titles": 0, "wins": 0, "number": 25, "helmet": ["#16a34a", "#facc15"], "bio": "Pilot týmu Virgin Racing 2010 a pozdější mistr světa elektrické Formule E."},
  {"id": "tar", "wiki": "Gabriele_Tarquini", "name": "Gabriele Tarquini", "code": "TAR", "nat": "ITA", "era": "80s-90s", "team": "AGS", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 66, "stats": {"ryc": 67, "zat": 66, "pre": 66, "des": 66, "obr": 66, "zku": 69}, "titles": 0, "wins": 0, "number": 40, "helmet": ["#ffffff", "#2563eb"], "bio": "Veterán předkvalifikací F1 s jediným mistrovským bodem z Mexika 1989 a pozdější král WTCC."},
  {"id": "dam", "wiki": "Jérôme_d'Ambrosio", "name": "Jérôme d'Ambrosio", "code": "DAM", "nat": "BEL", "era": "10s-20s", "team": "Virgin", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 66, "stats": {"ryc": 66, "zat": 66, "pre": 66, "des": 66, "obr": 66, "zku": 67}, "titles": 0, "wins": 0, "number": 25, "helmet": ["#dc2626", "#facc15"], "bio": "Belgický jezdec Marussia Virgin a náhradník u Lotusu v GP Itálie 2012."},
  {"id": "alb3", "wiki": "Christijan_Albers", "name": "Christijan Albers", "code": "ALB", "nat": "NED", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 66, "stats": {"ryc": 67, "zat": 66, "pre": 66, "des": 65, "obr": 66, "zku": 67}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#ea580c", "#ffffff"], "bio": "Nizozemský pilot Minardi, Midlandu a Spykeru v sezónách 2005–2007."},
  {"id": "spe", "wiki": "Scott_Speed", "name": "Scott Speed", "code": "SPE", "nat": "USA", "era": "90s-00s", "team": "Toro Rosso", "teamColor": "#1e3a8a", "rarity": "BRONZE", "ovr": 66, "stats": {"ryc": 67, "zat": 66, "pre": 66, "des": 65, "obr": 65, "zku": 66}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#1d4ed8", "#dc2626"], "bio": "Americký talent programu Red Bull a pilot Scuderia Toro Rosso v letech 2006–2007."},
  {"id": "lat", "wiki": "Nicholas_Latifi", "name": "Nicholas Latifi", "code": "LAT", "nat": "CAN", "era": "Modern", "team": "Williams", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 65, "zat": 65, "pre": 64, "des": 67, "obr": 65, "zku": 67}, "titles": 0, "wins": 0, "number": 6, "helmet": ["#dc2626", "#ffffff"], "bio": "Kanadský pilot Williamsu, který bodoval v chaotické Velké ceně Maďarska 2021."},
  {"id": "chi", "wiki": "Max_Chilton", "name": "Max Chilton", "code": "CHI", "nat": "GBR", "era": "10s-20s", "team": "Marussia", "teamColor": "#b91c1c", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 65, "zat": 65, "pre": 64, "des": 65, "obr": 66, "zku": 67}, "titles": 0, "wins": 0, "number": 4, "helmet": ["#1e3a8a", "#dc2626"], "bio": "Britský pilot Marussie, který dokázal dojet do cíle ve všech 25 úvodních závodech své kariéry."},
  {"id": "bur", "wiki": "Luciano_Burti", "name": "Luciano Burti", "code": "BUR", "nat": "BRA", "era": "90s-00s", "team": "Prost", "teamColor": "#1d4ed8", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 66, "zat": 65, "pre": 65, "des": 65, "obr": 64, "zku": 65}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#16a34a", "#facc15"], "bio": "Brazilský pilot Jaguaru a týmu Prost Grand Prix na přelomu tisíciletí."},
  {"id": "pfit", "wiki": "Pietro_Fittipaldi", "name": "Pietro Fittipaldi", "code": "FIT", "nat": "BRA", "era": "Modern", "team": "Haas", "teamColor": "#ef4444", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 66, "zat": 65, "pre": 65, "des": 64, "obr": 65, "zku": 65}, "titles": 0, "wins": 0, "number": 51, "helmet": ["#111827", "#f97316"], "bio": "Vnuk dvojnásobného mistra světa Emersona, jenž dvakrát startoval za tým Haas F1."},
  {"id": "pic", "wiki": "Charles_Pic", "name": "Charles Pic", "code": "PIC", "nat": "FRA", "era": "10s-20s", "team": "Caterham", "teamColor": "#15803d", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 66, "zat": 65, "pre": 65, "des": 64, "obr": 65, "zku": 65}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#2563eb", "#ffffff"], "bio": "Francouzský nováček v týmech Marussia a Caterham ze začátku minulé dekády."},
  {"id": "vdg", "wiki": "Giedo_van_der_Garde", "name": "Giedo van der Garde", "code": "VDG", "nat": "NED", "era": "10s-20s", "team": "Caterham", "teamColor": "#15803d", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 66, "zat": 65, "pre": 65, "des": 66, "obr": 64, "zku": 66}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#ea580c", "#111827"], "bio": "Nizozemský pilot Caterhamu, který zaujal třetím místem v mokré kvalifikaci Q1 ve Spa 2013."},
  {"id": "mon3", "wiki": "Franck_Montagny", "name": "Franck Montagny", "code": "MON", "nat": "FRA", "era": "90s-00s", "team": "Super Aguri", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 66, "zat": 65, "pre": 65, "des": 65, "obr": 64, "zku": 66}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#2563eb", "#ffffff"], "bio": "Francouzský testovací jezdec Renaultu a závodní pilot týmu Super Aguri v roce 2006."},
  {"id": "fir", "wiki": "Ralph_Firman", "name": "Ralph Firman", "code": "FIR", "nat": "IRL", "era": "90s-00s", "team": "Jordan", "teamColor": "#eab308", "rarity": "BRONZE", "ovr": 65, "stats": {"ryc": 66, "zat": 65, "pre": 65, "des": 64, "obr": 64, "zku": 65}, "titles": 0, "wins": 0, "number": 12, "helmet": ["#16a34a", "#ffffff"], "bio": "Šampion japonské Formule Nippon a bodující pilot týmu Jordan v GP Španělska 2003."},
  {"id": "ste2", "wiki": "Will_Stevens", "name": "Will Stevens", "code": "STE", "nat": "GBR", "era": "10s-20s", "team": "Manor", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 64, "stats": {"ryc": 64, "zat": 64, "pre": 64, "des": 64, "obr": 64, "zku": 65}, "titles": 0, "wins": 0, "number": 28, "helmet": ["#1e3a8a", "#dc2626"], "bio": "Britský jezdec týmů Caterham a Manor Marussia a dvojnásobný vítěz kategorie v Le Mans."},
  {"id": "mer", "wiki": "Roberto_Merhi", "name": "Roberto Merhi", "code": "MER", "nat": "ESP", "era": "10s-20s", "team": "Manor", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 64, "stats": {"ryc": 65, "zat": 64, "pre": 64, "des": 64, "obr": 63, "zku": 64}, "titles": 0, "wins": 0, "number": 98, "helmet": ["#dc2626", "#facc15"], "bio": "Španělský šampion Formule 3 Euro Series a pilot skromného týmu Manor Marussia 2015."},
  {"id": "ber2", "wiki": "Enrique_Bernoldi", "name": "Enrique Bernoldi", "code": "BER", "nat": "BRA", "era": "90s-00s", "team": "Arrows", "teamColor": "#f97316", "rarity": "BRONZE", "ovr": 64, "stats": {"ryc": 65, "zat": 64, "pre": 64, "des": 63, "obr": 68, "zku": 65}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#16a34a", "#facc15"], "bio": "Brazilský jezdec Arrows, který v Monaku 2001 přes 35 kol bránil Davida Coultharda v McLarenu."},
  {"id": "bad", "wiki": "Luca_Badoer", "name": "Luca Badoer", "code": "BAD", "nat": "ITA", "era": "90s-00s", "team": "Ferrari", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 64, "stats": {"ryc": 64, "zat": 64, "pre": 63, "des": 64, "obr": 64, "zku": 69}, "titles": 0, "wins": 0, "number": 3, "helmet": ["#dc2626", "#ffffff"], "bio": "Rekordman v počtu závodů bez zisku bodu a dlouholetý šéftestovač Ferrari z éry 2009."},
  {"id": "bru2", "wiki": "Gianmaria_Bruni", "name": "Gianmaria Bruni", "code": "BRU", "nat": "ITA", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 64, "stats": {"ryc": 65, "zat": 64, "pre": 64, "des": 64, "obr": 63, "zku": 64}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#dc2626", "#1e3a8a"], "bio": "Italský jezdec Minardi v sezóně 2004 a pozdější několikanásobný vítěz GT tříd v Le Mans."},
  {"id": "pan2", "wiki": "Giorgio_Pantano", "name": "Giorgio Pantano", "code": "PAN", "nat": "ITA", "era": "90s-00s", "team": "Jordan", "teamColor": "#eab308", "rarity": "BRONZE", "ovr": 64, "stats": {"ryc": 65, "zat": 64, "pre": 64, "des": 63, "obr": 63, "zku": 64}, "titles": 0, "wins": 0, "number": 19, "helmet": ["#2563eb", "#dc2626"], "bio": "Šampion GP2 Series 2008 a pilot týmu Jordan Grand Prix ze sezóny 2004."},
  {"id": "eng", "wiki": "Tomáš_Enge", "name": "Tomáš Enge", "code": "ENG", "nat": "CZE", "era": "90s-00s", "team": "Prost", "teamColor": "#1d4ed8", "rarity": "BRONZE", "ovr": 64, "stats": {"ryc": 66, "zat": 64, "pre": 64, "des": 64, "obr": 63, "zku": 65}, "titles": 0, "wins": 0, "number": 22, "helmet": ["#dc2626", "#2563eb"], "bio": "Historicky první a dosud jediný český jezdec ve Formuli 1 — v roce 2001 odjel tři GP za stáj Prost."},
  {"id": "cam", "wiki": "Adrián_Campos", "name": "Adrián Campos", "code": "CAM", "nat": "ESP", "era": "80s-90s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 63, "stats": {"ryc": 64, "zat": 63, "pre": 63, "des": 62, "obr": 62, "zku": 64}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#dc2626", "#facc15"], "bio": "Španělský pilot Minardi a pozdější objevitel Fernanda Alonsa i zakladatel týmu Campos Racing."},
  {"id": "cha", "wiki": "Karun_Chandhok", "name": "Karun Chandhok", "code": "CHA", "nat": "IND", "era": "10s-20s", "team": "Hispania", "teamColor": "#475569", "rarity": "BRONZE", "ovr": 63, "stats": {"ryc": 63, "zat": 63, "pre": 63, "des": 63, "obr": 63, "zku": 65}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#f97316", "#16a34a"], "bio": "Indický pilot týmu Hispania Racing a Team Lotus, dnes oblíbený analytik přenosů F1."},
  {"id": "kar", "wiki": "Narain_Karthikeyan", "name": "Narain Karthikeyan", "code": "KAR", "nat": "IND", "era": "90s-00s", "team": "Jordan", "teamColor": "#eab308", "rarity": "BRONZE", "ovr": 63, "stats": {"ryc": 64, "zat": 63, "pre": 63, "des": 62, "obr": 63, "zku": 64}, "titles": 0, "wins": 0, "number": 19, "helmet": ["#f97316", "#2563eb"], "bio": "Historicky první indický jezdec ve Formuli 1 a čtvrtý v GP USA 2005 za tým Jordan."},
  {"id": "fri", "wiki": "Patrick_Friesacher", "name": "Patrick Friesacher", "code": "FRI", "nat": "AUT", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 63, "stats": {"ryc": 63, "zat": 63, "pre": 63, "des": 63, "obr": 63, "zku": 64}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#dc2626", "#ffffff"], "bio": "Rakouský pilot Minardi v roce 2005, jenž na okruhu v Indianapolis získal 3 mistrovské body."},
  {"id": "bai", "wiki": "Julian_Bailey", "name": "Julian Bailey", "code": "BAI", "nat": "GBR", "era": "80s-90s", "team": "Lotus", "teamColor": "#15803d", "rarity": "BRONZE", "ovr": 62, "stats": {"ryc": 62, "zat": 62, "pre": 62, "des": 62, "obr": 62, "zku": 63}, "titles": 0, "wins": 0, "number": 12, "helmet": ["#1e3a8a", "#ffffff"], "bio": "Britský pilot Tyrrellu a Lotusu, jenž v Imole 1991 vybojoval 6. místo a svůj jediný bod v F1."},
  {"id": "mar", "wiki": "Tarso_Marques", "name": "Tarso Marques", "code": "MAR", "nat": "BRA", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 62, "stats": {"ryc": 63, "zat": 62, "pre": 62, "des": 62, "obr": 61, "zku": 62}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#16a34a", "#facc15"], "bio": "Brazilský pilot Minardi, po jehož boku v Melbourne 2001 debutoval Fernando Alonso."},
  {"id": "tue", "wiki": "Esteban_Tuero", "name": "Esteban Tuero", "code": "TUE", "nat": "ARG", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 62, "stats": {"ryc": 63, "zat": 62, "pre": 62, "des": 62, "obr": 61, "zku": 61}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#38bdf8", "#ffffff"], "bio": "Argentinský mladík, jenž v sezóně 1998 v devatenácti letech nastoupil za stáj Minardi."},
  {"id": "har2", "wiki": "Rio_Haryanto", "name": "Rio Haryanto", "code": "HAR", "nat": "INA", "era": "10s-20s", "team": "Manor", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 62, "stats": {"ryc": 63, "zat": 62, "pre": 62, "des": 62, "obr": 61, "zku": 62}, "titles": 0, "wins": 0, "number": 88, "helmet": ["#dc2626", "#ffffff"], "bio": "Historicky první indonéský pilot ve Formuli 1 v barvách týmu Manor Racing 2016."},
  {"id": "bau", "wiki": "Zsolt_Baumgartner", "name": "Zsolt Baumgartner", "code": "BAU", "nat": "HUN", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 62, "stats": {"ryc": 62, "zat": 62, "pre": 62, "des": 62, "obr": 62, "zku": 63}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#16a34a", "#dc2626"], "bio": "První a jediný maďarský pilot v F1, jenž v Detroitu/Indianapolis 2004 vybojoval bod pro Minardi."},
  {"id": "maz2", "wiki": "Gastón_Mazzacane", "name": "Gastón Mazzacane", "code": "MAZ", "nat": "ARG", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 61, "stats": {"ryc": 61, "zat": 61, "pre": 61, "des": 61, "obr": 61, "zku": 62}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#38bdf8", "#ffffff"], "bio": "Argentinský pilot Minardi a Prostu z přelomu století s působivým 8. místem v Evropě 2000."},
  {"id": "yoo", "wiki": "Alex_Yoong", "name": "Alex Yoong", "code": "YOO", "nat": "MAS", "era": "90s-00s", "team": "Minardi", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 60, "stats": {"ryc": 60, "zat": 60, "pre": 60, "des": 60, "obr": 60, "zku": 61}, "titles": 0, "wins": 0, "number": 22, "helmet": ["#1e3a8a", "#facc15"], "bio": "První malajsijský závodník ve Formuli 1 se 7. místem v chaotické GP Austrálie 2002."},
  {"id": "yam", "wiki": "Sakon_Yamamoto", "name": "Sakon Yamamoto", "code": "YAM", "nat": "JPN", "era": "90s-00s", "team": "Spyker", "teamColor": "#f97316", "rarity": "BRONZE", "ovr": 60, "stats": {"ryc": 60, "zat": 60, "pre": 60, "des": 60, "obr": 60, "zku": 61}, "titles": 0, "wins": 0, "number": 21, "helmet": ["#dc2626", "#ffffff"], "bio": "Japonský jezdec týmů Super Aguri, Spyker a Hispania Racing z přelomu let 2006–2010."},
  {"id": "mcc", "wiki": "Perry_McCarthy", "name": "Perry McCarthy", "code": "MCC", "nat": "GBR", "era": "80s-90s", "team": "Andrea Moda", "teamColor": "#111827", "rarity": "BRONZE", "ovr": 59, "stats": {"ryc": 60, "zat": 59, "pre": 59, "des": 59, "obr": 58, "zku": 60}, "titles": 0, "wins": 0, "number": 35, "helmet": ["#111827", "#ffffff"], "bio": "Kultovní Brit z nechvalně proslulého týmu Andrea Moda 1992 a původní tajemný Stig z Top Gearu."},
  {"id": "ros2", "wiki": "Ricardo_Rosset", "name": "Ricardo Rosset", "code": "ROS", "nat": "BRA", "era": "90s-00s", "team": "Tyrrell", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 59, "stats": {"ryc": 59, "zat": 59, "pre": 59, "des": 59, "obr": 59, "zku": 60}, "titles": 0, "wins": 0, "number": 20, "helmet": ["#16a34a", "#facc15"], "bio": "Brazilský pilot Footworku, Loly a Tyrrellu, přezdívaný pamětníky jako král neúspěšných kvalifikací."},
  {"id": "maz", "wiki": "Nikita_Mazepin", "name": "Nikita Mazepin", "code": "MAZ", "nat": "RUS", "era": "Modern", "team": "Haas", "teamColor": "#ef4444", "rarity": "BRONZE", "ovr": 59, "stats": {"ryc": 60, "zat": 58, "pre": 59, "des": 57, "obr": 58, "zku": 58}, "titles": 0, "wins": 0, "number": 9, "helmet": ["#1e3a8a", "#dc2626"], "bio": "Ruský pilot Haas F1 ze sezóny 2021, známý sérií smyků na každém okruhu šampionátu."},
  {"id": "ide", "wiki": "Yuji_Ide", "name": "Yuji Ide", "code": "IDE", "nat": "JPN", "era": "90s-00s", "team": "Super Aguri", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 58, "stats": {"ryc": 59, "zat": 58, "pre": 58, "des": 57, "obr": 57, "zku": 58}, "titles": 0, "wins": 0, "number": 23, "helmet": ["#ffffff", "#dc2626"], "bio": "Pilot týmu Super Aguri z roku 2006, jenž po čtyřech startech přišel o superlicenci FIA."},
  {"id": "ino", "wiki": "Taki_Inoue", "name": "Taki Inoue", "code": "INO", "nat": "JPN", "era": "90s-00s", "team": "Footwork", "teamColor": "#dc2626", "rarity": "BRONZE", "ovr": 58, "stats": {"ryc": 58, "zat": 58, "pre": 58, "des": 58, "obr": 58, "zku": 59}, "titles": 0, "wins": 0, "number": 10, "helmet": ["#ffffff", "#dc2626"], "bio": "Nejvtipnější kultovní smolař historie F1, kterého v Monaku a na Hungaroringu srazilo i zaváděcí auto."},
  {"id": "del", "wiki": "Jean-Denis_Délétraz", "name": "Jean-Denis Délétraz", "code": "DEL", "nat": "SUI", "era": "90s-00s", "team": "Pacific", "teamColor": "#2563eb", "rarity": "BRONZE", "ovr": 57, "stats": {"ryc": 57, "zat": 57, "pre": 57, "des": 57, "obr": 57, "zku": 58}, "titles": 0, "wins": 0, "number": 17, "helmet": ["#dc2626", "#ffffff"], "bio": "Švýcarský pay-driver z poloviny devadesátých let v kokpitech Larrousse a Pacificu."}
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
    UAE: `<rect width="24" height="5.34" fill="#00732f"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#111"/><rect width="6.5" height="16" fill="#ff0000"/>`,
    RSA: `<rect width="24" height="5.5" fill="#e03c31"/><rect y="10.5" width="24" height="5.5" fill="#001489"/><path d="M0,0 L11,8 L0,16" fill="#000"/><path d="M0,1.5 L9.5,8 L0,14.5 M9.5,8 H24" fill="none" stroke="#fff" stroke-width="4.2"/><path d="M0,1.5 L9.5,8 L0,14.5 M9.5,8 H24" fill="none" stroke="#007749" stroke-width="2.6"/><path d="M0,2.3 L7.8,8 L0,13.7" fill="none" stroke="#ffb81c" stroke-width="1.1"/>`,
    SWE: `<rect width="24" height="16" fill="#006aa7"/><rect x="6.5" width="3.5" height="16" fill="#fecc00"/><rect y="6.25" width="24" height="3.5" fill="#fecc00"/>`,
    SUI: `<rect width="24" height="16" fill="#d52b1e"/><rect x="10.2" y="3.2" width="3.6" height="9.6" fill="#fff"/><rect x="7.2" y="6.2" width="9.6" height="3.6" fill="#fff"/>`,
    RUS: `<rect width="24" height="5.34" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0039a6"/><rect y="10.66" width="24" height="5.34" fill="#d52b1e"/>`,
    VEN: `<rect width="24" height="5.34" fill="#cf142b"/><rect y="5.33" width="24" height="5.34" fill="#00247d"/><rect width="24" height="5.34" fill="#ffcc00"/><circle cx="12" cy="7.5" r="0.8" fill="#fff"/><circle cx="9.2" cy="8.4" r="0.8" fill="#fff"/><circle cx="14.8" cy="8.4" r="0.8" fill="#fff"/>`,
    IND: `<rect width="24" height="5.34" fill="#ff9933"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#138808"/><circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" stroke-width="0.9"/>`,
    POR: `<rect width="9.6" height="16" fill="#006600"/><rect x="9.6" width="14.4" height="16" fill="#ff0000"/><circle cx="9.6" cy="8" r="3" fill="#ff0" stroke="#c00" stroke-width="0.7"/>`,
    HUN: `<rect width="24" height="5.34" fill="#cd2a3e"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.66" width="24" height="5.34" fill="#436f4d"/>`,
    MAS: `<rect width="24" height="16" fill="#cc0001"/><path d="M0,2.2 H24 M0,4.5 H24 M0,6.8 H24 M0,9.1 H24 M0,11.4 H24 M0,13.7 H24" stroke="#fff" stroke-width="1.1"/><rect width="12" height="9" fill="#010066"/><circle cx="5.4" cy="4.5" r="2.5" fill="#fc0"/><circle cx="6.3" cy="4.5" r="2" fill="#010066"/>`,
    INA: `<rect width="24" height="8" fill="#ce1126"/><rect y="8" width="24" height="8" fill="#fff"/>`,
    IRL: `<rect width="8" height="16" fill="#169b62"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#ff883e"/>`,
    CZE: `<rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#d7141a"/><polygon points="0,0 12,8 0,16" fill="#11457e"/>`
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
    rates: { BRONZE: 88, SILVER: 11.5, GOLD_RARE: 0.5, HERO: 0, ICON: 0 },
    desc: '3 karty jezdců (57–72 OVR základ). Ideální skauting pro start stáje a plnění SBC.'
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
    rates: { BRONZE: 30, SILVER: 65, GOLD_RARE: 4.8, HERO: 0.2, ICON: 0 },
    desc: '3 karty s garancí min. Stříbrného pilota (73–80 OVR) a vzácnou šancí na Gold Rare.'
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
    rates: { BRONZE: 0, SILVER: 42, GOLD_RARE: 53, HERO: 4.5, ICON: 0.5 },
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
    rates: { BRONZE: 0, SILVER: 14, GOLD_RARE: 46, HERO: 35, ICON: 5 },
    desc: '3 elitní karty. 100% garantovaný HERO nebo ICON Walkout v tunelu.'
  },
  {
    id: 'icon',
    name: 'F1 Golden Vault ICON',
    czSub: 'Síň slávy 1950–2026',
    price: 135000,
    count: 1,
    img: './assets/images/pack-icon.png',
    foilBg: 'linear-gradient(155deg, #e5c158 0%, #6b4e11 48%, #100e08 82%, #f5d77f 100%)',
    accent: '#d4af37',
    glow: 'rgba(212, 175, 55, 0.6)',
    rates: { BRONZE: 0, SILVER: 0, GOLD_RARE: 0, HERO: 48, ICON: 52 },
    desc: '1 mistrovská karta ze Zlatého trezoru — 52% šance na 92–97 ICON legendu.'
  }
];

const DIFFICULTIES = {
  amateur: { id: 'amateur', name: 'Amateur', peppers: 1, aiBonus: -1.2, aiErs: false, rewardMult: 0.85, desc: 'Mírnější tempo soupeřů pro rozjezd nové stáje.' },
  pro:     { id: 'pro',     name: 'Pro',     peppers: 2, aiBonus: 2.4,  aiErs: true,  rewardMult: 1.25, desc: 'Autentické tempo FIA F1. Soupeři využívají ERS i strategii pneumatik.' },
  legend:  { id: 'legend',  name: 'FIA Master', peppers: 3, aiBonus: 5.4, aiErs: true, rewardMult: 1.75, desc: 'Neúprosné mistrovské tempo, agresivní undercuty a trestání chyb.' }
};

const SEASON_CALENDAR = [
  {"id": "bahrain", "code": "SAK", "estYear": 2004, "name": "GP Bahrajnu", "track": "Bahrain International Circuit", "location": "Sakhir, Bahrajn", "nat": "BHR", "type": "Pouštní noční okruh · Tvrdé brzdné zóny", "idealAero": 5, "idealSusp": 6, "laps": 10, "rainChance": 0.05, "reward": 4200, "color": "#e10600", "lengthKm": "5.412 km", "corners": 15, "drsZones": 3, "firstGp": 2004, "topSpeed": "329 km/h", "lapRecord": "1:31.447 · P. de la Rosa (2005)", "funFact": "Přestože leží uprostřed pouště, v roce 2014 se tu jelo poprvé pod 495 stožáry umělého osvětlení a samotný asfalt je před závodem postřikován proti navátému písku.", "pts": [[0.14, 0.82], [0.44, 0.82], [0.72, 0.82], [0.74, 0.72], [0.58, 0.7], [0.6, 0.56], [0.82, 0.62], [0.9, 0.48], [0.86, 0.26], [0.72, 0.22], [0.68, 0.38], [0.54, 0.36], [0.52, 0.2], [0.32, 0.18], [0.22, 0.28], [0.32, 0.44], [0.24, 0.54], [0.12, 0.66], [0.12, 0.76]], "topWinners": [{"id": "ham", "label": "Lewis Hamilton (5×)"}, {"id": "vet", "label": "Sebastian Vettel (4×)"}, {"id": "ver", "label": "Max Verstappen (2×)"}], "iconicMoments": [{"year": 2014, "title": "Duel v poušti pod reflektory", "drivers": ["ham", "ros"], "desc": "Hamilton a Rosberg sváděli kolo na kolo souboj o každý centimetr asfaltu v první noční GP Bahrajnu."}, {"year": 2020, "title": "Fénix z plamenů v T3", "drivers": ["gro"], "desc": "Romain Grosjean zázrakem vystoupil z hořícího vraku po nárazu v rychlosti 192 km/h."}]},
  {"id": "imola", "code": "IMO", "estYear": 1953, "name": "GP Emilia Romagna", "track": "Autodromo Enzo e Dino Ferrari", "location": "Imola, Itálie", "nat": "ITA", "type": "Klasický technický okruh · Štěrk za obrubníky", "idealAero": 7, "idealSusp": 6, "laps": 10, "rainChance": 0.25, "reward": 4800, "color": "#10b981", "lengthKm": "4.909 km", "corners": 19, "drsZones": 1, "firstGp": 1980, "topSpeed": "324 km/h", "lapRecord": "1:15.484 · L. Hamilton (2020)", "funFact": "Imola je jedním z mála okruhů F1, na kterém se jezdí proti směru hodinových ručiček. Zatáčky Tamburello, Piratella a Acque Minerali neodpouštějí jedinou chybu.", "pts": [[0.2, 0.74], [0.44, 0.76], [0.62, 0.8], [0.72, 0.72], [0.82, 0.72], [0.88, 0.58], [0.86, 0.42], [0.76, 0.34], [0.66, 0.22], [0.54, 0.26], [0.52, 0.38], [0.4, 0.22], [0.26, 0.24], [0.18, 0.34], [0.16, 0.48], [0.12, 0.62], [0.14, 0.72]], "topWinners": [{"id": "msc", "label": "Michael Schumacher (7×)"}, {"id": "sen", "label": "Ayrton Senna (3×)"}, {"id": "pro", "label": "Alain Prost (3×)"}], "iconicMoments": [{"year": 2005, "title": "13 kol absolutního tlaku", "drivers": ["alo", "msc"], "desc": "Fernando Alonso odolával v posledních 13 kolech náporu Michaela Schumachera o pouhých 0,215 s v cíli."}, {"year": 1982, "title": "Vnitřní duel Ferrari v Tose", "drivers": ["gvi", "pir"], "desc": "Kontroverzní souboj Gillese Villeneuva a Didiera Pironiho navždy vstoupil do historie Scuderie."}]},
  {"id": "monaco", "code": "MCO", "estYear": 1929, "name": "GP Monaka", "track": "Circuit de Monaco", "location": "Monte Carlo, Monako", "nat": "MON", "type": "Maximální přítlak · Úzké městské uličky", "idealAero": 10, "idealSusp": 4, "laps": 12, "rainChance": 0.2, "reward": 6200, "color": "#d4af37", "lengthKm": "3.337 km", "corners": 19, "drsZones": 1, "firstGp": 1950, "topSpeed": "290 km/h", "lapRecord": "1:12.909 · L. Hamilton (2021)", "funFact": "Nejkratší a nejpomalejší zatáčka celé sezóny — vlásenka Fairmont se jede rychlostí pouhých 48 km/h. Monoposty zde mají speciálně upravený rejd řízení.", "pts": [[0.18, 0.62], [0.38, 0.64], [0.46, 0.54], [0.52, 0.36], [0.62, 0.22], [0.76, 0.2], [0.84, 0.3], [0.74, 0.38], [0.89, 0.42], [0.89, 0.52], [0.76, 0.48], [0.82, 0.64], [0.7, 0.74], [0.52, 0.74], [0.44, 0.68], [0.38, 0.78], [0.28, 0.78], [0.22, 0.71], [0.16, 0.82], [0.1, 0.74], [0.11, 0.61]], "topWinners": [{"id": "sen", "label": "Ayrton Senna (6×)"}, {"id": "ghi", "label": "Graham Hill (5×)"}, {"id": "msc", "label": "Michael Schumacher (5×)"}], "iconicMoments": [{"year": 1996, "title": "Pouze 3 vozy v cíli", "drivers": ["pan", "cou"], "desc": "Za průtrže mračen odpadlo 18 z 21 jezdců — Olivier Panis s Ligierem šokoval svět ze 14. místa."}, {"year": 1988, "title": "Kvalifikační trans Ayrtona Senny", "drivers": ["sen", "pro"], "desc": "Senna nadělil Alainu Prostovi 1,427 sekundy v ulicích knížectví a popsal pocit jízdy mimo realitu."}]},
  {"id": "silverstone", "code": "SIL", "estYear": 1948, "name": "GP Velké Británie", "track": "Silverstone Circuit", "location": "Northamptonshire, Velká Británie", "nat": "GBR", "type": "Vysokorychlostní aero pasáže · Maggotts & Becketts", "idealAero": 6, "idealSusp": 7, "laps": 10, "rainChance": 0.45, "reward": 5800, "color": "#2563eb", "lengthKm": "5.891 km", "corners": 18, "drsZones": 2, "firstGp": 1950, "topSpeed": "331 km/h", "lapRecord": "1:27.097 · M. Verstappen (2020)", "funFact": "V Silverstonu odstartoval 13. května 1950 historicky úplně první mistrovský závod Formule 1 na betonových ranvejích bývalého letiště RAF.", "pts": [[0.24, 0.82], [0.44, 0.82], [0.54, 0.74], [0.42, 0.65], [0.32, 0.54], [0.22, 0.44], [0.22, 0.28], [0.36, 0.2], [0.56, 0.22], [0.74, 0.18], [0.88, 0.24], [0.88, 0.36], [0.76, 0.42], [0.86, 0.54], [0.82, 0.7], [0.68, 0.78], [0.6, 0.84], [0.42, 0.84]], "topWinners": [{"id": "ham", "label": "Lewis Hamilton (9×)"}, {"id": "cla", "label": "Jim Clark (5×)"}, {"id": "pro", "label": "Alain Prost (5×)"}], "iconicMoments": [{"year": 1950, "title": "Zrození mistrovství světa F1", "drivers": ["far", "fan"], "desc": "Před britskou královskou rodinou vyhrál Nino Farina historicky úplně první závod Formule 1."}, {"year": 2022, "title": "Čtyřboj posledních kol", "drivers": ["sai", "lec", "ham"], "desc": "Carlos Sainz slavil první výhru, zatímco Leclerc, Pérez a Hamilton sváděli epické manévry v Clubu."}]},
  {"id": "spa", "code": "SPA", "estYear": 1921, "name": "GP Belgie", "track": "Circuit de Spa-Francorchamps", "location": "Stavelot, Ardeny, Belgie", "nat": "BEL", "type": "Nejdelší okruh F1 · Eau Rouge & Ardenské klima", "idealAero": 4, "idealSusp": 4, "laps": 10, "rainChance": 0.65, "reward": 6500, "color": "#f59e0b", "lengthKm": "7.004 km", "corners": 19, "drsZones": 2, "firstGp": 1950, "topSpeed": "342 km/h", "lapRecord": "1:44.701 · S. Pérez (2024)", "funFact": "Sedmikilometrový okruh v Ardenách má vlastní mikroklima — často prší pouze v zatáčce Les Combes nebo Blanchimont, zatímco na startovní rovince svítí slunce.", "pts": [[0.24, 0.46], [0.14, 0.52], [0.22, 0.68], [0.34, 0.64], [0.56, 0.74], [0.78, 0.82], [0.86, 0.72], [0.88, 0.58], [0.74, 0.56], [0.68, 0.44], [0.78, 0.34], [0.86, 0.22], [0.66, 0.18], [0.52, 0.24], [0.36, 0.28], [0.22, 0.34], [0.16, 0.4], [0.22, 0.42]], "topWinners": [{"id": "msc", "label": "Michael Schumacher (6×)"}, {"id": "sen", "label": "Ayrton Senna (5×)"}, {"id": "ham", "label": "Lewis Hamilton (5×)"}], "iconicMoments": [{"year": 2000, "title": "Předjetí století přes Kemmel", "drivers": ["hak", "msc"], "desc": "Mika Häkkinen v rychlosti 320 km/h obelstil Schumachera po obou stranách o kolo zpět jedoucího Zonty."}, {"year": 1998, "title": "Průtrž mračen a double Jordanu", "drivers": ["dhi", "ral"], "desc": "Po masivní kolizi 13 monopostů po startu dovezl Damon Hill stáji Jordan historický triumf."}]},
  {"id": "monza", "code": "MNZ", "estYear": 1922, "name": "GP Itálie", "track": "Autodromo Nazionale Monza", "location": "Monza, Královský park, Itálie", "nat": "ITA", "type": "Chrám rychlosti · Extrémně nízký přítlak", "idealAero": 1, "idealSusp": 8, "laps": 10, "rainChance": 0.1, "reward": 6800, "color": "#dc2626", "lengthKm": "5.793 km", "corners": 11, "drsZones": 2, "firstGp": 1950, "topSpeed": "355 km/h", "lapRecord": "1:21.046 · R. Barrichello (2004)", "funFact": "Na 80 % délky kola se v Monze jede na plný plyn. Křídla monopostů jsou tenká jako žiletka a maximální rychlost běžně přesahuje 350 km/h.", "pts": [[0.14, 0.78], [0.46, 0.78], [0.76, 0.78], [0.82, 0.78], [0.84, 0.68], [0.9, 0.52], [0.84, 0.4], [0.72, 0.44], [0.68, 0.32], [0.56, 0.2], [0.42, 0.22], [0.36, 0.38], [0.32, 0.5], [0.26, 0.48], [0.22, 0.58], [0.14, 0.66], [0.1, 0.74]], "topWinners": [{"id": "msc", "label": "Michael Schumacher (5×)"}, {"id": "ham", "label": "Lewis Hamilton (5×)"}, {"id": "piq", "label": "Nelson Piquet (4×)"}], "iconicMoments": [{"year": 1971, "title": "Rozdíl jedné setiny sekundy", "drivers": ["pet", "cev"], "desc": "Nejtěsnější dojezd historie F1 — prvních pět monopostů dělilo na pásce pouhých 0,61 s."}, {"year": 2020, "title": "Šokující zázrak v Chrámu rychlosti", "drivers": ["gas", "sai"], "desc": "Pierre Gasly s AlphaTauri udržel dotírajícího Carlose Sainze na McLarenu a vybojoval první triumf."}]},
  {"id": "singapore", "code": "SIN", "estYear": 2008, "name": "GP Singapuru", "track": "Marina Bay Street Circuit", "location": "Marina Bay, Singapur", "nat": "SGP", "type": "Noční městský závod pod 1 600 reflektory", "idealAero": 9, "idealSusp": 5, "laps": 12, "rainChance": 0.3, "reward": 7400, "color": "#0284c7", "lengthKm": "4.940 km", "corners": 19, "drsZones": 4, "firstGp": 2008, "topSpeed": "318 km/h", "lapRecord": "1:34.486 · D. Ricciardo (2024)", "funFact": "Nejnáročnější závod pro lidské tělo v celém roce: vlhkost přes 80 % a teplota v kokpitu přesahující 55 °C stojí piloty až 3 kg tělesné hmotnosti.", "pts": [[0.18, 0.74], [0.44, 0.78], [0.54, 0.72], [0.64, 0.8], [0.8, 0.78], [0.86, 0.62], [0.88, 0.42], [0.78, 0.28], [0.64, 0.2], [0.5, 0.26], [0.42, 0.2], [0.28, 0.28], [0.32, 0.42], [0.2, 0.42], [0.14, 0.54], [0.12, 0.68]], "topWinners": [{"id": "vet", "label": "Sebastian Vettel (5×)"}, {"id": "ham", "label": "Lewis Hamilton (4×)"}, {"id": "alo", "label": "Fernando Alonso (2×)"}], "iconicMoments": [{"year": 2008, "title": "Historicky první noční Grand Prix", "drivers": ["alo", "ros"], "desc": "Centrum Singapuru ozářilo 1 600 světlometů v revoluční noční premiéře šampionátu F1."}, {"year": 2023, "title": "Taktická DRS magie v posledním kole", "drivers": ["sai", "nor", "rus"], "desc": "Carlos Sainz schválně držel Landa Norrise v zóně DRS, aby oba odrazili útok Mercedesů."}]},
  {"id": "suzuka", "code": "SUZ", "estYear": 1962, "name": "GP Japonska", "track": "Suzuka International Racing Course", "location": "Suzuka, prefektura Mie, Japonsko", "nat": "JPN", "type": "Unikátní osmička s nadjezdem · Esíčka & 130R", "idealAero": 8, "idealSusp": 7, "laps": 10, "rainChance": 0.35, "reward": 8000, "color": "#e10600", "lengthKm": "5.807 km", "corners": 18, "drsZones": 1, "firstGp": 1987, "topSpeed": "330 km/h", "lapRecord": "1:30.983 · L. Hamilton (2019)", "funFact": "Jediný okruh Formule 1 ve tvaru osmičky, který navrhl John Hugenholtz původně jako testovací trať značky Honda. Zatáčka 130R se projíždí s přetížením 5G na plný plyn.", "pts": [[0.54, 0.68], [0.78, 0.74], [0.89, 0.66], [0.88, 0.52], [0.76, 0.5], [0.74, 0.38], [0.64, 0.38], [0.6, 0.26], [0.5, 0.2], [0.4, 0.24], [0.44, 0.36], [0.34, 0.44], [0.3, 0.56], [0.16, 0.5], [0.1, 0.34], [0.18, 0.22], [0.34, 0.34], [0.46, 0.46], [0.58, 0.56], [0.6, 0.74], [0.49, 0.72]], "topWinners": [{"id": "msc", "label": "Michael Schumacher (6×)"}, {"id": "ham", "label": "Lewis Hamilton (5×)"}, {"id": "vet", "label": "Sebastian Vettel (4×)"}], "iconicMoments": [{"year": 2005, "title": "Z 17. místa pro vítězství v posledním kole", "drivers": ["rai", "fis"], "desc": "Kimi Räikkönen předvedl stíhací jízdu z chvostu pole a v 1. zatáčce posledního kola zdolal Fisichellu."}, {"year": 1989, "title": "Šikana osudu Prost vs. Senna", "drivers": ["sen", "pro"], "desc": "Nejvypjatější rivalita historie Formule 1 vyvrcholila legendární kolizí v Casio Triangle."}]},
  {"id": "interlagos", "code": "INT", "estYear": 1940, "name": "GP Brazílie", "track": "Autódromo José Carlos Pace", "location": "Interlagos, São Paulo, Brazílie", "nat": "BRA", "type": "Převýšení 43 m · Esíčko Ayrtona Senny", "idealAero": 6, "idealSusp": 5, "laps": 10, "rainChance": 0.55, "reward": 8800, "color": "#10b981", "lengthKm": "4.309 km", "corners": 15, "drsZones": 2, "firstGp": 1973, "topSpeed": "334 km/h", "lapRecord": "1:10.540 · V. Bottas (2018)", "funFact": "Interlagos znamená v portugalštině „Mezi jezery“. Okruh v nadmořské výšce téměř 800 metrů pravidelně přináší nejšílenější dešťové obraty a bitvy o titul až do posledního kola.", "pts": [[0.22, 0.78], [0.14, 0.58], [0.14, 0.42], [0.24, 0.48], [0.22, 0.28], [0.34, 0.2], [0.6, 0.18], [0.84, 0.24], [0.88, 0.4], [0.76, 0.48], [0.62, 0.4], [0.56, 0.54], [0.68, 0.66], [0.5, 0.68], [0.44, 0.54], [0.36, 0.68], [0.54, 0.82], [0.38, 0.84]], "topWinners": [{"id": "pro", "label": "Alain Prost (6×)"}, {"id": "msc", "label": "Michael Schumacher (4×)"}, {"id": "ver", "label": "Max Verstappen (3×)"}], "iconicMoments": [{"year": 2008, "title": "Titul v úplně poslední zatáčce", "drivers": ["ham", "mas", "glo"], "desc": "Felipe Massa projel cílem jako šampion — o 38 sekund později ale Hamiltonovo předjetí Glocka otočilo titul."}, {"year": 1991, "title": "Triumf jen na šestý rychlostní stupeň", "drivers": ["sen", "pat"], "desc": "Ayrton Senna konečně vyhrál doma před brazilskými fanoušky s porouchanou převodovkou v bolestech."}]},
  {"id": "abudhabi", "code": "YAS", "estYear": 2009, "name": "GP Abú Zabí", "track": "Yas Marina Circuit", "location": "Ostrov Yas, Abú Zabí, SAE", "nat": "UAE", "type": "Soumračné velké finále · Podjezd pod hotelem Yas", "idealAero": 5, "idealSusp": 7, "laps": 12, "rainChance": 0.02, "reward": 13500, "color": "#d4af37", "lengthKm": "5.281 km", "corners": 16, "drsZones": 2, "firstGp": 2009, "topSpeed": "335 km/h", "lapRecord": "1:25.637 · K. Magnussen (2024)", "funFact": "Jediný závod F1, který startuje za denního světla a končí pod umělým osvětlením noci — navíc výjezd z boxové uličky vede unikátním podzemním tunelem pod první zatáčkou.", "pts": [[0.18, 0.76], [0.48, 0.78], [0.58, 0.64], [0.68, 0.52], [0.84, 0.58], [0.88, 0.44], [0.76, 0.34], [0.54, 0.24], [0.26, 0.18], [0.14, 0.26], [0.24, 0.42], [0.14, 0.56], [0.26, 0.64], [0.12, 0.72]], "topWinners": [{"id": "ham", "label": "Lewis Hamilton (5×)"}, {"id": "ver", "label": "Max Verstappen (4×)"}, {"id": "vet", "label": "Sebastian Vettel (3×)"}], "iconicMoments": [{"year": 2021, "title": "Rozstřel v posledním kole sezóny", "drivers": ["ver", "ham"], "desc": "Max Verstappen a Lewis Hamilton vjeli do finále s naprostou shodou bodů — rozhodlo poslední kolo."}, {"year": 2010, "title": "První koruna ze třetího místa", "drivers": ["vet", "alo", "web"], "desc": "Sebastian Vettel ovládl Yas Marinu a stal se nejmladším mistrem světa v historii Formule 1."}]}
]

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
  { id:'gtblue', name:'Paddock Factory Racing Blue', primary:'#1e3a8a', secondary:'#e2e8f0', accent:'#e10600', wheel:'#38bdf8' },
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
    poolDesc: 'Zvýšená šance na všech 17 ICON legend (92–97 OVR) a 23 kultovních HERO mistrů.',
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
    subtitle: 'Španělsko · Brazílie · Argentina · Mexiko · Kolumbie · Venezuela',
    titleFont: "'Playfair Display', Georgia, serif",
    accent: '#dc2626',
    pinBg: '#7f1d1d',
    bonusText: '+25 % Cr. + 1.5× XP',
    raceCreditMult: 1.25,
    raceXpMult: 1.5,
    poolDesc: 'Kompletní hispánský a latinskoamerický pool — od Senny, Fangia a Alonsa až po De la Rosu, Alguersuariho, Maldonada či Rosseta.',
    poolFilter: (d) => ['ESP', 'BRA', 'ARG', 'MEX', 'COL', 'VEN'].includes(d.nat),
    pack: {
      id: 'evt_pack_spanish',
      artCode: 'ART. 901.002',
      name: 'Edición Fiesta Pack',
      price: 19500,
      limit: 3,
      count: 3,
      minRarity: 'SILVER',
      rates: { BRONZE: 22, SILVER: 44, GOLD_RARE: 24, HERO: 8, ICON: 2 },
      desc: '3 karty výhradně z iberského a latinskoamerického poolu napříč všemi raritami.'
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
    bonusText: '2× XP do Paddock Café',
    raceCreditMult: 1.15,
    raceXpMult: 2.0,
    poolDesc: 'Všichni britští piloti napříč historií (Hamilton, Clark, Stewart, Graham Hill, Surtees, Mansell, Hunt, Brundle, Chilton, Bearman…).',
    poolFilter: (d) => d.nat === 'GBR',
    pack: {
      id: 'evt_pack_british',
      artCode: 'ART. 901.003',
      name: 'Silverstone Heritage Pack',
      price: 22000,
      limit: 3,
      count: 3,
      minRarity: 'SILVER',
      rates: { BRONZE: 20, SILVER: 42, GOLD_RARE: 26, HERO: 9, ICON: 3 },
      desc: '3 čistě britské karty od bronzových nováčků až po síň slávy Silverstonu.'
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
    poolDesc: 'Kompletní pool Ferrari a italských jezdců (Ascari, Schumacher, Lauda, Alesi, Patrese, Alboreto, Trulli, Fisichella, Badoer, De Cesaris…).',
    poolFilter: (d) => d.team === 'Ferrari' || d.nat === 'ITA',
    pack: {
      id: 'evt_pack_tifosi',
      artCode: 'ART. 901.004',
      name: 'Scuderia Tifosi Edition',
      price: 28000,
      limit: 2,
      count: 2,
      minRarity: 'SILVER',
      rates: { BRONZE: 18, SILVER: 38, GOLD_RARE: 28, HERO: 11, ICON: 5 },
      desc: '2 karty ze stáje Ferrari a kompletního italského archivu.'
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
    poolDesc: 'Výhradně jezdci s hodnocením jízdy na mokru DÉŠ 88+ (Senna, Ickx, Bellof, Alesi, Panis, Peterson, Verstappen, Stewart…).',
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
    poolDesc: 'Kompletní moderní rošt 2020–2026 včetně nováčků i backmarkerů (Verstappen, Norris, Antonelli, Bearman, Sargeant, Latifi, Mazepin…).',
    poolFilter: (d) => d.era === 'Modern',
    pack: {
      id: 'evt_pack_nextgen',
      artCode: 'ART. 901.006',
      name: 'Next-Gen Studio Pack',
      price: 12500,
      limit: 3,
      count: 3,
      minRarity: 'SILVER',
      rates: { BRONZE: 30, SILVER: 48, GOLD_RARE: 22, HERO: 0, ICON: 0 },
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
    minAvgOvr: 62,
    ruleType: 'any',
    ruleText: '3 libovolné karty (min. průměr 62 OVR)',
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
    name: 'Wet-Track Master Lab',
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

/* ==================== PADDOCK CAFÉ COLLECTOR LEVEL GIFTS (20 LEVELS) ==================== */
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
  { level: 15, title: 'Dar kurátora Paddock Café',   label: 'Motorsport HERO Pack',    type: 'pack',    packId: 'hero' },
  { level: 16, title: 'Rozpočet továrního týmu',label: '25 000 Cr.',              type: 'credits', amount: 25000 },
  { level: 17, title: 'Výběr mistrů světa',     label: '88+ Player Pick (1/3)',   type: 'pick',    minOvr: 88 },
  { level: 18, title: 'Kultovní edice',         label: 'Motorsport HERO Pack',    type: 'pack',    packId: 'hero' },
  { level: 19, title: 'Zlatá rezerva FIA',      label: '35 000 Cr.',              type: 'credits', amount: 35000 },
  { level: 20, title: 'Královský výběr legend', label: '90+ Player Pick (1/3)',   type: 'pick',    minOvr: 90 },
  { level: 21, title: 'Poklad Síně slávy',      label: 'F1 Golden Vault ICON',   type: 'pack',    packId: 'icon' }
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
  owned: ['lat', 'sar'],
  duplicates: {},
  lineup: ['lat', 'sar'],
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
      ['lat', 'sar'].forEach(id => { if (!merged.owned.includes(id)) merged.owned.push(id); });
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
