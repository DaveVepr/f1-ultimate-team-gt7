/* ==========================================================================
   F1 ULTIMATE TEAM — PADDOCK EDITION
   5B. Interactive Qualifying Session (Q1/Q2/Q3 Hotlap Shootout)
       - Tyre & Engine Mode selection for both drivers
       - Live 20-Car Timing Tower with formatted lap times & gaps
       - Interactive Apex / Purple Sector Timing Minigame
       - Qualifying Tactical Events (Traffic, Slipstream Tow, Rain Shower, Yellow Flag)
       - Feeds exact Starting Grid directly into 4-Act Broadcast Cutscene & Race
   ========================================================================== */

let qualiState = null;
let qualiMiniAnim = null;
let qualiKeyHandler = null;

function formatLapTime(sec) {
  const mins = Math.floor(sec / 60);
  const rem = sec - mins * 60;
  return `${mins}:${rem < 10 ? '0' : ''}${rem.toFixed(3)}`;
}

function getBaseQualiLapSec(gp) {
  const baseMap = {
    bahrain: 89.2,
    imola: 74.8,
    monaco: 70.6,
    silverstone: 85.4,
    spa: 103.8,
    monza: 79.3,
    singapore: 90.1,
    suzuka: 88.2,
    interlagos: 69.9,
    abudhabi: 83.4
  };
  return baseMap[gp.id] || 82.0;
}

function closeQualifyingSession() {
  if (qualiMiniAnim) {
    cancelAnimationFrame(qualiMiniAnim);
    qualiMiniAnim = null;
  }
  if (qualiKeyHandler) {
    window.removeEventListener('keydown', qualiKeyHandler);
    qualiKeyHandler = null;
  }
  const ov = document.getElementById('qualifyingOverlay');
  if (ov) ov.classList.add('hidden');
  qualiState = null;
}

function openQualifyingSession() {
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  if (!gp) return;

  const isWet = Math.random() < gp.rainChance * 0.65;
  const baseGrid = computePendingRaceGrid(gp);
  const baseSec = getBaseQualiLapSec(gp);

  qualiState = {
    gp,
    diff: baseGrid.diff,
    baseSec,
    weather: isWet ? 'wet' : 'dry',
    rainPct: isWet ? Math.round(70 + Math.random() * 25) : Math.round(gp.rainChance * 40),
    phase: 'setup', // setup | minigame | event | results
    tyres: [isWet ? 'I' : 'S', isWet ? 'I' : 'S'],
    engine: ['quali', 'quali'],
    minigameDelta: 0,
    minigameLabel: '',
    eventDelta: [0, 0],
    eventLabel: '',
    activeEvent: null,
    miniPos: 0,
    miniDir: 1,
    miniStopped: false,
    entries: baseGrid.grid.map(item => ({
      ...item,
      lapSec: baseSec + (95 - item.effOvr) * 0.085 + (Math.random() - 0.5) * 0.45,
      s1: 'yellow',
      s2: 'yellow',
      s3: 'yellow'
    }))
  };

  SoundFX.chime();
  renderQualifyingOverlay();
}

function setQualiTyre(slot, cp) {
  if (!qualiState || qualiState.phase !== 'setup') return;
  qualiState.tyres[slot] = cp;
  SoundFX.click();
  renderQualifyingOverlay();
}

function setQualiEngine(slot, mode) {
  if (!qualiState || qualiState.phase !== 'setup') return;
  qualiState.engine[slot] = mode;
  SoundFX.click();
  renderQualifyingOverlay();
}

function quickSimQualifying() {
  if (!qualiState) return;
  qualiState.minigameDelta = (Math.random() - 0.45) * 0.25;
  qualiState.minigameLabel = 'Simulované kolo';
  finalizeQualifyingResults();
}

function startQualiHotlap() {
  if (!qualiState) return;
  SoundFX.whoosh();
  qualiState.phase = 'minigame';
  qualiState.miniPos = 8;
  qualiState.miniDir = 1;
  qualiState.miniStopped = false;
  renderQualifyingOverlay();
  runQualiMinigameLoop();
}

function runQualiMinigameLoop() {
  if (qualiMiniAnim) cancelAnimationFrame(qualiMiniAnim);
  if (qualiKeyHandler) window.removeEventListener('keydown', qualiKeyHandler);

  qualiKeyHandler = (e) => {
    if (e.code === 'Space' && qualiState && qualiState.phase === 'minigame' && !qualiState.miniStopped) {
      e.preventDefault();
      lockQualiApex();
    }
  };
  window.addEventListener('keydown', qualiKeyHandler);

  let last = performance.now();
  function tick(now) {
    if (!qualiState || qualiState.phase !== 'minigame' || qualiState.miniStopped) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    qualiState.miniPos += qualiState.miniDir * dt * 142;
    if (qualiState.miniPos >= 98) {
      qualiState.miniPos = 98;
      qualiState.miniDir = -1;
    } else if (qualiState.miniPos <= 2) {
      qualiState.miniPos = 2;
      qualiState.miniDir = 1;
    }
    const cursor = document.getElementById('qualiApexCursor');
    if (cursor) cursor.style.left = `${qualiState.miniPos.toFixed(1)}%`;
    qualiMiniAnim = requestAnimationFrame(tick);
  }
  qualiMiniAnim = requestAnimationFrame(tick);
}

function lockQualiApex() {
  if (!qualiState || qualiState.miniStopped) return;
  qualiState.miniStopped = true;
  if (qualiMiniAnim) cancelAnimationFrame(qualiMiniAnim);
  if (qualiKeyHandler) {
    window.removeEventListener('keydown', qualiKeyHandler);
    qualiKeyHandler = null;
  }

  const dist = Math.abs(qualiState.miniPos - 50);
  if (dist <= 6.5) {
    qualiState.minigameDelta = -0.45;
    qualiState.minigameLabel = 'FIALOVÝ SEKTOR! (-0.450 s)';
    SoundFX.iconFanfare();
  } else if (dist <= 16) {
    qualiState.minigameDelta = -0.18;
    qualiState.minigameLabel = 'ZELENÝ SEKTOR (-0.180 s)';
    SoundFX.chime();
  } else {
    qualiState.minigameDelta = +0.28;
    qualiState.minigameLabel = 'PROBRZDĚNÍ V APEXU (+0.280 s)';
    SoundFX.beepLow();
  }

  const resEl = document.getElementById('qualiMiniFeedback');
  if (resEl) {
    resEl.textContent = qualiState.minigameLabel;
    resEl.style.color = dist <= 6.5 ? '#c084fc' : dist <= 16 ? '#34d399' : '#f87171';
  }

  setTimeout(() => {
    if (!qualiState) return;
    triggerQualiEvent();
  }, 850);
}

function triggerQualiEvent() {
  if (!qualiState) return;
  const sq = calculateSquad();
  const events = [
    {
      code: 'Q3 // TRAFFIC ALERT',
      title: 'Provoz v posledním sektoru',
      desc: `Před ${sq.d1.name} se tvoří vláček pomalejších vozů před nájezdem do posledního měřeného kola.`,
      choices: [
        { label: 'Zpomalit a najít čistý vzduch', sub: 'Bezpečná stopa, mírně chladnější pneu (-0.12 s)', fn: () => { qualiState.eventDelta = [-0.12, -0.06]; qualiState.eventLabel = 'Čistý vzduch v S3'; } },
        { label: 'Riskovat a prorazit provozem', sub: '50% šance na silný slipstream (-0.32 s) nebo ztráta (+0.25 s)', fn: () => {
          const ok = Math.random() < 0.55;
          qualiState.eventDelta = ok ? [-0.32, -0.15] : [0.25, 0.12];
          qualiState.eventLabel = ok ? 'Skvělý slipstream v provozu!' : 'Zdržení za pomalejším vozem';
        }}
      ]
    },
    {
      code: 'TEAM RADIO // SLIPSTREAM',
      title: 'Týmový vzduchový pytel (Tow)',
      desc: `Můžeš využít ${sq.d2.name} jako vodiče na hlavní rovince a vystřelit ${sq.d1.name} do boje o Pole Position.`,
      choices: [
        { label: `Dát tow pro ${sq.d1.code}`, sub: `${sq.d1.code} -0.34 s · ${sq.d2.code} +0.16 s`, fn: () => { qualiState.eventDelta = [-0.34, 0.16]; qualiState.eventLabel = `Týmový tow pro ${sq.d1.code}`; } },
        { label: 'Oba piloti jedou čisté kolo', sub: 'Vyrovnaný výkon pro oba monoposty (-0.08 s)', fn: () => { qualiState.eventDelta = [-0.08, -0.08]; qualiState.eventLabel = 'Čisté jízdy obou vozů'; } }
      ]
    },
    {
      code: 'FIA WEATHER // TRACK EVOLUTION',
      title: 'Vývoj trati v závěru Q3',
      desc: 'Asfalt zrychluje každou sekundou, ale nad 3. sektorem se zvedá nárazový vítr.',
      choices: [
        { label: 'Vyjet jako poslední (Track Evolution)', sub: 'Maximální grip na konci okna (-0.24 s oběma)', fn: () => { qualiState.eventDelta = [-0.24, -0.20]; qualiState.eventLabel = 'Ideální načasování v závěru Q3'; } },
        { label: 'Zajet bankovní kolo hned', sub: 'Jistota bez rizika žluté vlajky (-0.05 s)', fn: () => { qualiState.eventDelta = [-0.05, -0.05]; qualiState.eventLabel = 'Jisté bankovní kolo'; } }
      ]
    },
    {
      code: 'YELLOW FLAG // SECTOR 1',
      title: 'Žlutá vlajka po výletu soupeře',
      desc: 'Jeden ze soupeřů probrzdil do štěrku. Komisaři na chvíli vyvěsili žlutou vlajku.',
      choices: [
        { label: 'Krátce ubrat a šetřit baterii na S2/S3', sub: 'Bez rizika penalizace, silný závěr kola (-0.14 s)', fn: () => { qualiState.eventDelta = [-0.14, -0.10]; qualiState.eventLabel = 'Plný ERS v závěru kola'; } },
        { label: 'Zůstat na plném plynu', sub: '60% šance na -0.35 s, jinak +0.40 s penalizace FIA', fn: () => {
          const ok = Math.random() < 0.6;
          qualiState.eventDelta = ok ? [-0.35, -0.18] : [0.40, 0.15];
          qualiState.eventLabel = ok ? 'Zelená vlajka včas — rekordní sektor!' : 'Penalizace FIA za nerespektování žluté';
        }}
      ]
    }
  ];

  qualiState.activeEvent = events[Math.floor(Math.random() * events.length)];
  qualiState.phase = 'event';
  SoundFX.beepLow();
  renderQualifyingOverlay();
}

function chooseQualiEventOption(idx) {
  if (!qualiState || !qualiState.activeEvent) return;
  const ch = qualiState.activeEvent.choices[idx];
  if (ch && ch.fn) ch.fn();
  SoundFX.click();
  finalizeQualifyingResults();
}

function finalizeQualifyingResults() {
  if (!qualiState) return;
  const q = qualiState;

  q.entries.forEach(item => {
    if (item.isPlayer) {
      const slot = item.slot;
      const tyre = q.tyres[slot];
      const eng = q.engine[slot];

      let tyreBonus = 0;
      if (q.weather === 'wet') {
        tyreBonus = (tyre === 'I') ? -0.45 : +1.35; // slicks on wet lose heavily
      } else {
        tyreBonus = tyre === 'S' ? -0.35 : tyre === 'M' ? 0.0 : tyre === 'H' ? +0.35 : +1.4;
      }
      const engBonus = eng === 'quali' ? -0.22 : 0;
      const wetSkill = q.weather === 'wet' ? -(item.driver.stats.des - 75) * 0.014 : 0;
      const mini = q.minigameDelta * (slot === 0 ? 1.0 : 0.85);
      const evt = q.eventDelta[slot] || 0;

      item.lapSec = q.baseSec + (95 - item.effOvr) * 0.085 + tyreBonus + engBonus + wetSkill + mini + evt + (Math.random() - 0.5) * 0.18;
      item.s1 = mini < -0.25 ? 'purple' : 'green';
      item.s2 = mini < -0.3 ? 'purple' : mini < 0 ? 'green' : 'yellow';
      item.s3 = evt < -0.2 ? 'purple' : evt <= 0 ? 'green' : 'yellow';
    } else {
      // AI qualifying lap
      const wetDelta = q.weather === 'wet' ? -(item.driver.stats.des - 75) * 0.012 : 0;
      item.lapSec = q.baseSec + (95 - item.effOvr) * 0.085 + wetDelta + (Math.random() - 0.5) * 0.42;
    }
  });

  q.entries.sort((a, b) => a.lapSec - b.lapSec);
  const poleSec = q.entries[0].lapSec;
  q.entries.forEach((item, idx) => {
    item.qualiTimeStr = formatLapTime(item.lapSec);
    item.qualiGapStr = idx === 0 ? 'POLE' : `+${(item.lapSec - poleSec).toFixed(3)}s`;
  });

  // Lock official Qualifying Grid into pendingRaceGrid for the Broadcast Cutscene & Race!
  pendingRaceGrid = {
    gpId: q.gp.id,
    diff: q.diff,
    grid: q.entries,
    fromQuali: true
  };

  q.phase = 'results';
  SoundFX.chime();
  renderQualifyingOverlay();
}

function proceedFromQualiToCutscene() {
  const gp = qualiState ? qualiState.gp : null;
  closeQualifyingSession();
  if (gp) {
    startTrackIntroCutscene(true);
  }
}

function renderQualifyingOverlay() {
  const ov = document.getElementById('qualifyingOverlay');
  if (!ov || !qualiState) return;
  const q = qualiState;
  const gp = q.gp;
  const sq = calculateSquad();
  const drivers = [sq.d1, sq.d2];
  const compMeta = {
    S: { name: 'Soft', color: '#e10600', text: '#fff' },
    M: { name: 'Medium', color: '#eab308', text: '#090c12' },
    H: { name: 'Hard', color: '#f8fafc', text: '#090c12' },
    I: { name: 'Inter', color: '#10b981', text: '#090c12' }
  };

  ov.classList.remove('hidden');

  let bodyHtml = '';

  if (q.phase === 'setup') {
    bodyHtml = `
      <div class="f1-quali-panel">
        <div class="f1-q-kicker">PŘEDKVALIFIKAČNÍ NASTAVENÍ // ${gp.track.toUpperCase()}</div>
        <h3 class="f1-q-h3">Zvol pneumatiky a motorový režim pro měřené kolo</h3>
        <div class="f1-q-weather-banner ${q.weather === 'wet' ? 'wet' : 'dry'}">
          <span>${q.weather === 'wet' ? '🌧 MOKRÁ TRAŤ — DOPORUČENY INTERMEDIATES (I)' : '☀ SUCHÁ TRAŤ — DOPORUČENY SOFT (S) PRO MAXIMÁLNÍ GRIP'}</span>
          <b class="num">Šance deště: ${q.rainPct} % · Shoda setupu: ${getSetupMatch(gp)} %</b>
        </div>

        <div class="f1-q-drivers-grid">
          ${drivers.map((d, slot) => `
            <div class="f1-q-driver-box">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                <img src="${getDriverLocalPhoto(d.id)}" alt="${d.name}" class="f1-q-avatar" onerror="handleDriverPhotoError(this,'${d.id}')"/>
                <div>
                  <div style="display:flex;align-items:center;gap:6px">
                    ${renderFlagSVG(d.nat, 16, 11)}
                    <b style="font-size:15px;color:#fff">${d.name}</b>
                  </div>
                  <div class="num" style="font-size:11px;color:#94a3b8">OVR ${d.ovr} · Rychlost ${d.stats.ryc} · Mokro ${d.stats.des}</div>
                </div>
              </div>

              <div class="f1-q-row">
                <span>Pneu pro Q</span>
                <div class="f1-q-btns">
                  ${['S', 'M', 'H', 'I'].map(cp => {
                    const active = q.tyres[slot] === cp;
                    const m = compMeta[cp];
                    return `<button type="button" onclick="setQualiTyre(${slot}, '${cp}')" class="f1-q-pill ${active ? 'active' : ''}" style="${active ? `background:${m.color};color:${m.text};border-color:${m.color}` : ''}">${cp} · ${m.name}</button>`;
                  }).join('')}
                </div>
              </div>

              <div class="f1-q-row">
                <span>Mapování motoru</span>
                <div class="f1-q-btns">
                  <button type="button" onclick="setQualiEngine(${slot}, 'std')" class="f1-q-pill ${q.engine[slot] === 'std' ? 'active' : ''}">Standard</button>
                  <button type="button" onclick="setQualiEngine(${slot}, 'quali')" class="f1-q-pill ${q.engine[slot] === 'quali' ? 'active-red' : ''}">Quali Mode (+Výkon)</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="f1-q-actions">
          <button type="button" onclick="quickSimQualifying()" class="gt-btn gt-btn-dark-ghost">Rychlá simulace Q</button>
          <button type="button" onclick="startQualiHotlap()" class="f1-q-primary-btn">VYJET DO KVALIFIKACE (HOTLAP) →</button>
        </div>
      </div>
    `;
  } else if (q.phase === 'minigame') {
    bodyHtml = `
      <div class="f1-quali-panel f1-q-center">
        <div class="f1-q-kicker" style="color:#c084fc">MINIHRA // SEKTOR 2 — IDEÁLNÍ APEX</div>
        <h3 class="f1-q-h3">Zastav telemetrický kurzor ve fialové zóně!</h3>
        <p style="color:#94a3b8;font-size:13px;margin:0 0 20px">Stiskni <b>MEZERNÍK</b> nebo klikni na tlačítko níže v přesném okamžiku průjezdu apexem.</p>

        <div class="f1-timing-bar-wrap">
          <div class="f1-timing-zone green" style="left:34%;width:32%"></div>
          <div class="f1-timing-zone purple" style="left:43.5%;width:13%"></div>
          <div id="qualiApexCursor" class="f1-timing-cursor" style="left:${q.miniPos}%"></div>
        </div>
        <div class="f1-timing-legend num">
          <span style="color:#f87171">PROBRZDĚNÍ (+0.28s)</span>
          <span style="color:#34d399">ZELENÝ SEKTOR (-0.18s)</span>
          <span style="color:#c084fc">FIALOVÝ SEKTOR (-0.45s)</span>
        </div>

        <button type="button" onclick="lockQualiApex()" class="f1-q-primary-btn" style="margin-top:20px;min-width:260px">
          ZAMKNOUT APEX (MEZERNÍK)
        </button>
        <div id="qualiMiniFeedback" class="num" style="margin-top:14px;font-size:17px;font-weight:900;min-height:24px;letter-spacing:0.06em"></div>
      </div>
    `;
  } else if (q.phase === 'event' && q.activeEvent) {
    const ev = q.activeEvent;
    bodyHtml = `
      <div class="f1-quali-panel">
        <div class="f1-q-kicker" style="color:#facc15">${ev.code}</div>
        <h3 class="f1-q-h3">${ev.title}</h3>
        <p style="color:#cbd5e1;font-size:14px;line-height:1.55;margin:0 0 18px">${ev.desc}</p>
        <div class="f1-q-event-choices">
          ${ev.choices.map((c, idx) => `
            <button type="button" onclick="chooseQualiEventOption(${idx})" class="f1-q-choice-btn">
              <b>${c.label}</b>
              <span>${c.sub}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  } else if (q.phase === 'results') {
    const p1 = q.entries.findIndex(e => e.isPlayer && e.slot === 0) + 1;
    const p2 = q.entries.findIndex(e => e.isPlayer && e.slot === 1) + 1;
    bodyHtml = `
      <div class="f1-quali-panel">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px">
          <div>
            <div class="f1-q-kicker">FIA OFFICIAL CLASSIFICATION // QUALIFYING</div>
            <h3 class="f1-q-h3" style="margin:2px 0 0">Výsledky kvalifikace — ${gp.name}</h3>
            <div class="num" style="font-size:12px;color:#94a3b8;margin-top:4px">
              Tvůj tým: <b style="color:#facc15">P${p1}</b> &amp; <b style="color:#facc15">P${p2}</b>
              ${q.minigameLabel ? ` · ${q.minigameLabel}` : ''}${q.eventLabel ? ` · ${q.eventLabel}` : ''}
            </div>
          </div>
          <button type="button" onclick="proceedFromQualiToCutscene()" class="f1-q-primary-btn">
            SPUSTIT VYSÍLÁNÍ GRAND PRIX →
          </button>
        </div>

        <div class="f1-q-results-grid">
          ${q.entries.map((item, idx) => `
            <div class="f1-q-res-row ${item.isPlayer ? 'is-player' : ''}">
              <span class="f1-q-pos num">${idx + 1}</span>
              <span class="f1-q-bar" style="background:${item.color}"></span>
              <img src="${getDriverLocalPhoto(item.driver.id)}" alt="${item.driver.name}" class="f1-q-res-img" onerror="this.style.display='none'"/>
              <div style="min-width:0;flex:1">
                <div class="f1-q-res-name">${item.driver.name}</div>
                <div class="f1-q-res-team">${item.teamName}</div>
              </div>
              <div class="num" style="text-align:right">
                <div style="font-size:12px;font-weight:800;color:#fff">${item.qualiTimeStr}</div>
                <div style="font-size:10px;color:${idx === 0 ? '#c084fc' : '#94a3b8'}">${item.qualiGapStr}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  ov.innerHTML = `
    <div class="f1-quali-bg">
      <img src="${getTrackBgPhoto(gp.id)}" alt="${gp.track}" />
      <div class="f1-quali-scrim"></div>
    </div>

    <div class="f1-quali-shell">
      <div class="f1-quali-topbar">
        <div style="display:flex;align-items:center;gap:12px">
          <span class="ic-f1-mark">F1</span>
          ${renderFlagSVG(gp.nat, 22, 14)}
          <span style="font-family:'Titillium Web',sans-serif;font-weight:900;font-size:18px;letter-spacing:0.04em;text-transform:uppercase">${gp.name} — KVALIFIKACE</span>
        </div>
        <button type="button" onclick="closeQualifyingSession()" class="gt-btn gt-btn-dark-ghost" style="height:34px;padding:0 14px;font-size:12px">
          ← Zpět do kalendáře
        </button>
      </div>
      ${bodyHtml}
    </div>
  `;
}
