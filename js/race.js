/* ==========================================================================
   F1 ULTIMATE TEAM — GT7 MASTERPIECE EDITION
   5. Interactive 20-Car FIA Formula 1 Grand Prix Simulator
      (High-DPR Spline Circuit, 5 Red Start Lights, Dual Pit Wall, Rain & SC)
   ========================================================================== */

let race = null;
let raceAnimId = null;
let lastPitUiSync = 0;
const FIA_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

function getSetupMatch(gp) {
  const aeroDiff = Math.abs(state.setup.aero - gp.idealAero);
  const suspDiff = Math.abs(state.setup.susp - gp.idealSusp);
  return Math.max(40, 100 - (aeroDiff + suspDiff) * 5);
}

function startSeasonRace() {
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  const sq = calculateSquad();
  const liv = getLivery();
  const pp = calculatePP();
  const setupMatch = getSetupMatch(gp);
  const diff = (typeof DIFFICULTIES !== 'undefined' && DIFFICULTIES[state.difficulty]) || { id: 'pro', name: 'Pro', aiBonus: 2.4, aiErs: true, rewardMult: 1.25 };
  const seasonDiff = (state.season - 1) * 2.2;
  const ersAggression = (state.setup.ers - 5) * 0.16;

  const grid = [
    {
      driver: sq.d1,
      teamId: 'player',
      color: liv.primary,
      isPlayer: true,
      slot: 0,
      effOvr: sq.d1.ovr + sq.ovrBonus + (pp - 700) * 0.036 + (setupMatch - 75) * 0.11 + ersAggression
    },
    {
      driver: sq.d2,
      teamId: 'player',
      color: liv.primary,
      isPlayer: true,
      slot: 1,
      effOvr: sq.d2.ovr + sq.ovrBonus + (pp - 700) * 0.036 + (setupMatch - 75) * 0.11 + ersAggression
    }
  ];

  RIVAL_TEAMS.forEach(t => {
    t.drivers.forEach(dId => {
      let d = DRIVER_MAP[dId];
      if (!d || state.lineup.includes(d.id)) {
        d = DRIVERS.find(x => !grid.some(g => g.driver.id === x.id)) || DRIVERS[0];
      }
      grid.push({
        driver: d,
        teamId: t.id,
        color: t.color,
        isPlayer: false,
        slot: -1,
        effOvr: d.ovr + (t.carBonus || 0) + diff.aiBonus + seasonDiff
      });
    });
  });

  // Qualifying order
  grid.sort((a, b) => (b.effOvr + Math.random() * 4.2) - (a.effOvr + Math.random() * 4.2));

  const cars = grid.map((item, idx) => ({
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
    tyre: 'M',
    tyreLife: 100,
    ers: 85,
    ersActive: false,
    pace: 'norm',
    pitNext: false,
    pitCompound: 'M',
    inPitTimer: 0
  }));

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

function togglePit(slot) {
  const c = race?.cars.find(x => x.isPlayer && x.slot === slot);
  if (c) {
    c.pitNext = !c.pitNext;
    SoundFX.chime();
    if (c.pitNext) setRadio(`BOX BOX! ${c.fullName} povolán na konci kola pro směs Pirelli (${c.pitCompound}).`);
    renderPitWallControls();
  }
}

function renderPitWallControls() {
  if (!race) return;
  const pCars = race.cars.filter(c => c.isPlayer).sort((a, b) => a.slot - b.slot);
  const compColors = { S: '#e10600', M: '#eab308', H: '#f8fafc', I: '#10b981', W: '#38bdf8' };

  document.getElementById('pitWallControls').innerHTML = pCars.map(c => {
    const tyreClr = compColors[c.tyre] || '#eab308';
    const lifeClr = c.tyreLife > 50 ? '#10b981' : c.tyreLife > 24 ? '#f59e0b' : '#ef4444';
    return `
      <div class="gt-glass" style="border-radius:16px;padding:15px 18px;border-left:4px solid ${c.color}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:11px">
          <div style="display:flex;align-items:center;gap:10px;min-width:0">
            <div style="width:38px;height:38px;border-radius:9px;overflow:hidden;border:1px solid rgba(255,255,255,0.2);flex-shrink:0;background:#111622">
              <img src="${getDriverLocalPhoto(c.id)}" alt="${c.fullName}" style="width:100%;height:100%;object-fit:cover;object-position:center 15%" onerror="handleDriverPhotoError(this,'${c.id}')"/>
            </div>
            <div style="min-width:0">
              <div style="display:flex;align-items:center;gap:7px">
                ${renderFlagSVG(c.nat, 18, 12)}
                <span style="font-family:var(--font-display);font-weight:800;font-size:17px;text-transform:uppercase;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.fullName}</span>
              </div>
              <div class="font-mono" style="font-size:11px;color:var(--text-secondary);display:flex;align-items:center;gap:10px;margin-top:2px">
                <span>PNEU <b style="color:${tyreClr}">${c.tyre}</b> <span style="color:${lifeClr}">${Math.round(c.tyreLife)}%</span></span>
                <span>·</span>
                <span>ERS <b style="color:#38bdf8">${Math.round(c.ers)}%</b></span>
              </div>
            </div>
          </div>

          <button onclick="toggleCarERS(${c.slot})"
                  class="gt-btn"
                  style="height:34px;padding:0 14px;font-size:12.5px;border-radius:9px;${c.ersActive ? 'background:#38bdf8;color:#06101a;font-weight:900;box-shadow:0 0 20px rgba(56,189,248,0.55)' : 'background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.45);color:#bae6fd'}">
            ERS ${c.ersActive ? 'AKTIVNÍ' : 'OVERTAKE'}
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:10px">
          <!-- Pace Mode -->
          <div style="display:flex;gap:4px;background:rgba(6,8,14,0.75);padding:4px;border-radius:10px;border:1px solid rgba(255,255,255,0.08)">
            ${[['eco','ŠETŘIT'],['norm','TEMPO'],['push','ÚTOK']].map(([m, lbl]) => `
              <button onclick="setCarPace(${c.slot},'${m}')"
                      style="flex:1;height:28px;border-radius:7px;font-family:var(--font-display);font-weight:800;font-size:12px;letter-spacing:0.08em;transition:all 0.15s;${c.pace === m ? 'background:#f8fafc;color:#090c12' : 'color:var(--text-muted)'}">
                ${lbl}
              </button>
            `).join('')}
          </div>

          <!-- Tyre Compound + Box Call -->
          <div style="display:flex;align-items:center;gap:6px">
            <div style="display:flex;gap:3px;background:rgba(6,8,14,0.75);padding:4px;border-radius:10px;border:1px solid rgba(255,255,255,0.08)">
              ${['S','M','H','I','W'].map(cp => `
                <button onclick="setPitComp(${c.slot},'${cp}')"
                        class="font-mono"
                        style="width:24px;height:28px;border-radius:6px;font-size:11px;font-weight:800;${c.pitCompound === cp ? `background:${compColors[cp]};color:${cp === 'S' || cp === 'W' ? '#fff' : '#090c12'}` : 'color:var(--text-muted)'}">
                  ${cp}
                </button>
              `).join('')}
            </div>
            <button onclick="togglePit(${c.slot})"
                    class="gt-btn"
                    style="flex:1;height:36px;padding:0 10px;font-size:12px;border-radius:9px;${c.pitNext ? 'background:#e10600;color:#fff;box-shadow:0 0 18px rgba(225,6,0,0.5)' : 'background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);color:#fff'}">
              ${c.pitNext ? 'BOX POTVRZEN' : 'PIT STOP'}
            </button>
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
  const n = pts.length;
  const w = ((t % 1) + 1) % 1;
  const s = w * n;
  const i = Math.floor(s);
  const f = s - i;
  const p0 = pts[(i - 1 + n) % n];
  const p1 = pts[i % n];
  const p2 = pts[(i + 1) % n];
  const p3 = pts[(i + 2) % n];
  const f2 = f * f;
  const f3 = f2 * f;
  return [
    0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * f + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3),
    0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * f + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3)
  ];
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

  // Refresh live tyre % & ERS % on pit wall every 450ms without breaking button clicks
  if (now - lastPitUiSync > 480) {
    lastPitUiSync = now;
    renderPitWallControls();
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
  ctx.beginPath();
  for (let i = 0; i <= 180; i++) {
    const [nx, ny] = getSplinePt(pts, i / 180);
    if (i === 0) ctx.moveTo(nx * w, ny * h);
    else ctx.lineTo(nx * w, ny * h);
  }
  ctx.closePath();

  // FIA Red/White Kerb Base + Asphalt + Racing Line
  ctx.strokeStyle = 'rgba(225, 6, 0, 0.45)';
  ctx.lineWidth = 23 * dpr;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 23 * dpr;
  ctx.setLineDash([8 * dpr, 10 * dpr]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#141a26';
  ctx.lineWidth = 17 * dpr;
  ctx.stroke();

  ctx.strokeStyle = race.gp.color;
  ctx.lineWidth = 1.6 * dpr;
  ctx.setLineDash([7 * dpr, 9 * dpr]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Start/Finish Checkered Line Marker
  const [sx, sy] = getSplinePt(pts, 0);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(sx * w - 4 * dpr, sy * h - 11 * dpr, 8 * dpr, 22 * dpr);

  // Draw 20 Cars (Rivals first, Player cars on top)
  const drawOrder = [...race.cars].sort((a, b) => (a.isPlayer ? 1 : 0) - (b.isPlayer ? 1 : 0));
  drawOrder.forEach(car => {
    const [cx, cy] = getSplinePt(pts, Math.max(0, car.progress));
    const x = cx * w;
    const y = cy * h;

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
      ctx.font = `800 ${10.5 * dpr}px "JetBrains Mono", monospace`;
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
      <div class="font-mono"
           style="display:flex;align-items:center;justify-content:space-between;padding:5px 9px;border-radius:7px;font-size:11.5px;${c.isPlayer ? 'background:rgba(212,175,55,0.22);border:1px solid rgba(212,175,55,0.55);font-weight:800' : 'background:rgba(255,255,255,0.035)'}">
        <div style="display:flex;align-items:center;gap:7px;min-width:0">
          <span style="width:18px;text-align:right;color:${idx < 3 ? 'var(--gt-gold-bright)' : 'var(--text-muted)'}">${idx + 1}</span>
          <span style="width:3px;height:14px;border-radius:99px;background:${c.color}"></span>
          <span style="color:#fff">${c.code}</span>
          ${c.inPitTimer > 0 ? `<span style="font-size:9px;padding:1px 5px;border-radius:4px;background:#e10600;color:#fff">PIT</span>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:10.5px;color:var(--text-secondary)">${gap}</span>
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
    if (idx < 10 && c.id === flDriver.id) pts += 1;
    state.seasonData.wdc[c.id] = (state.seasonData.wdc[c.id] || 0) + pts;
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
