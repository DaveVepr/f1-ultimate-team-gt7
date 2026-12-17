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

/* ==================== PRE-RACE STRATEGY & STARTING TYRES BRIEFING ==================== */
function openPreRaceCutscene() {
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  if (!gp) return;
  if (!pendingRaceGrid || pendingRaceGrid.gpId !== gp.id) {
    computePendingRaceGrid(gp);
  }
  const maxPitLap = Math.max(2, gp.laps - 1);
  preRaceStrategy = [
    { startTyre: gp.rainChance >= 0.6 ? 'M' : 'S', plannedPitLap: Math.min(maxPitLap, Math.max(2, Math.floor(gp.laps * 0.45))), pitCompound: 'M' },
    { startTyre: 'M', plannedPitLap: Math.min(maxPitLap, Math.max(3, Math.ceil(gp.laps * 0.6))), pitCompound: 'S' }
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
            <div style="font-size:12.5px;color:rgba(226,232,240,0.75)">Zvol si startovní pneumatiky a naplánuj kolo zastávky v boxech pro oba monoposty.</div>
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

/* ==================== 20-CAR GRAND PRIX SIMULATOR ==================== */
function startSeasonRace(strategy = null) {
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  const compGrid = (pendingRaceGrid && pendingRaceGrid.gpId === gp.id) ? pendingRaceGrid : computePendingRaceGrid(gp);
  const diff = compGrid.diff;
  const strat = strategy || preRaceStrategy;
  const grid = compGrid.grid;
  pendingRaceGrid = null;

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
      color: item.color,
      isPlayer: item.isPlayer,
      slot: item.slot,
      ovr: item.effOvr,
      wetStat: item.driver.stats.des,
      progress: -idx * 0.011,
      lap: 1,
      finished: false,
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
      inPitTimer: 0
    };
  });

  race = {
    gp,
    diff,
    cars,
    started: false,
    finished: false,
    speedMult: 1,
    weather: 'dry',
    rainDrops: Array.from({ length: 85 }, () => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() * 0.7 })),
    safetyCarTimer: 0,
    elapsed: 0,
    eventCooldown: 8,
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
  setRaceSpeed(1);
  setRadio(`Kvalifikace dokončena! Vozy stojí na roštu okruhu ${gp.track}. Sleduj 5 červených světel.`);
  renderPitWallControls();

  requestAnimationFrame(() => {
    resizeRaceCanvas();
    drawRaceTrack(cars);
    renderTimingTower(cars);
  });
  runF1StartLights();
}

function runF1StartLights() {
  const overlay = document.getElementById('startLightsOverlay');
  const lights = overlay.querySelectorAll('.f1-light');
  const txt = document.getElementById('startLightsText');
  overlay.classList.remove('hidden');
  lights.forEach(l => {
    l.style.background = '#171d29';
    l.style.boxShadow = 'inset 0 2px 6px rgba(0,0,0,0.8)';
    l.style.borderColor = 'rgba(255,255,255,0.12)';
  });
  txt.textContent = 'FORMOVACÍ KOLO DOKONČENO — PŘIPRAVIT KE STARTU';

  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      if (!race) return;
      lights[i].style.background = '#e10600';
      lights[i].style.borderColor = '#ff6b66';
      lights[i].style.boxShadow = '0 0 30px #e10600, inset 0 2px 6px rgba(255,255,255,0.45)';
      SoundFX.beepLow();
    }, (i + 1) * 380);
  }

  setTimeout(() => {
    if (!race) return;
    lights.forEach(l => {
      l.style.background = '#171d29';
      l.style.boxShadow = 'none';
    });
    txt.textContent = 'LIGHTS OUT AND AWAY WE GO!';
    SoundFX.beepGo();
    race.started = true;
    race.lastTime = performance.now();
    setTimeout(() => {
      if (overlay) overlay.classList.add('hidden');
    }, 420);
    setRadio('Světla zhasla! Všech 20 monopostů akceleruje do první brzdné zóny!');
    if (raceAnimId) cancelAnimationFrame(raceAnimId);
    raceAnimId = requestAnimationFrame(raceLoop);
  }, 2450);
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
  if (raceAnimId) cancelAnimationFrame(raceAnimId);
  race = null;
  MusicPlayer.setContextMood('menu');
  navigate('season');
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
  if (!race || race.finished) return;
  const rawDt = Math.min(0.05, (now - race.lastTime) / 1000);
  race.lastTime = now;
  const dt = rawDt * race.speedMult;
  race.elapsed += dt;

  // Dynamic Weather & Safety Car Events
  race.eventCooldown -= dt;
  if (race.eventCooldown <= 0) {
    race.eventCooldown = 11 + Math.random() * 8;
    if (race.weather === 'dry' && Math.random() < race.gp.rainChance * 0.52) {
      race.weather = 'rain';
      document.getElementById('raceWeatherPill').textContent = 'DÉŠŤ NA TRATI · PŘEZUJ NA I / W';
      setRadio('Začíná pršet! Přilnavost slicků prudce klesá — zvaž zastávku pro Intermediates (I)!');
    } else if (race.safetyCarTimer <= 0 && Math.random() < 0.12) {
      race.safetyCarTimer = 6.5;
      document.getElementById('raceScPill').classList.remove('hidden');
      setRadio('SAFETY CAR VYJÍŽDÍ NA TRAŤ! Ideální okno pro levný Pit Stop s menší ztrátou!');
    }
  }

  if (race.safetyCarTimer > 0) {
    race.safetyCarTimer -= dt;
    if (race.safetyCarTimer <= 0) {
      document.getElementById('raceScPill').classList.add('hidden');
      setRadio('Zelené vlajky! Safety Car v boxech — restart závodu!');
    }
  }

  const pitDuration = Math.max(1.85, 3.4 - state.tuning.pitcrew * 0.375);
  const wearSaving = 1 - state.tuning.tires * 0.07;

  race.cars.forEach(car => {
    if (car.finished) return;
    if (car.inPitTimer > 0) {
      car.inPitTimer -= dt;
      if (car.inPitTimer <= 0) {
        car.tyre = car.pitCompound;
        car.tyreLife = 100;
        car.pitNext = false;
        if (car.isPlayer) {
          setRadio(`${car.fullName} odbaven za ${pitDuration.toFixed(2)} s — čerstvá sada (${car.tyre})!`);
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

    let spd = 0.096 + (car.ovr - 70) * 0.00074;
    const wearBase = car.tyre === 'S' ? 4.3 : car.tyre === 'M' ? 2.6 : car.tyre === 'H' ? 1.6 : 2.4;
    const paceM = car.pace === 'push' ? 1.055 : car.pace === 'eco' ? 0.95 : 1.0;
    const paceW = car.pace === 'push' ? 1.48 : car.pace === 'eco' ? 0.62 : 1.0;

    spd *= paceM;
    if (car.tyre === 'S') spd *= 1.033;
    if (car.tyre === 'H') spd *= 0.981;

    if (race.weather === 'rain') {
      if (car.tyre !== 'I' && car.tyre !== 'W') spd *= 0.81;
      else spd *= (0.98 + (car.wetStat - 75) * 0.0015);
    } else if (car.tyre === 'I' || car.tyre === 'W') {
      spd *= 0.88;
    }

    car.tyreLife = Math.max(0, car.tyreLife - wearBase * paceW * (car.isPlayer ? wearSaving : 1) * dt);
    if (car.tyreLife < 18) spd *= 0.84;

    if (car.ersActive) {
      if (car.ers > 0) {
        spd *= 1.082;
        car.ers = Math.max(0, car.ers - 18 * dt);
      } else {
        car.ersActive = false;
        if (car.isPlayer) renderPitWallControls();
      }
    } else {
      car.ers = Math.min(100, car.ers + (5.2 + (car.isPlayer ? state.tuning.power * 0.85 : 0)) * dt);
    }

    if (race.safetyCarTimer > 0) spd *= 0.62;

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
        car.inPitTimer = race.safetyCarTimer > 0 ? pitDuration * 0.65 : pitDuration;
      }
      if (newLap >= race.gp.laps) {
        car.finished = true;
        car.finishTime = race.elapsed;
      }
      if (car.isPlayer) renderPitWallControls();
    }
  });

  const sorted = [...race.cars].sort((a, b) => {
    if (a.finished && b.finished) return a.finishTime - b.finishTime;
    if (a.finished) return -1;
    if (b.finished) return 1;
    return b.progress - a.progress;
  });

  document.getElementById('raceLap').textContent = Math.min(race.gp.laps, Math.max(1, Math.floor(sorted[0].progress) + 1));
  drawRaceTrack(sorted);
  renderTimingTower(sorted);

  // Smooth telemetry number updates without replacing Pit Wall buttons
  if (now - lastPitUiSync > 250) {
    lastPitUiSync = now;
    updatePitWallTelemetry();
  }

  if (race.cars.filter(c => c.isPlayer).every(c => c.finished)) {
    race.finished = true;
    finishSeasonRace(sorted);
    return;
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

  // Draw 20 Cars (Rivals first, Player cars on top)
  const drawOrder = [...race.cars].sort((a, b) => (a.isPlayer ? 1 : 0) - (b.isPlayer ? 1 : 0));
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
  const compBg = {
    S: 'background:#e10600;color:#fff',
    M: 'background:#eab308;color:#090c12',
    H: 'background:#f8fafc;color:#090c12',
    I: 'background:#10b981;color:#090c12',
    W: 'background:#38bdf8;color:#090c12'
  };

  document.getElementById('raceTimingTower').innerHTML = sorted.map((c, idx) => {
    const gap = idx === 0 ? 'LEADER' : `+${((leaderP - c.progress) * 9.2).toFixed(1)}s`;
    return `
      <div class="num"
           style="display:flex;align-items:center;justify-content:space-between;padding:5px 9px;border-radius:7px;font-size:11.5px;${c.isPlayer ? 'background:rgba(212,175,55,0.22);border:1px solid rgba(212,175,55,0.55);font-weight:800' : 'background:rgba(255,255,255,0.035)'}">
        <div style="display:flex;align-items:center;gap:7px;min-width:0">
          <span style="width:18px;text-align:right;color:${idx < 3 ? '#f5d77f' : '#94a3b8'}">${idx + 1}</span>
          <span style="width:3px;height:14px;border-radius:99px;background:${c.color}"></span>
          <span style="color:#fff">${c.code}</span>
          ${c.inPitTimer > 0 ? `<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:#e10600;color:#fff">PIT</span>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:10.5px;color:#cbd5e1">${gap}</span>
          <span style="width:17px;height:17px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:900;${compBg[c.tyre]}">${c.tyre}</span>
        </div>
      </div>
    `;
  }).join('');
}

function finishSeasonRace(sorted) {
  let flDriver = sorted[0];
  sorted.forEach(c => { if (c.bestLap < flDriver.bestLap) flDriver = c; });

  sorted.forEach((c, idx) => {
    let pts = FIA_POINTS[idx] || 0;
    if (idx < 10 && c.uid === flDriver.uid) pts += 1;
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
