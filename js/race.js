/* ==========================================================================
   F1 ULTIMATE TEAM — PADDOCK EDITION
   5. Pre-Race Cinematic Circuit Cutscene, Strategy Briefing &
      Interactive 20-Car FIA Formula 1 Grand Prix Simulator
   ========================================================================== */

let race = null;
let raceAnimId = null;
let lastPitUiSync = 0;
let pendingRaceGrid = null;
const FIA_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

let preRaceStrategy = [
  { startTyre: 'S', plannedPitLap: 4, pitCompound: 'M' },
  { startTyre: 'M', plannedPitLap: 6, pitCompound: 'S' }
];

function getSetupMatch(gp) {
  const aeroDiff = Math.abs(state.setup.aero - gp.idealAero);
  const suspDiff = Math.abs(state.setup.susp - gp.idealSusp);
  return Math.max(40, 100 - (aeroDiff + suspDiff) * 5);
}

function computePendingRaceGrid(gp) {
  const sq = calculateSquad();
  const liv = getLivery();
  const pp = calculatePP();
  const setupMatch = getSetupMatch(gp);
  const diff = (typeof DIFFICULTIES !== 'undefined' && DIFFICULTIES[state.difficulty]) || { id: 'pro', name: 'Pro', aiBonus: 2.4, aiErs: true, rewardMult: 1.25 };
  const seasonDiff = (state.season - 1) * 2.2;
  const ersAggression = (state.setup.ers - 5) * 0.16;

  const grid = [
    {
      uid: 'p_0',
      wdcKey: sq.d1.id,
      driver: sq.d1,
      teamId: 'player',
      teamName: state.teamName,
      color: liv.primary,
      isPlayer: true,
      slot: 0,
      effOvr: sq.d1.ovr + sq.ovrBonus + (pp - 700) * 0.036 + (setupMatch - 75) * 0.11 + ersAggression
    },
    {
      uid: 'p_1',
      wdcKey: sq.d2.id,
      driver: sq.d2,
      teamId: 'player',
      teamName: state.teamName,
      color: liv.primary,
      isPlayer: true,
      slot: 1,
      effOvr: sq.d2.ovr + sq.ovrBonus + (pp - 700) * 0.036 + (setupMatch - 75) * 0.11 + ersAggression
    }
  ];

  // Keep ALL authentic rival drivers on the grid even if player also owns/races them (e.g. 2x Leclerc allowed!)
  let rivalIdx = 0;
  RIVAL_TEAMS.forEach(t => {
    t.drivers.forEach(dId => {
      const d = DRIVER_MAP[dId] || DRIVERS[0];
      const wdcKey = state.lineup.includes(d.id) ? `ai_${d.id}` : d.id;
      grid.push({
        uid: `r_${rivalIdx++}`,
        wdcKey,
        driver: d,
        teamId: t.id,
        teamName: t.name,
        color: t.color,
        isPlayer: false,
        slot: -1,
        startTyre: Math.random() < 0.35 ? 'S' : 'M',
        plannedPitLap: 0,
        pitCompound: 'M',
        effOvr: d.ovr + (t.carBonus || 0) + diff.aiBonus + seasonDiff
      });
    });
  });

  grid.sort((a, b) => (b.effOvr + Math.random() * 4.2) - (a.effOvr + Math.random() * 4.2));
  pendingRaceGrid = { gpId: gp.id, diff, grid };
  return pendingRaceGrid;
}

const TYRE_WEAR_PER_LAP = { S: 20.0, M: 12.5, H: 8.0, I: 13.0, W: 10.0 };

function getEstimatedTyreLaps(cp) {
  const wearSaving = 1 - (state.tuning.tires || 0) * 0.07;
  const perLap = (TYRE_WEAR_PER_LAP[cp] || 12.5) * wearSaving;
  return Math.max(2, Math.floor(82 / perLap)); // down to ~18% cliff
}

/* ==================== PRE-RACE STRATEGY & STARTING TYRES BRIEFING ==================== */
function openPreRaceCutscene() {
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  if (!gp) return;
  if (!pendingRaceGrid || pendingRaceGrid.gpId !== gp.id) {
    computePendingRaceGrid(gp);
  }
  const maxPitLap = Math.max(2, gp.laps - 1);
  const softLaps = getEstimatedTyreLaps('S');
  const medLaps = getEstimatedTyreLaps('M');
  const start1 = gp.rainChance >= 0.65 ? 'M' : 'S';
  const recLap1 = Math.min(maxPitLap, Math.max(2, start1 === 'S' ? softLaps : medLaps));
  const recLap2 = Math.min(maxPitLap, Math.max(3, medLaps));

  preRaceStrategy = [
    { startTyre: start1, plannedPitLap: recLap1, pitCompound: start1 === 'S' ? 'M' : 'S' },
    { startTyre: 'M', plannedPitLap: recLap2, pitCompound: (gp.laps - recLap2) <= softLaps ? 'S' : 'M' }
  ];
  SoundFX.chime();
  renderPreRaceCutscene(gp, true);
}

function setCutsceneStartTyre(slot, cp) {
  if (!preRaceStrategy[slot]) return;
  preRaceStrategy[slot].startTyre = cp;
  SoundFX.click();
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  renderPreRaceCutscene(gp, false);
}

function setCutscenePitLap(slot, lap) {
  if (!preRaceStrategy[slot]) return;
  preRaceStrategy[slot].plannedPitLap = lap;
  SoundFX.click();
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  renderPreRaceCutscene(gp, false);
}

function setCutscenePitComp(slot, cp) {
  if (!preRaceStrategy[slot]) return;
  preRaceStrategy[slot].pitCompound = cp;
  SoundFX.click();
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  renderPreRaceCutscene(gp, false);
}

function closePreRaceCutscene() {
  const ov = document.getElementById('preRaceCutsceneOverlay');
  if (ov) ov.classList.add('hidden');
  if (typeof MusicPlayer !== 'undefined' && MusicPlayer.stopCutsceneTheme) {
    MusicPlayer.stopCutsceneTheme(true);
  }
}

function launchFromCutscene() {
  const ov = document.getElementById('preRaceCutsceneOverlay');
  if (ov) ov.classList.add('hidden');
  if (typeof MusicPlayer !== 'undefined' && MusicPlayer.stopCutsceneTheme) {
    MusicPlayer.stopCutsceneTheme(false);
  }
  startSeasonRace(preRaceStrategy);
}

function renderPreRaceCutscene(gp, animateIntro = false) {
  const ov = document.getElementById('preRaceCutsceneOverlay');
  if (!ov || !gp) return;
  const sq = calculateSquad();
  const drivers = [sq.d1, sq.d2];
  const diff = (typeof DIFFICULTIES !== 'undefined' && DIFFICULTIES[state.difficulty]) || { name: 'Pro', rewardMult: 1.25 };
  const trackPath = getSmoothCircuitSvgPath(gp.pts, 400, 220, 24, 180);
  const [sfX, sfY] = getCatmullPt(gp.pts, 0);
  const sfSvgX = (24 + sfX * (400 - 48)).toFixed(1);
  const sfSvgY = (24 + sfY * (220 - 48)).toFixed(1);

  const compMeta = {
    S: { name: 'Soft', color: '#e10600', text: '#fff' },
    M: { name: 'Medium', color: '#eab308', text: '#090c12' },
    H: { name: 'Hard', color: '#f8fafc', text: '#090c12' },
    I: { name: 'Inter', color: '#10b981', text: '#090c12' },
    W: { name: 'Wet', color: '#38bdf8', text: '#090c12' }
  };

  const lapOptions = [];
  for (let l = 2; l <= gp.laps - 1; l++) lapOptions.push(l);

  ov.classList.remove('hidden');
  ov.innerHTML = `
    <div class="cutscene-bg-wrap">
      <img src="${getTrackBgPhoto(gp.id)}" alt="${gp.track}" class="cutscene-bg-img ${animateIntro ? 'ken-burns-in' : ''}" />
      <div class="cutscene-scrim"></div>
      <div class="cutscene-cinema-bar top"></div>
      <div class="cutscene-cinema-bar bottom"></div>
    </div>

    <div class="cutscene-content ${animateIntro ? 'cutscene-reveal' : ''}">
      <!-- Top Cinema Header -->
      <div class="cutscene-top-row">
        <div class="cutscene-crest-group">
          ${renderCircuitLogoSVG(gp, 88)}
          <div>
            <div class="cutscene-kicker">
              ${renderFlagSVG(gp.nat, 22, 14)}
              <span>KOLO ${Math.min(10, state.seasonData.round + 1)} / 10 · ${gp.location} · ${diff.name.toUpperCase()}</span>
            </div>
            <h2 class="cutscene-title">${gp.name}</h2>
            <div class="cutscene-subtitle">${gp.track} · ${gp.type}</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:8px">
          <button onclick="document.getElementById('preRaceCutsceneOverlay').classList.add('hidden'); startTrackIntroCutscene(true);" class="gt-btn gt-btn-dark-ghost" style="height:36px;padding:0 14px;font-size:12.5px">
            ↺ Přehrát intro znovu
          </button>
          <button onclick="closePreRaceCutscene()" class="gt-btn gt-btn-dark-ghost" style="height:36px;padding:0 14px;font-size:12.5px">
            ← Zpět do kalendáře
          </button>
        </div>
      </div>

      <!-- Center: Animated Circuit Model + Real Statistics & Fun Fact -->
      <div class="cutscene-mid-grid">
        <div class="cutscene-track-box">
          <div class="cutscene-box-label">OFICIÁLNÍ MODEL OKRUHU · ${gp.code}</div>
          <svg viewBox="0 0 400 220" style="width:100%;max-width:410px;height:210px">
            <path d="${trackPath}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="${gp.color}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"
                  class="${animateIntro ? 'cutscene-svg-draw' : ''}"/>
            <path d="${trackPath}" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" class="gp-trace-line"/>
            <circle cx="${sfSvgX}" cy="${sfSvgY}" r="6.5" fill="#ffffff" stroke="${gp.color}" stroke-width="3"/>
          </svg>
        </div>

        <div class="cutscene-facts-box">
          <div class="cutscene-stats-grid num">
            <div class="cutscene-stat"><span>Délka kola</span><b>${gp.lengthKm}</b></div>
            <div class="cutscene-stat"><span>Počet zatáček</span><b>${gp.corners}</b></div>
            <div class="cutscene-stat"><span>Délka závodu</span><b>${gp.laps} kol</b></div>
            <div class="cutscene-stat"><span>Max. rychlost</span><b>${gp.topSpeed}</b></div>
            <div class="cutscene-stat"><span>První GP F1</span><b>${gp.firstGp}</b></div>
            <div class="cutscene-stat"><span>Šance deště</span><b style="color:#7dd3fc">${Math.round(gp.rainChance * 100)} %</b></div>
          </div>

          <div class="cutscene-record-bar num">
            <span>TRAŤOVÝ REKORD</span>
            <b>${gp.lapRecord}</b>
          </div>

          <div class="cutscene-trivia">
            <div class="cutscene-box-label" style="margin-bottom:5px;color:#f5d77f">TRACK INSIGHT · ZAJÍMAVOST OKRUHU</div>
            <p>${gp.funFact}</p>
          </div>
        </div>
      </div>

      <!-- Bottom: Interactive Starting Tyre & Planned Pit Stop Strategy -->
      <div class="cutscene-strategy-shell">
        <div class="cutscene-strategy-head">
          <div>
            <div class="cutscene-box-label" style="color:#ffffff">PŘEDZÁVODNÍ STRATEGIE STÁJE</div>
            <div style="font-size:12.5px;color:rgba(226,232,240,0.78)">
              Reálná životnost pneu: <b style="color:#ff6b66">Soft ~${getEstimatedTyreLaps('S')} kol</b> · <b style="color:#facc15">Medium ~${getEstimatedTyreLaps('M')} kol</b> · <b style="color:#f8fafc">Hard ~${getEstimatedTyreLaps('H')} kol</b>
            </div>
          </div>
          <button onclick="launchFromCutscene()" class="gt-cta-race" style="height:44px;padding:0 26px;font-size:14.5px">
            Vjet na startovní rošt →
          </button>
        </div>

        <div class="cutscene-drivers-grid">
          ${drivers.map((d, slot) => {
            const strat = preRaceStrategy[slot];
            return `
              <div class="cutscene-driver-card">
                <div class="cutscene-drv-top">
                  <img src="${getDriverLocalPhoto(d.id)}" alt="${d.name}" class="cutscene-drv-avatar" onerror="handleDriverPhotoError(this,'${d.id}')" />
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:6px">
                      ${renderFlagSVG(d.nat, 16, 11)}
                      <span style="font-weight:700;font-size:14px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">#${slot + 1} ${d.name}</span>
                    </div>
                    <div class="num" style="font-size:11px;color:rgba(203,213,225,0.75)">OVR ${d.ovr} · Mokro ${d.stats.des} · Opotřebení pneu -${state.tuning.tires * 7} %</div>
                  </div>
                </div>

                <div class="cutscene-strat-row">
                  <span class="cutscene-strat-lbl">Startovní pneu</span>
                  <div class="cutscene-pill-group">
                    ${['S', 'M', 'H', 'I'].map(cp => {
                      const active = strat.startTyre === cp;
                      const m = compMeta[cp];
                      return `<button type="button" onclick="setCutsceneStartTyre(${slot}, '${cp}')" class="cutscene-tyre-btn ${active ? 'active' : ''}" style="${active ? `background:${m.color};color:${m.text};border-color:${m.color}` : ''}">${cp} · ${m.name}</button>`;
                    }).join('')}
                  </div>
                </div>

                <div class="cutscene-strat-row">
                  <span class="cutscene-strat-lbl">Plánovaný pit</span>
                  <div class="cutscene-pill-group" style="flex-wrap:wrap">
                    <button type="button" onclick="setCutscenePitLap(${slot}, 0)" class="cutscene-lap-btn ${strat.plannedPitLap === 0 ? 'active' : ''}">Ručně</button>
                    ${lapOptions.map(l => `
                      <button type="button" onclick="setCutscenePitLap(${slot}, ${l})" class="cutscene-lap-btn num ${strat.plannedPitLap === l ? 'active' : ''}">K${l}</button>
                    `).join('')}
                  </div>
                </div>

                <div class="cutscene-strat-row">
                  <span class="cutscene-strat-lbl">Směs v boxech</span>
                  <div class="cutscene-pill-group">
                    ${['S', 'M', 'H', 'I', 'W'].map(cp => {
                      const active = strat.pitCompound === cp;
                      const m = compMeta[cp];
                      return `<button type="button" onclick="setCutscenePitComp(${slot}, '${cp}')" class="cutscene-tyre-btn ${active ? 'active' : ''}" style="${active ? `background:${m.color};color:${m.text};border-color:${m.color}` : ''}">${cp}</button>`;
                    }).join('')}
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ==================== 20-CAR GRAND PRIX SIMULATOR (REWORKED) ==================== */
let lightsOutState = null;
let lightsOutTimers = [];
let lightsOutKeyHandler = null;
let raceMiniAnim = null;
let raceMiniKeyHandler = null;
let raceEventState = null;

function clearLightsOutAsync() {
  lightsOutTimers.forEach(clearTimeout);
  lightsOutTimers = [];
  if (lightsOutKeyHandler) {
    window.removeEventListener('keydown', lightsOutKeyHandler);
    lightsOutKeyHandler = null;
  }
}

function clearRaceMinigameAsync() {
  if (raceMiniAnim) {
    cancelAnimationFrame(raceMiniAnim);
    raceMiniAnim = null;
  }
  if (raceMiniKeyHandler) {
    window.removeEventListener('keydown', raceMiniKeyHandler);
    raceMiniKeyHandler = null;
  }
}

function buildRaceWeatherForecast(gp) {
  const total = gp.laps;
  const w1End = Math.max(2, Math.floor(total * 0.33));
  const w2End = Math.max(w1End + 2, Math.floor(total * 0.68));
  const basePct = Math.round(gp.rainChance * 100);

  // Decide realistic rain arc so player can actually anticipate rain from the forecast bar
  const rainRoll = Math.random();
  let p1 = Math.max(5, Math.min(35, Math.round(basePct * 0.45)));
  let p2 = Math.max(10, Math.min(92, Math.round(basePct * (rainRoll < gp.rainChance ? 1.35 : 0.75) + (Math.random() * 18 - 6))));
  let p3 = Math.max(10, Math.min(95, Math.round(basePct * (rainRoll < gp.rainChance * 0.8 ? 1.25 : 0.65) + (Math.random() * 20 - 8))));

  const willRainMid = p2 >= 58;
  const willRainLate = p3 >= 60;

  return {
    windows: [
      { label: `Kola 1–${w1End}`, from: 1, to: w1End, rainPct: p1, willRain: false },
      { label: `Kola ${w1End + 1}–${w2End}`, from: w1End + 1, to: w2End, rainPct: p2, willRain: willRainMid },
      { label: `Kola ${w2End + 1}–${total}`, from: w2End + 1, to: total, rainPct: p3, willRain: willRainLate }
    ],
    rainTriggered: false,
    dryTriggered: false,
    wetness: 0
  };
}

function renderWeatherForecastBar(currentLap = 1) {
  const el = document.getElementById('raceWeatherForecastBar');
  if (!el || !race || !race.forecast) return;
  const fc = race.forecast;
  const wetPct = Math.round(fc.wetness);
  const stateLabel = race.weather === 'rain' ? 'DÉŠŤ NA TRATI' : wetPct > 15 ? 'VLHKO' : 'SUCHÁ TRAŤ';
  const stateColor = race.weather === 'rain' ? '#38bdf8' : '#34d399';

  el.innerHTML = `
    <div class="f1-fc-current">
      <span class="f1-fc-tag">WEATHER RADAR</span>
      <b style="color:${stateColor}">${stateLabel}</b>
      <span class="num" style="color:#94a3b8;font-size:11px">Mokrost: <b style="color:#fff">${wetPct}%</b></span>
    </div>
    <div class="f1-fc-windows">
      ${fc.windows.map(w => {
        const isCurrent = currentLap >= w.from && currentLap <= w.to;
        const icon = w.rainPct >= 65 ? '⛈' : w.rainPct >= 38 ? '🌧' : '☀';
        const clr = w.rainPct >= 65 ? '#38bdf8' : w.rainPct >= 38 ? '#facc15' : '#94a3b8';
        return `
          <div class="f1-fc-slot ${isCurrent ? 'active' : ''}">
            <span class="f1-fc-laps num">${w.label}</span>
            <span class="f1-fc-pct num" style="color:${clr}">${icon} ${w.rainPct}% déšť</span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function startSeasonRace(strategy = null) {
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  const compGrid = (pendingRaceGrid && pendingRaceGrid.gpId === gp.id) ? pendingRaceGrid : computePendingRaceGrid(gp);
  const diff = compGrid.diff;
  const strat = strategy || preRaceStrategy;
  const grid = compGrid.grid;
  pendingRaceGrid = null;

  clearLightsOutAsync();
  clearRaceMinigameAsync();
  const evOv = document.getElementById('raceEventOverlay');
  if (evOv) evOv.classList.add('hidden');
  const mgOv = document.getElementById('raceMinigameOverlay');
  if (mgOv) mgOv.classList.add('hidden');

  const lapTimeSec = typeof getBaseQualiLapSec === 'function' ? getBaseQualiLapSec(gp) : 82.0;

  const cars = grid.map((item, idx) => {
    const pStrat = item.isPlayer ? strat[item.slot] : null;
    return {
      uid: item.uid,
      wdcKey: item.wdcKey,
      id: item.driver.id,
      code: item.driver.code,
      fullName: item.driver.name,
      nat: item.driver.nat,
      teamId: item.teamId,
      teamName: item.teamName,
      color: item.color,
      isPlayer: item.isPlayer,
      slot: item.slot,
      ovr: item.effOvr,
      wetStat: item.driver.stats.des,
      progress: -idx * (0.42 / lapTimeSec),
      lap: 1,
      finished: false,
      dnf: false,
      finishTime: 0,
      bestLap: 999,
      lapStartTime: 0,
      tyre: pStrat ? pStrat.startTyre : item.startTyre,
      tyreLife: 100,
      ers: 85,
      ersActive: false,
      pace: 'norm',
      pitNext: false,
      plannedPitLap: pStrat ? (pStrat.plannedPitLap || 0) : 0,
      pitCompound: pStrat ? pStrat.pitCompound : item.pitCompound,
      inPitTimer: 0,
      tempSpeedMult: 1,
      tempSpeedTimer: 0
    };
  });

  race = {
    gp,
    diff,
    cars,
    lapTimeSec,
    gapMode: 'leader',
    log: [],
    started: false,
    paused: false,
    finished: false,
    speedMult: 1,
    weather: 'dry',
    forecast: buildRaceWeatherForecast(gp),
    rainDrops: Array.from({ length: 85 }, () => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() * 0.7 })),
    safetyCarTimer: 0,
    vscTimer: 0,
    elapsed: 0,
    eventCooldown: 9.5,
    eventsFired: 0,
    usedEvents: {},
    lastTime: 0
  };

  navigate('race');
  MusicPlayer.setContextMood('race');

  const raceBg = document.getElementById('raceBgImg');
  if (raceBg) raceBg.src = getTrackBgPhoto(gp.id);

  document.getElementById('raceGpFlag').innerHTML = renderFlagSVG(gp.nat, 24, 16);
  document.getElementById('raceGpTag').textContent = gp.name.toUpperCase();
  document.getElementById('raceTotalLaps').textContent = gp.laps;
  document.getElementById('raceLap').textContent = '1';
  document.getElementById('raceWeatherPill').textContent = 'SUCHO · 24 °C';
  document.getElementById('raceScPill').classList.add('hidden');
  const gapBtn = document.getElementById('btnGapMode');
  if (gapBtn) gapBtn.textContent = 'LEADER';
  const logEl = document.getElementById('raceEventLog');
  if (logEl) logEl.innerHTML = '';
  renderWeatherForecastBar(1);
  setRaceSpeed(1);
  setRadio(`Vozy stojí na roštu okruhu ${gp.track}. Sleduj 5 červených světel a reaguj okamžitě po zhasnutí!`);
  renderPitWallControls();

  requestAnimationFrame(() => {
    resizeRaceCanvas();
    drawRaceTrack(cars);
    renderTimingTower(cars);
  });
  runF1StartLights();
}

/* ==================== LIGHTS OUT REACTION MINIGAME ==================== */
function runF1StartLights() {
  clearLightsOutAsync();
  const overlay = document.getElementById('startLightsOverlay');
  const lights = overlay.querySelectorAll('.f1-light');
  const txt = document.getElementById('startLightsText');
  const btn = document.getElementById('startLightsActionBtn');
  const res = document.getElementById('startLightsResult');

  overlay.classList.remove('hidden');
  lights.forEach(l => {
    l.style.background = '#171d29';
    l.style.boxShadow = 'inset 0 2px 6px rgba(0,0,0,0.8)';
    l.style.borderColor = 'rgba(255,255,255,0.12)';
  });
  txt.textContent = 'ČEKEJ NA ZHASNUTÍ 5 ČERVENÝCH SVĚTEL...';
  if (btn) {
    btn.textContent = 'NEKLIKEJ PŘEDČASNĚ — ČEKEJ NA LIGHTS OUT!';
    btn.classList.remove('ready');
    btn.disabled = false;
  }
  if (res) res.textContent = '';

  lightsOutState = { phase: 'arming', goTime: 0, resolved: false };

  lightsOutKeyHandler = (e) => {
    if (e.code === 'Space' && lightsOutState && !lightsOutState.resolved) {
      e.preventDefault();
      triggerLightsOutReaction();
    }
  };
  window.addEventListener('keydown', lightsOutKeyHandler);

  for (let i = 0; i < 5; i++) {
    lightsOutTimers.push(setTimeout(() => {
      if (!race || !lightsOutState || lightsOutState.resolved) return;
      lights[i].style.background = '#e10600';
      lights[i].style.borderColor = '#ff6b66';
      lights[i].style.boxShadow = '0 0 30px #e10600, inset 0 2px 6px rgba(255,255,255,0.45)';
      SoundFX.beepLow();
    }, (i + 1) * 340));
  }

  const randomHold = 650 + Math.floor(Math.random() * 1250);
  lightsOutTimers.push(setTimeout(() => {
    if (!race || !lightsOutState || lightsOutState.resolved) return;
    lights.forEach(l => {
      l.style.background = '#171d29';
      l.style.boxShadow = 'none';
    });
    lightsOutState.phase = 'go';
    lightsOutState.goTime = performance.now();
    txt.textContent = 'LIGHTS OUT! STARTUJ TEĎ!';
    if (btn) {
      btn.textContent = 'START! KLIKNI / MEZERNÍK!';
      btn.classList.add('ready');
    }
    SoundFX.beepGo();

    // Auto-resolve if player doesn't click within 1.5s
    lightsOutTimers.push(setTimeout(() => {
      if (lightsOutState && !lightsOutState.resolved) {
        finishLightsOutStart('slow', 1.5);
      }
    }, 1500));
  }, 5 * 340 + randomHold));
}

function triggerLightsOutReaction() {
  if (!race || !lightsOutState || lightsOutState.resolved) return;
  if (lightsOutState.phase === 'arming') {
    finishLightsOutStart('jump', 0);
  } else if (lightsOutState.phase === 'go') {
    const rt = (performance.now() - lightsOutState.goTime) / 1000;
    if (rt <= 0.28) finishLightsOutStart('perfect', rt);
    else if (rt <= 0.52) finishLightsOutStart('good', rt);
    else finishLightsOutStart('slow', rt);
  }
}

function finishLightsOutStart(rating, rt) {
  if (!race || !lightsOutState || lightsOutState.resolved) return;
  lightsOutState.resolved = true;
  clearLightsOutAsync();

  const overlay = document.getElementById('startLightsOverlay');
  const txt = document.getElementById('startLightsText');
  const btn = document.getElementById('startLightsActionBtn');
  const res = document.getElementById('startLightsResult');
  if (btn) btn.disabled = true;

  let boost = 0;
  let radioMsg = '';
  if (rating === 'perfect') {
    boost = 0.082;
    if (res) { res.textContent = `⚡ DOKONALÝ START (${rt.toFixed(3)} s) — RAKETOVÝ BOOST OBOU MONOPOSTŮ!`; res.style.color = '#c084fc'; }
    radioMsg = `Blesková reakce ${rt.toFixed(3)} s! Oba tvoje vozy vystřelily vpřed!`;
    SoundFX.iconFanfare();
  } else if (rating === 'good') {
    boost = 0.04;
    if (res) { res.textContent = `✓ DOBRÝ START (${rt.toFixed(3)} s) — ČISTÁ AKCELERACE!`; res.style.color = '#34d399'; }
    radioMsg = `Čistý start (${rt.toFixed(3)} s)! Vozy drží optimální trakci do 1. zatáčky.`;
    SoundFX.chime();
  } else if (rating === 'jump') {
    boost = -0.045;
    if (res) { res.textContent = '⚠ ULITÝ START! PROKLUZ SPOJKY & ZTRÁTA POZIC!'; res.style.color = '#f87171'; }
    radioMsg = 'Ulitý start! Anti-stall systém přibrzdil rozjezd obou monopostů!';
    SoundFX.beepLow();
  } else {
    boost = -0.015;
    if (res) { res.textContent = `POMALEJŠÍ ROZJEZD (${rt.toFixed(2)} s) — SOUPEŘI ÚTOČÍ`; res.style.color = '#fbbf24'; }
    radioMsg = 'Pomalejší reakce na světla — piloti brání pozice v 1. zatáčce!';
  }

  race.cars.filter(c => c.isPlayer).forEach(c => {
    c.progress += boost;
  });

  if (txt) txt.textContent = 'LIGHTS OUT AND AWAY WE GO!';
  setRadio(radioMsg);

  setTimeout(() => {
    if (!race) return;
    if (overlay) overlay.classList.add('hidden');
    race.started = true;
    race.paused = false;
    race.lastTime = performance.now();
    if (raceAnimId) cancelAnimationFrame(raceAnimId);
    raceAnimId = requestAnimationFrame(raceLoop);
  }, 680);
}

function setRaceSpeed(mult) {
  if (race) race.speedMult = mult;
  [1, 2, 4].forEach(n => {
    const b = document.getElementById(`spd${n}`);
    if (!b) return;
    if (n === mult) {
      b.style.background = '#f8fafc';
      b.style.color = '#090c12';
    } else {
      b.style.background = 'transparent';
      b.style.color = '#cbd5e1';
    }
  });
}

function setRadio(msg) {
  const el = document.getElementById('raceRadioText');
  if (el) el.textContent = msg;
}

function abortRace() {
  clearLightsOutAsync();
  clearRaceMinigameAsync();
  if (raceAnimId) cancelAnimationFrame(raceAnimId);
  const evOv = document.getElementById('raceEventOverlay');
  if (evOv) evOv.classList.add('hidden');
  const mgOv = document.getElementById('raceMinigameOverlay');
  if (mgOv) mgOv.classList.add('hidden');
  race = null;
  MusicPlayer.setContextMood('menu');
  navigate('season');
}

function pauseRaceForModal() {
  if (!race) return;
  race.paused = true;
  if (raceAnimId) {
    cancelAnimationFrame(raceAnimId);
    raceAnimId = null;
  }
}

function resumeRaceFromModal() {
  const evOv = document.getElementById('raceEventOverlay');
  if (evOv) evOv.classList.add('hidden');
  const mgOv = document.getElementById('raceMinigameOverlay');
  if (mgOv) mgOv.classList.add('hidden');
  raceEventState = null;
  clearRaceMinigameAsync();
  if (!race || race.finished) return;
  race.paused = false;
  race.lastTime = performance.now();
  renderPitWallControls();
  if (raceAnimId) cancelAnimationFrame(raceAnimId);
  raceAnimId = requestAnimationFrame(raceLoop);
}

/* ==================== LIVE RACE DIRECTOR LOG ==================== */
function pushRaceLog(tag, text, status = 'info') {
  if (!race) return;
  const lap = document.getElementById('raceLap')?.textContent || '1';
  race.log.unshift({ lap, tag, text, status });
  if (race.log.length > 6) race.log.pop();
  const el = document.getElementById('raceEventLog');
  if (!el) return;
  el.innerHTML = race.log.slice(0, 3).map(item => `
    <div class="f1-log-item status-${item.status}">
      <span class="f1-log-lap num">K${item.lap}</span>
      <span class="f1-log-tag">${item.tag}</span>
      <span class="f1-log-txt">${item.text}</span>
    </div>
  `).join('');
}

function toggleTimingGapMode() {
  if (!race) return;
  race.gapMode = race.gapMode === 'leader' ? 'interval' : 'leader';
  const btn = document.getElementById('btnGapMode');
  if (btn) btn.textContent = race.gapMode === 'leader' ? 'LEADER' : 'INTERVAL';
  SoundFX.click();
}

function formatRaceText(str, hero, rival) {
  return String(str || '')
    .replace(/\{hero\}/g, hero ? hero.fullName : '')
    .replace(/\{rival\}/g, rival ? rival.fullName : '');
}

/* ==================== BROADCAST RACE EVENTS (PAUSE, DECIDE & OUTCOME) ==================== */
function openRaceEventModal(cfg) {
  if (!race || race.finished || race.paused) return;
  pauseRaceForModal();
  raceEventState = {
    ...cfg,
    outcome: null,
    selectedComp: cfg.defaultComp || (race.weather === 'rain' ? 'I' : 'M')
  };
  SoundFX.beepLow();
  renderRaceEventModal();
}

function setRaceEventComp(cp) {
  if (!raceEventState || raceEventState.outcome) return;
  raceEventState.selectedComp = cp;
  SoundFX.click();
  renderRaceEventModal();
}

function showRaceEventOutcome(outcome) {
  if (!raceEventState) {
    resumeRaceFromModal();
    return;
  }
  const hero = raceEventState.heroCar || raceEventState.driver;
  const rival = raceEventState.rivalCar;
  const formatted = {
    status: outcome.status || 'ok',
    headline: formatRaceText(outcome.headline || 'ROZHODNUTÍ PROVEDENO', hero, rival),
    detail: formatRaceText(outcome.detail || '', hero, rival)
  };
  raceEventState.outcome = formatted;
  setRadio(`${formatted.headline}: ${formatted.detail}`);
  pushRaceLog(raceEventState.shortTag || 'EVENT', `${formatted.headline} — ${formatted.detail}`, formatted.status);

  if (formatted.status === 'great') SoundFX.iconFanfare();
  else if (formatted.status === 'bad') SoundFX.beepLow();
  else SoundFX.chime();
  renderRaceEventModal();
}

function executeRaceEventPitChoice(mode) {
  if (!race || !raceEventState) return;
  const cp = raceEventState.selectedComp || 'M';
  const pCars = race.cars.filter(c => c.isPlayer && !c.finished && !c.dnf).sort((a, b) => a.slot - b.slot);

  if (mode === 'hero' && raceEventState.heroCar) {
    const c = raceEventState.heroCar;
    c.pitNext = true;
    c.plannedPitLap = 0;
    c.pitCompound = cp;
    showRaceEventOutcome({
      status: 'ok',
      headline: `BOX POTVRZEN — ${c.fullName}`,
      detail: `${c.fullName} zamíří na konci kola do boxů pro novou sadu (${cp}). Týmový kolega zůstává bez zásahu na trati.`
    });
    return;
  }

  if (mode === 'hero_stay' && raceEventState.stayOption && raceEventState.heroCar) {
    const res = raceEventState.stayOption.resolve(raceEventState.heroCar);
    showRaceEventOutcome(res);
    return;
  }

  if (mode === 'car0' && pCars[0]) {
    pCars[0].pitNext = true;
    pCars[0].plannedPitLap = 0;
    pCars[0].pitCompound = cp;
    showRaceEventOutcome({
      status: 'ok',
      headline: `PIT STOP — ${pCars[0].fullName}`,
      detail: `${pCars[0].fullName} zajede do boxů pro čerstvou sadu (${cp}).`
    });
  } else if (mode === 'car1' && pCars[1]) {
    pCars[1].pitNext = true;
    pCars[1].plannedPitLap = 0;
    pCars[1].pitCompound = cp;
    showRaceEventOutcome({
      status: 'ok',
      headline: `PIT STOP — ${pCars[1].fullName}`,
      detail: `${pCars[1].fullName} zajede do boxů pro čerstvou sadu (${cp}).`
    });
  } else if (mode === 'both') {
    pCars.forEach(c => {
      c.pitNext = true;
      c.plannedPitLap = 0;
      c.pitCompound = cp;
    });
    showRaceEventOutcome({
      status: 'great',
      headline: 'DOUBLE STACK POTVRZEN!',
      detail: `Oba monoposty míří do boxů pro novou sadu (${cp})!`
    });
  } else {
    showRaceEventOutcome({
      status: 'ok',
      headline: 'ZŮSTÁVÁME NA TRATI',
      detail: 'Oba vozy drží pozici na dráze a pokračují na stávajících pneumatikách.'
    });
  }
}

function executeRaceEventCustomChoice(idx) {
  if (!race || !raceEventState || !raceEventState.choices) return;
  const ch = raceEventState.choices[idx];
  if (!ch) return;
  if (ch.keepPaused && ch.fn) {
    ch.fn();
    return;
  }
  if (ch.resolve) {
    const res = ch.resolve(raceEventState.heroCar, raceEventState.rivalCar);
    showRaceEventOutcome(res || { status: 'ok', headline: 'ROZHODNUTÍ PROVEDENO', detail: '' });
  } else if (ch.fn) {
    const res = ch.fn();
    if (res && res.headline) showRaceEventOutcome(res);
    else resumeRaceFromModal();
  }
}

function renderRaceEventModal() {
  const ov = document.getElementById('raceEventOverlay');
  if (!ov || !raceEventState || !race) return;
  const ev = raceEventState;
  const pCars = race.cars.filter(c => c.isPlayer).sort((a, b) => a.slot - b.slot);
  const hero = ev.heroCar;
  const compMeta = {
    S: { name: 'Soft', color: '#e10600', text: '#fff' },
    M: { name: 'Medium', color: '#eab308', text: '#090c12' },
    H: { name: 'Hard', color: '#f8fafc', text: '#090c12' },
    I: { name: 'Inter', color: '#10b981', text: '#090c12' },
    W: { name: 'Wet', color: '#38bdf8', text: '#090c12' }
  };

  ov.classList.remove('hidden');

  // OUTCOME FEEDBACK SCREEN (ALWAYS SHOWN AFTER PLAYER CHOICE!)
  if (ev.outcome) {
    const oc = ev.outcome;
    const ocClr = oc.status === 'great' ? '#34d399' : oc.status === 'bad' ? '#f87171' : '#38bdf8';
    const ocTag = oc.status === 'great' ? 'VÝSLEDEK // ÚSPĚCH' : oc.status === 'bad' ? 'VÝSLEDEK // PROBLÉM' : 'VÝSLEDEK // POTVRZENO';
    ov.innerHTML = `
      <div class="f1-evt-card" style="border-top:4px solid ${ocClr}">
        <div class="f1-evt-banner" style="background:${ocClr};color:#090c12">
          <span>${ocTag}</span>
          <span class="num">KOLO ${document.getElementById('raceLap')?.textContent || '1'} / ${race.gp.laps}</span>
        </div>
        <div class="f1-evt-body" style="text-align:center;padding:24px 26px">
          <h3 class="f1-evt-title" style="color:${ocClr};font-size:24px;margin-bottom:8px">${oc.headline}</h3>
          <p class="f1-evt-desc" style="font-size:14.5px;margin-bottom:20px">${oc.detail}</p>
          <button type="button" onclick="resumeRaceFromModal()" class="f1-q-primary-btn" style="min-width:240px">
            POKRAČOVAT V ZÁVODĚ →
          </button>
        </div>
      </div>
    `;
    return;
  }

  let actionBlock = '';
  if (ev.singlePitForHero && hero) {
    // SINGLE-CAR PIT OFFER: ONLY affects the driver with debris/wing/graining!
    actionBlock = `
      <div class="f1-evt-pit-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
          <span style="font-size:11px;font-weight:800;letter-spacing:0.1em;color:#94a3b8;text-transform:uppercase">SMĚS PRO ${hero.fullName}:</span>
          <div style="display:flex;gap:6px">
            ${['S', 'M', 'H', 'I', 'W'].map(cp => {
              const active = ev.selectedComp === cp;
              const m = compMeta[cp];
              return `<button type="button" onclick="setRaceEventComp('${cp}')" class="f1-q-pill num ${active ? 'active' : ''}" style="${active ? `background:${m.color};color:${m.text};border-color:${m.color}` : ''}">${cp} · ${m.name}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="f1-evt-choices-grid">
          <button type="button" onclick="executeRaceEventPitChoice('hero')" class="f1-q-choice-btn accent">
            <b>PIT STOP JEN PRO ${hero.fullName}</b>
            <span>Pneu: ${hero.tyre} (${Math.round(hero.tyreLife)}%) → čerstvá sada (${ev.selectedComp})</span>
          </button>
          <button type="button" onclick="executeRaceEventPitChoice('hero_stay')" class="f1-q-choice-btn">
            <b>${formatRaceText(ev.stayOption.label, hero)}</b>
            <span>${formatRaceText(ev.stayOption.sub, hero)}</span>
          </button>
        </div>
      </div>
    `;
  } else if (ev.pitOffer) {
    // FULL-FIELD PIT OFFER (Safety Car, VSC, Rain, Track Drying)
    actionBlock = `
      <div class="f1-evt-pit-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
          <span style="font-size:11px;font-weight:800;letter-spacing:0.1em;color:#94a3b8;text-transform:uppercase">ZVOL SMĚS PNEU PRO BOX:</span>
          <div style="display:flex;gap:6px">
            ${['S', 'M', 'H', 'I', 'W'].map(cp => {
              const active = ev.selectedComp === cp;
              const m = compMeta[cp];
              return `<button type="button" onclick="setRaceEventComp('${cp}')" class="f1-q-pill num ${active ? 'active' : ''}" style="${active ? `background:${m.color};color:${m.text};border-color:${m.color}` : ''}">${cp} · ${m.name}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="f1-evt-choices-grid">
          ${pCars[0] ? `
            <button type="button" onclick="executeRaceEventPitChoice('car0')" class="f1-q-choice-btn">
              <b>PIT JEN #1 ${pCars[0].fullName}</b>
              <span>Pneu: ${pCars[0].tyre} (${Math.round(pCars[0].tyreLife)}%) → ${ev.selectedComp}</span>
            </button>
          ` : ''}
          ${pCars[1] ? `
            <button type="button" onclick="executeRaceEventPitChoice('car1')" class="f1-q-choice-btn">
              <b>PIT JEN #2 ${pCars[1].fullName}</b>
              <span>Pneu: ${pCars[1].tyre} (${Math.round(pCars[1].tyreLife)}%) → ${ev.selectedComp}</span>
            </button>
          ` : ''}
          <button type="button" onclick="executeRaceEventPitChoice('both')" class="f1-q-choice-btn accent">
            <b>DOUBLE STACK — PIT OBA VOZY</b>
            <span>Oba monoposty přezují na sadu (${ev.selectedComp})</span>
          </button>
          <button type="button" onclick="executeRaceEventPitChoice('stay')" class="f1-q-choice-btn">
            <b>ZŮSTAT NA TRATI</b>
            <span>Nezastavovat a držet aktuální pozice</span>
          </button>
        </div>
      </div>
    `;
  } else {
    actionBlock = `
      <div class="f1-evt-choices-grid">
        ${(ev.choices || []).map((c, idx) => `
          <button type="button" onclick="executeRaceEventCustomChoice(${idx})" class="f1-q-choice-btn ${c.primary ? 'accent' : ''}">
            <b>${formatRaceText(c.label, hero, ev.rivalCar)}</b>
            <span>${formatRaceText(c.sub, hero, ev.rivalCar)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  ov.innerHTML = `
    <div class="f1-evt-card" style="border-top:4px solid ${ev.accent || '#e10600'}">
      <div class="f1-evt-banner" style="background:${ev.accent || '#e10600'};color:${ev.accentText || '#fff'}">
        <span>${ev.banner}</span>
        <span class="num">KOLO ${document.getElementById('raceLap')?.textContent || '1'} / ${race.gp.laps}</span>
      </div>
      <div class="f1-evt-body">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
          ${ev.driver ? `
            <img src="${getDriverLocalPhoto(ev.driver.id)}" alt="${ev.driver.fullName || ev.driver.name}" class="f1-evt-portrait" style="border-color:${ev.accent || '#e10600'}" onerror="this.style.display='none'"/>
          ` : ''}
          <div>
            <h3 class="f1-evt-title">${ev.title}</h3>
            <p class="f1-evt-desc">${ev.desc}</p>
          </div>
        </div>
        ${actionBlock}
      </div>
    </div>
  `;
}

/* ==================== MID-RACE MINIGAMES (PIT CREW, ERS OVERTAKE, DEFENSIVE BRAKING) ==================== */
let activeRaceMinigame = null;

function openPitStopMinigame(car, basePitDuration) {
  if (!race || race.paused) return;
  pauseRaceForModal();
  activeRaceMinigame = { type: 'pit', car, basePitDuration, pos: 10, dir: 1, stopped: false };
  renderRaceMinigameOverlay();
  startRaceMinigameLoop();
}

function openBattleMinigame(type, car, rival) {
  if (!race) return;
  const evOv = document.getElementById('raceEventOverlay');
  if (evOv) evOv.classList.add('hidden');
  pauseRaceForModal();
  activeRaceMinigame = { type, car, rival, pos: 8, dir: 1, stopped: false };
  renderRaceMinigameOverlay();
  startRaceMinigameLoop();
}

function startRaceMinigameLoop() {
  clearRaceMinigameAsync();
  raceMiniKeyHandler = (e) => {
    if (e.code === 'Space' && activeRaceMinigame && !activeRaceMinigame.stopped) {
      e.preventDefault();
      resolveRaceMinigame(false);
    }
  };
  window.addEventListener('keydown', raceMiniKeyHandler);

  let last = performance.now();
  function tick(now) {
    if (!activeRaceMinigame || activeRaceMinigame.stopped) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const speed = activeRaceMinigame.type === 'pit' ? 136 : 154;
    activeRaceMinigame.pos += activeRaceMinigame.dir * dt * speed;
    if (activeRaceMinigame.pos >= 98) {
      activeRaceMinigame.pos = 98;
      activeRaceMinigame.dir = -1;
    } else if (activeRaceMinigame.pos <= 2) {
      activeRaceMinigame.pos = 2;
      activeRaceMinigame.dir = 1;
    }
    const c = document.getElementById('raceMiniCursor');
    if (c) c.style.left = `${activeRaceMinigame.pos.toFixed(1)}%`;
    raceMiniAnim = requestAnimationFrame(tick);
  }
  raceMiniAnim = requestAnimationFrame(tick);
}

function resolveRaceMinigame(autoSkip = false) {
  if (!activeRaceMinigame || activeRaceMinigame.stopped) return;
  activeRaceMinigame.stopped = true;
  clearRaceMinigameAsync();

  const mg = activeRaceMinigame;
  const dist = autoSkip ? 14 : Math.abs(mg.pos - 50);
  const fb = document.getElementById('raceMiniFeedback');

  if (mg.type === 'pit') {
    let mult = 1.0;
    if (dist <= 7) {
      mult = 0.58;
      if (fb) { fb.textContent = '⚡ 1.92 s — SVĚTOVÝ REKORD MECHANIKŮ!'; fb.style.color = '#c084fc'; }
      setRadio(`NEUVĚŘITELNÝ PIT STOP 1.92 s pro ${mg.car.fullName}!`);
      pushRaceLog('PIT STOP', `${mg.car.code} odbaven za 1.92 s (Rekord!)`, 'great');
      SoundFX.iconFanfare();
    } else if (dist <= 18) {
      mult = 0.85;
      if (fb) { fb.textContent = '✓ 2.45 s — ČISTÁ ZASTÁVKA V BOXECH'; fb.style.color = '#34d399'; }
      setRadio(`Rychlý pit stop 2.45 s pro ${mg.car.fullName}.`);
      pushRaceLog('PIT STOP', `${mg.car.code} čistý pit 2.45 s`, 'ok');
      SoundFX.chime();
    } else {
      mult = 1.55;
      if (fb) { fb.textContent = '⚠ 4.40 s — ZASEKNUTÁ MATICE KOLA!'; fb.style.color = '#f87171'; }
      setRadio(`Problém na kole! ${mg.car.fullName} ztratil čas v boxech!`);
      pushRaceLog('PIT STOP', `${mg.car.code} pomalý pit 4.40 s`, 'bad');
      SoundFX.beepLow();
    }
    mg.car.inPitTimer = mg.basePitDuration * mult;
  } else if (mg.type === 'ers') {
    if (dist <= 8) {
      mg.car.progress += 0.055;
      mg.car.ers = Math.min(100, mg.car.ers + 20);
      if (fb) { fb.textContent = `⚡ MISTROVSKÉ PŘEDJETÍ! ${mg.car.code} JE PŘED ${mg.rival.code}!`; fb.style.color = '#c084fc'; }
      setRadio(`${mg.car.fullName} využil DRS + ERS a čistě předjel ${mg.rival.fullName}!`);
      pushRaceLog('OVERTAKE', `${mg.car.code} předjel ${mg.rival.code} na brzdách!`, 'great');
      SoundFX.iconFanfare();
    } else if (dist <= 19) {
      mg.car.progress += 0.028;
      if (fb) { fb.textContent = '✓ ÚSPĚŠNÝ ÚTOK NA BRZDÁCH!'; fb.style.color = '#34d399'; }
      setRadio(`${mg.car.fullName} se posouvá vpřed!`);
      pushRaceLog('OVERTAKE', `${mg.car.code} získal náskok v DRS`, 'ok');
      SoundFX.chime();
    } else {
      mg.car.ers = Math.max(0, mg.car.ers - 18);
      mg.car.tyreLife = Math.max(5, mg.car.tyreLife - 5);
      if (fb) { fb.textContent = '⚠ PROBRZDĚNÍ! SOUPEŘ POZICI UBRÁNIL'; fb.style.color = '#f87171'; }
      setRadio(`${mg.car.fullName} probrzdil v útoku na ${mg.rival.fullName}!`);
      pushRaceLog('OVERTAKE', `${mg.car.code} probrzdil proti ${mg.rival.code}`, 'bad');
      SoundFX.beepLow();
    }
  } else if (mg.type === 'defend') {
    if (dist <= 8) {
      mg.car.progress += 0.032;
      if (fb) { fb.textContent = `⚡ DOKONALÁ OBRANA! ${mg.rival.code} ZŮSTÁVÁ VZADU!`; fb.style.color = '#c084fc'; }
      setRadio(`${mg.car.fullName} zavřel dveře přesně na apexu — soupeř nemá šanci!`);
      pushRaceLog('DEFENSE', `${mg.car.code} ubránil pozici proti ${mg.rival.code}!`, 'great');
      SoundFX.iconFanfare();
    } else if (dist <= 19) {
      mg.car.progress += 0.012;
      if (fb) { fb.textContent = '✓ POZICE UBRÁNĚNA!'; fb.style.color = '#34d399'; }
      pushRaceLog('DEFENSE', `${mg.car.code} udržel pozici`, 'ok');
      SoundFX.chime();
    } else {
      mg.car.progress -= 0.032;
      if (fb) { fb.textContent = `⚠ POZDNÍ REAKCE — ${mg.rival.code} PROJEL VNITŘKEM!`; fb.style.color = '#f87171'; }
      pushRaceLog('DEFENSE', `${mg.rival.code} předjel ${mg.car.code}`, 'bad');
      SoundFX.beepLow();
    }
  }

  setTimeout(() => {
    activeRaceMinigame = null;
    resumeRaceFromModal();
  }, 820);
}

function renderRaceMinigameOverlay() {
  const ov = document.getElementById('raceMinigameOverlay');
  if (!ov || !activeRaceMinigame) return;
  const mg = activeRaceMinigame;
  const isPit = mg.type === 'pit';
  const isDef = mg.type === 'defend';
  const accent = isPit ? '#facc15' : isDef ? '#e10600' : '#a855f7';

  ov.classList.remove('hidden');
  ov.innerHTML = `
    <div class="f1-evt-card" style="border-top:4px solid ${accent}">
      <div class="f1-evt-banner" style="background:${accent};color:${isPit ? '#090c12' : '#fff'}">
        <span>${isPit ? 'PIT CREW MINIHRA // PŘEZUTÍ KOL' : isDef ? 'DEFENSE MINIHRA // BRZDNÁ ZÓNA' : 'DRS + ERS DUEL // PŘEDJÍŽDĚCÍ MANÉVR'}</span>
        <span>${mg.car.code}</span>
      </div>
      <div class="f1-evt-body" style="text-align:center">
        <h3 class="f1-evt-title" style="margin-bottom:6px">
          ${isPit ? `${mg.car.fullName} vjíždí do boxů (${mg.car.pitCompound})` : isDef ? `${mg.rival.fullName} útočí na ${mg.car.fullName}!` : `${mg.car.fullName} útočí na ${mg.rival.fullName}!`}
        </h3>
        <p class="f1-evt-desc" style="margin-bottom:18px">
          ${isPit ? 'Zastav utahovák ve fialové zóně pro rekordní pit stop 1.9 s!' : isDef ? 'Tref fialovou brzdnou zónu a zavři soupeři vnitřek zatáčky!' : 'Načasuj plný výkon ERS ve fialové zóně a předjeď soupeře!'}
        </p>

        <div class="f1-timing-bar-wrap">
          <div class="f1-timing-zone green" style="left:32%;width:36%"></div>
          <div class="f1-timing-zone purple" style="left:43%;width:14%"></div>
          <div id="raceMiniCursor" class="f1-timing-cursor" style="left:${mg.pos}%"></div>
        </div>

        <div style="display:flex;justify-content:center;gap:10px;margin-top:18px">
          <button type="button" onclick="resolveRaceMinigame(false)" class="f1-q-primary-btn" style="min-width:220px">
            ${isPit ? 'UTÁHNOUT KOLA (MEZERNÍK)' : isDef ? 'ZAVŘÍT APEX (MEZERNÍK)' : 'AKTIVOVAT ERS (MEZERNÍK)'}
          </button>
          <button type="button" onclick="resolveRaceMinigame(true)" class="gt-btn gt-btn-dark-ghost">
            Auto
          </button>
        </div>
        <div id="raceMiniFeedback" class="num" style="margin-top:12px;font-size:15px;font-weight:900;min-height:22px"></div>
      </div>
    </div>
  `;
}

function triggerDynamicRaceEvent(sorted, currentLap) {
  if (!race || race.paused || race.finished) return;
  if (currentLap >= race.gp.laps) return;

  const fc = race.forecast;
  const activeWin = fc.windows.find(w => currentLap >= w.from && currentLap <= w.to);

  // 1. Forecast-driven RAIN ARRIVAL
  if (activeWin && activeWin.willRain && race.weather === 'dry' && !fc.rainTriggered) {
    fc.rainTriggered = true;
    race.weather = 'rain';
    fc.wetness = 74;
    document.getElementById('raceWeatherPill').textContent = 'DÉŠŤ NA TRATI · I / W';
    renderWeatherForecastBar(currentLap);
    openRaceEventModal({
      shortTag: 'WEATHER',
      banner: 'WEATHER ALERT // DÉŠŤ NA TRATI',
      accent: '#0284c7',
      accentText: '#fff',
      title: 'Nad 2. sektorem se strhl déšť!',
      desc: 'Asfalt rychle klouže a slicky ztrácejí přilnavost. Chceš povolat monoposty pro Intermediates (I) nebo Wet (W)?',
      pitOffer: true,
      defaultComp: 'I'
    });
    return;
  }

  // 2. Forecast-driven TRACK DRYING
  if (activeWin && !activeWin.willRain && race.weather === 'rain' && !fc.dryTriggered) {
    fc.dryTriggered = true;
    race.weather = 'dry';
    fc.wetness = 12;
    document.getElementById('raceWeatherPill').textContent = 'SUCHO · TRAŤ OSYCHÁ';
    renderWeatherForecastBar(currentLap);
    openRaceEventModal({
      shortTag: 'WEATHER',
      banner: 'WEATHER UPDATE // TRAŤ OSYCHÁ',
      accent: '#10b981',
      accentText: '#090c12',
      title: 'Vyjíždí se suchá stopa!',
      desc: 'Déšť ustal a mokré pneumatiky se přehřívají. Chceš přezout zpět na Soft (S) nebo Medium (M)?',
      pitOffer: true,
      defaultComp: 'S'
    });
    return;
  }

  const aiAlive = race.cars.filter(c => !c.isPlayer && !c.dnf && !c.finished);
  const pAlive = race.cars.filter(c => c.isPlayer && !c.dnf && !c.finished);
  if (!pAlive.length) return;

  // Roll event category: 18% Safety Car Crash, 12% VSC, 8% Team Orders (if close), 62% Rich Single-Car DB (60+ events)
  const roll = Math.random();
  if (roll < 0.18 && race.safetyCarTimer <= 0 && !race.usedEvents.sc && aiAlive.length > 4) {
    race.usedEvents.sc = true;
    const victim = aiAlive[Math.floor(Math.random() * aiAlive.length)];
    victim.dnf = true;
    race.safetyCarTimer = 10.0;
    const scEl = document.getElementById('raceScPill');
    if (scEl) { scEl.textContent = 'SAFETY CAR'; scEl.classList.remove('hidden'); }
    const tpl = RACE_SC_CRASH_SCENARIOS[Math.floor(Math.random() * RACE_SC_CRASH_SCENARIOS.length)];
    openRaceEventModal({
      shortTag: 'SAFETY CAR',
      banner: 'SAFETY CAR DEPLOYED // NEHODA NA TRATI',
      accent: '#eab308',
      accentText: '#090c12',
      driver: victim,
      title: tpl.title.replace('{victim}', victim.fullName).replace('{team}', victim.teamName),
      desc: tpl.desc,
      pitOffer: true,
      defaultComp: race.weather === 'rain' ? 'I' : 'S'
    });
    return;
  }

  if (roll < 0.30 && race.safetyCarTimer <= 0 && race.vscTimer <= 0 && !race.usedEvents.vsc) {
    race.usedEvents.vsc = true;
    race.vscTimer = 7.5;
    const scEl = document.getElementById('raceScPill');
    if (scEl) { scEl.textContent = 'VIRTUAL SAFETY CAR'; scEl.classList.remove('hidden'); }
    const tpl = RACE_VSC_SCENARIOS[Math.floor(Math.random() * RACE_VSC_SCENARIOS.length)];
    openRaceEventModal({
      shortTag: 'VSC',
      banner: 'VIRTUAL SAFETY CAR // LEVNÉ PIT OKNO',
      accent: '#f59e0b',
      accentText: '#090c12',
      title: tpl.title,
      desc: tpl.desc,
      pitOffer: true,
      defaultComp: race.weather === 'rain' ? 'I' : 'M'
    });
    return;
  }

  if (roll < 0.38 && !race.usedEvents.team_orders && pAlive.length === 2 && Math.abs(pAlive[0].progress - pAlive[1].progress) < 0.08) {
    race.usedEvents.team_orders = true;
    openRaceEventModal({
      shortTag: 'TEAM ORDERS',
      banner: 'PIT WALL // TÝMOVÁ REŽIE',
      accent: '#e10600',
      accentText: '#fff',
      title: 'Oba tvoje monoposty bojují kolo na kolo!',
      desc: `${pAlive[0].fullName} a ${pAlive[1].fullName} jedou těsně za sebou. Vydáš týmovou režii?`,
      choices: [
        {
          label: 'Prohodit pozice (rychlejší vůz vpřed)',
          sub: 'Čistý týmový průjezd bez zdržení (+1.8 s náskok)',
          primary: true,
          resolve: () => {
            const lead = pAlive[0].progress >= pAlive[1].progress ? pAlive[0] : pAlive[1];
            lead.progress += 0.025;
            return { status: 'great', headline: 'TÝMOVÁ REŽIE PROVEDENA ČISTĚ', detail: `${lead.fullName} má volný vzduch a odjíždí vpřed!` };
          }
        },
        {
          label: 'Nechat je volně závodit (Let Them Race)',
          sub: '+25 % ERS pro oba vozy',
          resolve: () => {
            pAlive.forEach(c => { c.ers = Math.min(100, c.ers + 25); });
            return { status: 'ok', headline: 'VOLNÝ SOUBOJ POVOLEN', detail: 'Oba jezdci bojují čistě a dostávají +25 % ERS!' };
          }
        }
      ]
    });
    return;
  }

  // Pick a fresh Single-Car Event from the 64+ event database
  const avail = (typeof RACE_SINGLE_CAR_EVENTS !== 'undefined')
    ? RACE_SINGLE_CAR_EVENTS.filter(e => !race.usedEvents[e.id])
    : [];
  if (!avail.length) return;

  const tpl = avail[Math.floor(Math.random() * avail.length)];
  race.usedEvents[tpl.id] = true;
  const hero = pAlive[Math.floor(Math.random() * pAlive.length)];
  const heroIdx = sorted.findIndex(c => c.uid === hero.uid);
  const rival = tpl.battleMinigame === 'defend'
    ? (sorted[heroIdx + 1] || sorted[Math.max(0, heroIdx - 1)])
    : (heroIdx > 0 ? sorted[heroIdx - 1] : sorted[1]);

  if (tpl.battleMinigame) {
    openRaceEventModal({
      shortTag: tpl.battleMinigame === 'defend' ? 'DEFENSE' : 'DRS DUEL',
      banner: tpl.banner,
      accent: tpl.accent,
      accentText: tpl.accentText,
      driver: hero,
      heroCar: hero,
      rivalCar: rival,
      title: formatRaceText(tpl.title, hero, rival),
      desc: formatRaceText(tpl.desc, hero, rival),
      choices: [
        {
          label: tpl.battleMinigame === 'defend' ? '⚡ SPUSTIT OBRANNOU MINUHRU!' : '⚡ SPUSTIT ERS PŘEDJÍŽDĚCÍ MINUHRU!',
          sub: 'Přímý souboj na trati — úspěch dá velký posun!',
          primary: true,
          keepPaused: true,
          fn: () => openBattleMinigame(tpl.battleMinigame, hero, rival)
        },
        {
          label: 'Jet konzervativně a šetřit pneu',
          sub: '+10 % životnost pneumatik bez rizika kolize',
          resolve: () => {
            hero.tyreLife = Math.min(100, hero.tyreLife + 10);
            return { status: 'ok', headline: 'KONZERVATIVNÍ TAKTIKA', detail: `${hero.fullName} se vyhnul riziku a ušetřil +10 % pneumatik.` };
          }
        }
      ]
    });
    return;
  }

  openRaceEventModal({
    shortTag: 'RACE CALL',
    banner: tpl.banner,
    accent: tpl.accent,
    accentText: tpl.accentText,
    driver: hero,
    heroCar: hero,
    rivalCar: rival,
    title: formatRaceText(tpl.title, hero, rival),
    desc: formatRaceText(tpl.desc, hero, rival),
    singlePitForHero: !!tpl.singlePitForHero,
    stayOption: tpl.stayOption || null,
    choices: tpl.choices || null,
    defaultComp: race.weather === 'rain' ? 'I' : 'M'
  });
}

function setCarPace(slot, p) {
  const c = race?.cars.find(x => x.isPlayer && x.slot === slot);
  if (c) {
    c.pace = p;
    SoundFX.click();
    renderPitWallControls();
  }
}

function toggleCarERS(slot) {
  const c = race?.cars.find(x => x.isPlayer && x.slot === slot);
  if (!c) return;
  if (!c.ersActive && c.ers < 12) {
    showToast('Nízká kapacita baterie ERS — vyčkej na rekuperaci.');
    return;
  }
  c.ersActive = !c.ersActive;
  SoundFX.chime();
  if (c.ersActive) setRadio(`${c.fullName} aktivuje plný výkon MGU-K (ERS Overtake)!`);
  renderPitWallControls();
}

function setPitComp(slot, cp) {
  const c = race?.cars.find(x => x.isPlayer && x.slot === slot);
  if (c) {
    c.pitCompound = cp;
    SoundFX.click();
    renderPitWallControls();
  }
}

function setPlannedPitLap(slot, lap) {
  const c = race?.cars.find(x => x.isPlayer && x.slot === slot);
  if (!c || !race) return;
  if (lap > 0 && lap <= c.lap) {
    showToast(`Kolo ${lap} již probíhá — zvol pozdější kolo nebo PIT TEĎ.`);
    return;
  }
  c.plannedPitLap = c.plannedPitLap === lap ? 0 : lap;
  SoundFX.click();
  if (c.plannedPitLap > 0) {
    setRadio(`STRATEGIE: ${c.fullName} naplánován do boxů v kole ${c.plannedPitLap} pro směs (${c.pitCompound}).`);
  }
  renderPitWallControls();
}

function togglePit(slot) {
  const c = race?.cars.find(x => x.isPlayer && x.slot === slot);
  if (c) {
    c.pitNext = !c.pitNext;
    if (c.pitNext) c.plannedPitLap = 0;
    SoundFX.chime();
    if (c.pitNext) setRadio(`BOX BOX! ${c.fullName} povolán na konci kola pro směs Pirelli (${c.pitCompound}).`);
    renderPitWallControls();
  }
}

function updatePitWallTelemetry() {
  if (!race) return;
  const compColors = { S: '#e10600', M: '#eab308', H: '#f8fafc', I: '#10b981', W: '#38bdf8' };
  race.cars.filter(c => c.isPlayer).forEach(c => {
    const tyreEl = document.getElementById(`pwTyre_${c.slot}`);
    const lifeEl = document.getElementById(`pwLife_${c.slot}`);
    const ersEl = document.getElementById(`pwErs_${c.slot}`);
    if (tyreEl) {
      tyreEl.textContent = c.tyre;
      tyreEl.style.color = compColors[c.tyre] || '#eab308';
    }
    if (lifeEl) {
      lifeEl.textContent = `${Math.round(c.tyreLife)}%`;
      lifeEl.style.color = c.tyreLife > 50 ? '#34d399' : c.tyreLife > 24 ? '#fbbf24' : '#f87171';
    }
    if (ersEl) {
      ersEl.textContent = `${Math.round(c.ers)}%`;
    }
  });
}

function renderPitWallControls() {
  if (!race) return;
  const pCars = race.cars.filter(c => c.isPlayer).sort((a, b) => a.slot - b.slot);
  const compColors = { S: '#e10600', M: '#eab308', H: '#f8fafc', I: '#10b981', W: '#38bdf8' };
  const totalLaps = race.gp.laps;

  document.getElementById('pitWallControls').innerHTML = pCars.map(c => {
    const tyreClr = compColors[c.tyre] || '#eab308';
    const lifeClr = c.tyreLife > 50 ? '#34d399' : c.tyreLife > 24 ? '#fbbf24' : '#f87171';
    const lapBtns = [];
    for (let l = 2; l <= totalLaps - 1; l++) {
      const passed = l <= c.lap && !race.started ? false : (race.started && l < c.lap);
      const isPlanned = c.plannedPitLap === l;
      lapBtns.push(`
        <button type="button" onclick="setPlannedPitLap(${c.slot}, ${l})" ${passed ? 'disabled' : ''}
                class="gt-pw-lap-btn num ${isPlanned ? 'active' : ''}"
                title="Naplánovat pit stop na Kolo ${l}">
          K${l}
        </button>
      `);
    }

    return `
      <div class="gt-pitwall-card" style="border-left:4px solid ${c.color}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:11px">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div style="width:40px;height:40px;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.22);flex-shrink:0;background:#111622">
              <img src="${getDriverLocalPhoto(c.id)}" alt="${c.fullName}" style="width:100%;height:100%;object-fit:cover;object-position:center 15%" onerror="handleDriverPhotoError(this,'${c.id}')"/>
            </div>
            <div style="min-width:0">
              <div style="display:flex;align-items:center;gap:7px">
                ${renderFlagSVG(c.nat, 18, 12)}
                <span style="font-family:var(--font-display);font-weight:800;font-size:17px;text-transform:uppercase;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.fullName}</span>
              </div>
              <div class="num" style="font-size:11.5px;color:#cbd5e1;display:flex;align-items:center;gap:8px;margin-top:2px">
                <span>PNEU <b id="pwTyre_${c.slot}" style="color:${tyreClr}">${c.tyre}</b> <span id="pwLife_${c.slot}" style="color:${lifeClr};font-weight:700">${Math.round(c.tyreLife)}%</span></span>
                <span style="opacity:0.4">·</span>
                <span>ERS <b id="pwErs_${c.slot}" style="color:#38bdf8">${Math.round(c.ers)}%</b></span>
                ${c.plannedPitLap > 0 ? `<span style="color:#f5d77f;font-weight:700">· Pit K${c.plannedPitLap}</span>` : ''}
              </div>
            </div>
          </div>

          <button onclick="toggleCarERS(${c.slot})"
                  class="gt-pw-ers-btn ${c.ersActive ? 'active' : ''}">
            ERS ${c.ersActive ? 'AKTIVNÍ' : 'OVERTAKE'}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:8px;margin-bottom:8px">
          <!-- Pace Mode -->
          <div class="gt-pw-segment">
            ${[['eco','ŠETŘIT'],['norm','TEMPO'],['push','ÚTOK']].map(([m, lbl]) => `
              <button onclick="setCarPace(${c.slot},'${m}')"
                      class="gt-pw-seg-btn ${c.pace === m ? 'active' : ''}">
                ${lbl}
              </button>
            `).join('')}
          </div>

          <!-- Tyre Compound + Instant Box Call -->
          <div style="display:flex;align-items:center;gap:6px">
            <div class="gt-pw-segment" style="gap:2px">
              ${['S','M','H','I','W'].map(cp => `
                <button onclick="setPitComp(${c.slot},'${cp}')"
                        class="gt-pw-comp-btn num ${c.pitCompound === cp ? 'active' : ''}"
                        style="${c.pitCompound === cp ? `background:${compColors[cp]};color:${cp === 'S' || cp === 'W' ? '#fff' : '#090c12'}` : ''}">
                  ${cp}
                </button>
              `).join('')}
            </div>
            <button onclick="togglePit(${c.slot})"
                    class="gt-pw-pit-btn ${c.pitNext ? 'active' : ''}">
              ${c.pitNext ? 'BOX POTVRZEN' : 'PIT TEĎ'}
            </button>
          </div>
        </div>

        <!-- Planned Pit Lap Selector -->
        <div class="gt-pw-plan-row">
          <span class="gt-pw-plan-lbl">Plán pitu:</span>
          <div class="gt-pw-plan-pills">
            ${lapBtns.join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function resizeRaceCanvas() {
  const c = document.getElementById('raceCanvas');
  if (!c || !c.parentElement) return;
  const r = c.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  c.width = Math.max(300, Math.floor(r.width * dpr));
  c.height = Math.max(240, Math.floor(r.height * dpr));
}

window.addEventListener('resize', () => {
  if (typeof currentView !== 'undefined' && currentView === 'race') resizeRaceCanvas();
});

function getSplinePt(pts, t) {
  return getCatmullPt(pts, t);
}

function raceLoop(now) {
  if (!race || race.finished || race.paused) return;
  const rawDt = Math.min(0.05, (now - race.lastTime) / 1000);
  race.lastTime = now;
  const dt = rawDt * race.speedMult;
  race.elapsed += dt;

  if (race.safetyCarTimer > 0) {
    race.safetyCarTimer -= dt;
    if (race.safetyCarTimer <= 0) {
      document.getElementById('raceScPill').classList.add('hidden');
      setRadio('Zelené vlajky! Safety Car v boxech — restart závodu!');
    }
  }
  if (race.vscTimer > 0) {
    race.vscTimer -= dt;
    if (race.vscTimer <= 0 && race.safetyCarTimer <= 0) {
      document.getElementById('raceScPill').classList.add('hidden');
      setRadio('VSC končí — Zelené vlajky po celé trati!');
    }
  }

  // Smooth wetness tracking
  if (race.forecast) {
    const targetWet = race.weather === 'rain' ? 80 : 0;
    race.forecast.wetness += (targetWet - race.forecast.wetness) * Math.min(1, dt * 0.25);
  }

  const pitDuration = Math.max(1.85, 3.4 - state.tuning.pitcrew * 0.375);
  const wearSaving = 1 - state.tuning.tires * 0.07;

  let pitMinigameCar = null;
  let pitMinigameDur = pitDuration;

  race.cars.forEach(car => {
    if (car.finished || car.dnf) return;
    if (car.tempSpeedTimer > 0) {
      car.tempSpeedTimer -= dt;
      if (car.tempSpeedTimer <= 0) car.tempSpeedMult = 1;
    }

    if (car.inPitTimer > 0) {
      car.inPitTimer -= dt;
      if (car.inPitTimer <= 0) {
        car.tyre = car.pitCompound;
        car.tyreLife = 100;
        car.pitNext = false;
        if (car.isPlayer) {
          setRadio(`${car.fullName} vyjíždí z boxů na čerstvé sadě (${car.tyre})!`);
          renderPitWallControls();
        }
      }
      return;
    }

    // Trigger planned pit lap automatically once car is on that lap
    if (car.isPlayer && car.plannedPitLap > 0 && car.lap >= car.plannedPitLap && car.lap < race.gp.laps && !car.pitNext) {
      car.pitNext = true;
      car.plannedPitLap = 0;
      setRadio(`PLÁN STRATEGIE: Kolo ${car.lap} — ${car.fullName} míří na konci kola do boxů pro směs (${car.pitCompound}).`);
      renderPitWallControls();
    }

    let spd = 0.062 + (car.ovr - 70) * 0.00048;
    const baseWearPerLap = (typeof TYRE_WEAR_PER_LAP !== 'undefined' && TYRE_WEAR_PER_LAP[car.tyre]) || 12.5;
    const paceM = car.pace === 'push' ? 1.05 : car.pace === 'eco' ? 0.955 : 1.0;
    const paceW = car.pace === 'push' ? 1.38 : car.pace === 'eco' ? 0.68 : 1.0;

    spd *= paceM * (car.tempSpeedMult || 1);
    if (car.tyre === 'S') spd *= 1.032;
    if (car.tyre === 'H') spd *= 0.982;

    let wetWearMult = 1.0;
    if (race.weather === 'rain') {
      if (car.tyre !== 'I' && car.tyre !== 'W') spd *= 0.80;
      else spd *= (0.98 + (car.wetStat - 75) * 0.0015);
    } else if (car.tyre === 'I' || car.tyre === 'W') {
      spd *= 0.88;
      wetWearMult = 1.75; // wet tyres overheat fast on dry asphalt
    }

    if (car.tyreLife < 18) spd *= 0.85;

    if (car.ersActive) {
      if (car.ers > 0) {
        spd *= 1.078;
        car.ers = Math.max(0, car.ers - 15 * dt);
      } else {
        car.ersActive = false;
        if (car.isPlayer) renderPitWallControls();
      }
    } else {
      car.ers = Math.min(100, car.ers + (4.5 + (car.isPlayer ? state.tuning.power * 0.75 : 0)) * dt);
    }

    if (race.safetyCarTimer > 0) spd *= 0.58;
    else if (race.vscTimer > 0) spd *= 0.66;

    // Exact distance-based per-lap tyre wear (matches Strategy Briefing 100%!)
    const lapDelta = spd * dt;
    car.tyreLife = Math.max(0, car.tyreLife - lapDelta * baseWearPerLap * paceW * wetWearMult * (car.isPlayer ? wearSaving : 1));

    if (!car.isPlayer) {
      if (race.diff && race.diff.aiErs && race.safetyCarTimer <= 0) {
        if (!car.ersActive && car.ers > 74) car.ersActive = true;
        else if (car.ersActive && car.ers < 26) car.ersActive = false;
      }
      if (car.lap >= race.gp.laps - 1 && car.tyreLife > 34) car.pace = 'push';
      else if (car.tyreLife < 32 && car.lap >= race.gp.laps - 2) car.pace = 'eco';
      else car.pace = 'norm';

      if (!car.pitNext) {
        if (race.weather === 'rain' && car.tyre !== 'I' && car.tyre !== 'W') {
          car.pitNext = true;
          car.pitCompound = 'I';
        } else if (race.weather === 'dry' && (car.tyre === 'I' || car.tyre === 'W')) {
          car.pitNext = true;
          car.pitCompound = 'S';
        } else if (car.tyreLife < 26 && car.lap < race.gp.laps - 1) {
          car.pitNext = true;
          car.pitCompound = car.lap >= race.gp.laps - 3 ? 'S' : 'M';
        }
      }
    }

    const prevLap = Math.floor(car.progress);
    car.progress += spd * dt;
    const newLap = Math.floor(car.progress);

    if (newLap > prevLap && car.progress > 0) {
      const lapT = race.elapsed - car.lapStartTime;
      if (prevLap >= 1 && lapT < car.bestLap) car.bestLap = lapT;
      car.lapStartTime = race.elapsed;
      car.lap = newLap + 1;

      if (car.pitNext && car.lap <= race.gp.laps) {
        const effPit = (race.safetyCarTimer > 0 || race.vscTimer > 0) ? pitDuration * 0.60 : pitDuration;
        car.inPitTimer = effPit;
        if (car.isPlayer && !pitMinigameCar) {
          pitMinigameCar = car;
          pitMinigameDur = effPit;
        }
      }
      if (newLap >= race.gp.laps) {
        car.finished = true;
        car.finishTime = race.elapsed;
      }
      if (car.isPlayer) renderPitWallControls();
    }
  });

  const sorted = [...race.cars].sort((a, b) => {
    if (a.dnf && b.dnf) return b.progress - a.progress;
    if (a.dnf) return 1;
    if (b.dnf) return -1;
    if (a.finished && b.finished) return a.finishTime - b.finishTime;
    if (a.finished) return -1;
    if (b.finished) return 1;
    return b.progress - a.progress;
  });

  const currentLap = Math.min(race.gp.laps, Math.max(1, Math.floor(sorted[0].progress) + 1));
  document.getElementById('raceLap').textContent = currentLap;
  drawRaceTrack(sorted);
  renderTimingTower(sorted);

  if (now - lastPitUiSync > 250) {
    lastPitUiSync = now;
    updatePitWallTelemetry();
    renderWeatherForecastBar(currentLap);
  }

  if (race.cars.filter(c => c.isPlayer).every(c => c.finished)) {
    race.finished = true;
    finishSeasonRace(sorted);
    return;
  }

  // Launch Pit Crew Timing Minigame when player enters pit lane
  if (pitMinigameCar) {
    openPitStopMinigame(pitMinigameCar, pitMinigameDur);
    return;
  }

  // Trigger interactive Broadcast Events (Weather / Safety Car / VSC / DRS / Overheat / Debris / Team Orders)
  race.eventCooldown -= dt;
  if (race.eventCooldown <= 0 && currentLap >= 2 && currentLap < race.gp.laps) {
    race.eventCooldown = 8.5 + Math.random() * 5.5;
    triggerDynamicRaceEvent(sorted, currentLap);
    if (race.paused) return;
  }

  raceAnimId = requestAnimationFrame(raceLoop);
}

function drawRaceTrack() {
  const c = document.getElementById('raceCanvas');
  if (!c || !race) return;
  const ctx = c.getContext('2d');
  const w = c.width;
  const h = c.height;
  const dpr = window.devicePixelRatio || 1;
  ctx.clearRect(0, 0, w, h);

  // Subtle Telemetry Grid Background
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  const step = 36 * dpr;
  for (let gx = 0; gx < w; gx += step) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += step) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  }

  const pts = race.gp.pts;
  const padX = 28 * dpr;
  const padY = 24 * dpr;
  const iw = w - padX * 2;
  const ih = h - padY * 2;

  ctx.beginPath();
  for (let i = 0; i <= 220; i++) {
    const [nx, ny] = getSplinePt(pts, i / 220);
    const x = padX + nx * iw;
    const y = padY + ny * ih;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  // Outer Shadow + FIA Red/White Kerb Base + Asphalt + Racing Line
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.lineWidth = 28 * dpr;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(225, 6, 0, 0.52)';
  ctx.lineWidth = 22 * dpr;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 22 * dpr;
  ctx.setLineDash([8 * dpr, 10 * dpr]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#141a26';
  ctx.lineWidth = 16 * dpr;
  ctx.stroke();

  ctx.strokeStyle = race.gp.color;
  ctx.lineWidth = 1.8 * dpr;
  ctx.setLineDash([7 * dpr, 9 * dpr]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Start/Finish Checkered Line Marker
  const [sx, sy] = getSplinePt(pts, 0);
  const [sx2, sy2] = getSplinePt(pts, 0.01);
  const angle = Math.atan2((sy2 - sy) * ih, (sx2 - sx) * iw);
  ctx.save();
  ctx.translate(padX + sx * iw, padY + sy * ih);
  ctx.rotate(angle);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-3.5 * dpr, -11 * dpr, 7 * dpr, 22 * dpr);
  ctx.fillStyle = '#090c12';
  ctx.fillRect(-3.5 * dpr, -11 * dpr, 3.5 * dpr, 5.5 * dpr);
  ctx.fillRect(0, -5.5 * dpr, 3.5 * dpr, 5.5 * dpr);
  ctx.fillRect(-3.5 * dpr, 0, 3.5 * dpr, 5.5 * dpr);
  ctx.fillRect(0, 5.5 * dpr, 3.5 * dpr, 5.5 * dpr);
  ctx.restore();

  // Draw Active Cars (skipping DNF)
  const drawOrder = [...race.cars].filter(c => !c.dnf).sort((a, b) => (a.isPlayer ? 1 : 0) - (b.isPlayer ? 1 : 0));
  drawOrder.forEach(car => {
    const [cx, cy] = getSplinePt(pts, Math.max(0, car.progress));
    const x = padX + cx * iw;
    const y = padY + cy * ih;

    if (car.isPlayer) {
      ctx.beginPath();
      ctx.arc(x, y, 11.5 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = car.ersActive ? 'rgba(56, 189, 248, 0.35)' : 'rgba(212, 175, 55, 0.32)';
      ctx.fill();
      ctx.strokeStyle = car.ersActive ? '#38bdf8' : '#f5d77f';
      ctx.lineWidth = 2 * dpr;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(x, y, (car.isPlayer ? 5.8 : 4.0) * dpr, 0, Math.PI * 2);
    ctx.fillStyle = car.color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.3 * dpr;
    ctx.stroke();

    if (car.isPlayer) {
      ctx.font = `800 ${10.5 * dpr}px "Inter", sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(car.code, x, y - 14 * dpr);
    }
  });

  if (race.weather === 'rain') {
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
    ctx.lineWidth = 1.2 * dpr;
    race.rainDrops.forEach(d => {
      d.y += 0.026 * d.s;
      d.x -= 0.008 * d.s;
      if (d.y > 1) { d.y = 0; d.x = Math.random(); }
      ctx.beginPath();
      ctx.moveTo(d.x * w, d.y * h);
      ctx.lineTo((d.x - 0.01) * w, (d.y + 0.032) * h);
      ctx.stroke();
    });
  }
}

function renderTimingTower(sorted) {
  const leaderP = sorted[0].progress;
  const lapSec = (race && race.lapTimeSec) || 82.0;
  const useInterval = race && race.gapMode === 'interval';
  const currentLap = Math.max(1, Math.floor(leaderP) + 1);
  const compBg = {
    S: 'background:#e10600;color:#fff',
    M: 'background:#eab308;color:#090c12',
    H: 'background:#f8fafc;color:#090c12',
    I: 'background:#10b981;color:#090c12',
    W: 'background:#38bdf8;color:#090c12'
  };

  document.getElementById('raceTimingTower').innerHTML = sorted.map((c, idx) => {
    let gap = 'LEADER';
    let inDrs = false;
    if (c.dnf) {
      gap = 'OUT';
    } else if (idx > 0) {
      const ahead = sorted[idx - 1];
      const deltaAheadLaps = Math.max(0, ahead.progress - c.progress);
      const deltaAheadSec = deltaAheadLaps * lapSec;
      inDrs = currentLap >= 2 && race && race.weather === 'dry' && race.safetyCarTimer <= 0 && c.inPitTimer <= 0 && deltaAheadSec <= 1.05;

      const refP = useInterval ? ahead.progress : leaderP;
      const deltaLaps = Math.max(0, refP - c.progress);
      if (deltaLaps >= 1.0) {
        const lDown = Math.floor(deltaLaps);
        gap = `+${lDown} ${lDown === 1 ? 'KOLO' : 'KOLA'}`;
      } else {
        gap = `+${(deltaLaps * lapSec).toFixed(1)}s`;
      }
    }

    return `
      <div class="num f1-tt-row ${c.isPlayer ? 'is-player' : ''} ${c.dnf ? 'is-dnf' : ''}">
        <div style="display:flex;align-items:center;gap:7px;min-width:0">
          <span style="width:18px;text-align:right;font-weight:800;color:${idx < 3 && !c.dnf ? '#f5d77f' : '#94a3b8'}">${c.dnf ? '—' : idx + 1}</span>
          <span style="width:3px;height:14px;background:${c.color}"></span>
          <span style="color:#fff;font-weight:700">${c.code}</span>
          ${c.dnf ? `<span class="f1-tt-badge dnf">DNF</span>` : c.inPitTimer > 0 ? `<span class="f1-tt-badge pit">PIT</span>` : inDrs ? `<span class="f1-tt-badge drs">DRS</span>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:7px">
          <span style="font-size:10.5px;color:#cbd5e1;min-width:44px;text-align:right">${gap}</span>
          <span style="width:17px;height:17px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:900;${compBg[c.tyre]}">${c.tyre}</span>
        </div>
      </div>
    `;
  }).join('');
}

function finishSeasonRace(sorted) {
  let flDriver = sorted[0];
  sorted.forEach(c => { if (!c.dnf && c.bestLap < flDriver.bestLap) flDriver = c; });

  sorted.forEach((c, idx) => {
    let pts = c.dnf ? 0 : (FIA_POINTS[idx] || 0);
    if (!c.dnf && idx < 10 && c.uid === flDriver.uid) pts += 1;
    state.seasonData.wdc[c.wdcKey] = (state.seasonData.wdc[c.wdcKey] || 0) + pts;
    state.seasonData.wcc[c.teamId] = (state.seasonData.wcc[c.teamId] || 0) + pts;
  });

  const pCars = sorted.map((c, i) => ({ ...c, pos: i + 1 })).filter(c => c.isPlayer);
  const bestPos = Math.min(...pCars.map(c => c.pos));
  if (bestPos <= 3) state.podiums++;

  const mult = bestPos === 1 ? 1.0 : bestPos === 2 ? 0.72 : bestPos === 3 ? 0.55 : bestPos <= 6 ? 0.36 : bestPos <= 10 ? 0.22 : 0.10;
  const diffMult = (race.diff && race.diff.rewardMult) || 1.0;
  const liveEvt = (typeof getLiveEventState === 'function') ? getLiveEventState().event : null;
  const evtCrMult = liveEvt ? (liveEvt.raceCreditMult || 1.0) : 1.0;
  const evtXpMult = liveEvt ? (liveEvt.raceXpMult || 1.0) : 1.0;

  const earned = Math.round(race.gp.reward * mult * diffMult * evtCrMult);
  const xpEarned = Math.round((bestPos === 1 ? 125 : bestPos <= 3 ? 90 : bestPos <= 10 ? 60 : 35) * evtXpMult);
  state.credits += earned;
  state.racesCompleted = (state.racesCompleted || 0) + 1;

  // Advance active Driver Evolution if EVO driver is in lineup
  let evoNote = '';
  if (state.activeEvo && state.lineup.includes(state.activeEvo.driverId)) {
    state.activeEvo.progress = Math.min(state.activeEvo.required, state.activeEvo.progress + 1);
    if (state.activeEvo.progress >= state.activeEvo.required) {
      evoNote = `EVO Lab: ${DRIVER_MAP[state.activeEvo.driverId]?.name} je připraven k povýšení!`;
    }
  }

  addXP(xpEarned);

  state.seasonData.results.push({ gpId: race.gp.id, bestPos });
  state.seasonData.round++;
  const seasonFinished = state.seasonData.round >= SEASON_CALENDAR.length;
  saveState();
  SoundFX.iconFanfare();
  MusicPlayer.setContextMood('menu');
  if (evoNote) showToast(evoNote);

  openModal(`
    <div style="text-align:center">
      <div class="gt-eyebrow">${race.gp.name} · Oficiální klasifikace</div>
      <h3 style="font-size:28px;font-weight:600;margin:6px 0 0;color:var(--ink-primary);letter-spacing:-0.02em">
        ${bestPos === 1 ? 'Vítězství v Grand Prix' : bestPos <= 3 ? `Stupně vítězů — P${bestPos}` : `Šachovnicová vlajka — P${bestPos}`}
      </h3>
      <div class="num" style="font-size:12.5px;color:var(--ink-secondary);margin-top:6px">
        Nejrychlejší kolo (+1 bod): <b style="color:var(--ink-primary)">${flDriver.fullName}</b> · Obtížnost: <b>${race.diff ? race.diff.name : 'Pro'}</b>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:20px 0;text-align:left">
        ${pCars.map(c => `
          <div class="gt-subpanel" style="padding:14px 16px;background:var(--surface-subtle);display:flex;align-items:center;justify-content:space-between">
            <div style="display:flex;align-items:center;gap:12px">
              <span class="font-display num" style="font-size:26px;font-weight:800;color:var(--f1-crimson)">P${c.pos}</span>
              <div>
                <div style="font-weight:700;font-size:14px;color:var(--ink-primary)">${c.fullName}</div>
                <div style="font-size:11.5px;color:var(--ink-muted)">${state.teamName}</div>
              </div>
            </div>
            <span class="num" style="font-weight:700;font-size:13px;color:#059669">+${FIA_POINTS[c.pos - 1] || 0} b.</span>
          </div>
        `).join('')}
      </div>

      <div style="padding:18px;border-radius:6px;background:#14171f;color:#ffffff">
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.6)">Prize Money FIA</div>
        <div class="num" style="font-size:30px;font-weight:700;color:#f5d77f;margin-top:4px">+${earned.toLocaleString('cs-CZ')} Cr.</div>
      </div>

      <div style="margin-top:20px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
        ${seasonFinished
          ? `<button onclick="showSeasonFinale()" class="gt-btn gt-btn-crimson" style="padding:0 28px">Vyhlášení sezóny →</button>`
          : `
            <button onclick="closeModal(); navigate('season');" class="gt-btn gt-btn-primary">Pokračovat v sezóně →</button>
            <button onclick="closeModal(); navigate('standings');" class="gt-btn gt-btn-light-outline">Tabulka WDC / WCC</button>
          `
        }
      </div>
    </div>
  `);
}

function showSeasonFinale() {
  const wcc = getSortedWCC();
  const myRank = wcc.findIndex(x => x.id === 'player') + 1;
  const bonusCr = myRank === 1 ? 26000 : myRank <= 3 ? 14000 : 7500;
  const endedSeason = state.season;
  state.credits += bonusCr;
  state.freePacks += 1;
  state.season++;
  state.seasonData = createFreshSeasonState();
  saveState();

  openModal(`
    <div style="text-align:center">
      <div class="gt-eyebrow">FIA Gala · Konec sezóny ${endedSeason}</div>
      <h3 style="font-size:28px;font-weight:600;margin:6px 0 0;color:var(--ink-primary)">Konečné umístění konstruktérů: #${myRank}</h3>
      <p style="font-size:13.5px;color:var(--ink-secondary);margin:10px auto 20px;max-width:500px">
        Za celkové umístění v Poháru konstruktérů získává stáj <b>${state.teamName}</b> finanční prémii FIA a bonusový balíček do nové sezóny.
      </p>
      <div style="padding:20px;border-radius:6px;background:#14171f;color:#f5d77f;margin-bottom:20px">
        <div class="num" style="font-size:26px;font-weight:700">
          +${bonusCr.toLocaleString('cs-CZ')} Cr. · +1× Bonus Pack
        </div>
      </div>
      <button onclick="closeModal(); navigate('season');" class="gt-btn gt-btn-crimson" style="padding:0 30px">
        Zahájit sezónu ${state.season} →
      </button>
    </div>
  `);
}
