/* ==========================================================================
   F1 ULTIMATE TEAM — PADDOCK EDITION
   5B. Interactive Qualifying Session (Q1/Q2/Q3 Hotlap Shootout)
       - Tyre & Engine Mode selection for both drivers
       - 3 Distinct Qualifying Minigames (Apex Precision, Braking Point, Tyre Warm-Up)
       - 38 Qualifying Tactical Events from QUALI_EVENTS_DB with Outcome Feedback!
       - Feeds exact Starting Grid & Lap Times directly into Broadcast Cutscene & Race
   ========================================================================== */

let qualiState = null;
let qualiMiniAnim = null;
let qualiKeyHandler = null;

const QUALI_MINIGAMES = [
  {
    id: 'apex',
    kicker: 'MINIHRA // SEKTOR 2 — IDEÁLNÍ APEX',
    title: 'Zastav telemetrický kurzor ve fialové zóně apexu!',
    desc: 'Stiskni MEZERNÍK nebo tlačítko níže přesně na vrcholu zatáčky.',
    btn: 'ZAMKNOUT APEX (MEZERNÍK)',
    purpleLabel: 'FIALOVÝ APEX! (−0.450 s)',
    greenLabel: 'ZELENÝ SEKTOR (−0.180 s)',
    missLabel: 'PROBRZDĚNÍ V APEXU (+0.280 s)',
    speed: 138
  },
  {
    id: 'braking',
    kicker: 'MINIHRA // ZATÁČKA 1 — BRZDNÝ BOD 100 M',
    title: 'Sešlápni brzdy v přesném bodě brzdné zóny!',
    desc: 'Pozdní brzdy ve fialovém okně ušetří téměř půl sekundy.',
    btn: 'BRZDIT TEĎ! (MEZERNÍK)',
    purpleLabel: 'DOKONALÉ BRZDY NA 95 M! (−0.460 s)',
    greenLabel: 'ČISTÉ BRZDĚNÍ (−0.190 s)',
    missLabel: 'ZABLOKOVÁNÍ PŘEDNÍHO KOLA (+0.290 s)',
    speed: 148
  },
  {
    id: 'warmup',
    kicker: 'MINIHRA // OUT-LAP — TEPLOTA PNEUMATIK',
    title: 'Dostaň pneumatiky přesně do okna 98 °C!',
    desc: 'Tref ideální teplotní pásmo před nájezdem na cílovou rovinku.',
    btn: 'ZAMKNOUT TEPLOTU (MEZERNÍK)',
    purpleLabel: 'IDEÁLNÍ TEPLOTA 98 °C! (−0.440 s)',
    greenLabel: 'DOBRÁ PŘILNAVOST (−0.170 s)',
    missLabel: 'STUDENÉ / PŘEHŘÁTÉ PNEU (+0.260 s)',
    speed: 130
  }
];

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
    phase: 'setup', // setup | minigame | event | outcome | results
    tyres: [isWet ? 'I' : 'S', isWet ? 'I' : 'S'],
    engine: ['quali', 'quali'],
    minigameCfg: QUALI_MINIGAMES[Math.floor(Math.random() * QUALI_MINIGAMES.length)],
    minigameDelta: 0,
    minigameLabel: '',
    eventDelta: [0, 0],
    eventOutcome: null,
    activeEvent: null,
    miniPos: 0,
    miniDir: 1,
    miniStopped: false,
    entries: baseGrid.grid.map(item => ({
      ...item,
      lapSec: baseSec + (95 - item.effOvr) * 0.085 + (Math.random() - 0.5) * 0.45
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
  const speed = qualiState?.minigameCfg?.speed || 140;
  function tick(now) {
    if (!qualiState || qualiState.phase !== 'minigame' || qualiState.miniStopped) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    qualiState.miniPos += qualiState.miniDir * dt * speed;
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

  const cfg = qualiState.minigameCfg;
  const dist = Math.abs(qualiState.miniPos - 50);
  if (dist <= 6.5) {
    qualiState.minigameDelta = -0.45;
    qualiState.minigameLabel = cfg.purpleLabel;
    SoundFX.iconFanfare();
  } else if (dist <= 16.5) {
    qualiState.minigameDelta = -0.18;
    qualiState.minigameLabel = cfg.greenLabel;
    SoundFX.chime();
  } else {
    qualiState.minigameDelta = +0.28;
    qualiState.minigameLabel = cfg.missLabel;
    SoundFX.beepLow();
  }

  const resEl = document.getElementById('qualiMiniFeedback');
  if (resEl) {
    resEl.textContent = qualiState.minigameLabel;
    resEl.style.color = dist <= 6.5 ? '#c084fc' : dist <= 16.5 ? '#34d399' : '#f87171';
  }

  setTimeout(() => {
    if (!qualiState) return;
    triggerQualiEvent();
  }, 850);
}

function formatQualiTemplate(str) {
  const sq = calculateSquad();
  return String(str || '')
    .replace(/\{d1\}/g, sq.d1.name)
    .replace(/\{d2\}/g, sq.d2.name);
}

function triggerQualiEvent() {
  if (!qualiState) return;
  const db = (typeof QUALI_EVENTS_DB !== 'undefined' && QUALI_EVENTS_DB.length) ? QUALI_EVENTS_DB : [];
  if (!db.length) {
    finalizeQualifyingResults();
    return;
  }
  qualiState.activeEvent = db[Math.floor(Math.random() * db.length)];
  qualiState.phase = 'event';
  SoundFX.beepLow();
  renderQualifyingOverlay();
}

function chooseQualiEventOption(idx) {
  if (!qualiState || !qualiState.activeEvent) return;
  const ch = qualiState.activeEvent.choices[idx];
  const res = ch && ch.resolve ? ch.resolve() : { delta: [0, 0], status: 'ok', headline: 'ROZHODNUTÍ PROVEDENO', detail: '' };
  qualiState.eventDelta = res.delta || [0, 0];
  qualiState.eventOutcome = {
    status: res.status || 'ok',
    headline: formatQualiTemplate(res.headline),
    detail: formatQualiTemplate(res.detail)
  };
  qualiState.phase = 'outcome';
  if (res.status === 'great') SoundFX.iconFanfare();
  else if (res.status === 'bad') SoundFX.beepLow();
  else SoundFX.chime();
  renderQualifyingOverlay();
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
        tyreBonus = (tyre === 'I') ? -0.45 : +1.35;
      } else {
        tyreBonus = tyre === 'S' ? -0.35 : tyre === 'M' ? 0.0 : tyre === 'H' ? +0.35 : +1.4;
      }
      const engBonus = eng === 'quali' ? -0.22 : 0;
      const wetSkill = q.weather === 'wet' ? -(item.driver.stats.des - 75) * 0.014 : 0;
      const mini = q.minigameDelta * (slot === 0 ? 1.0 : 0.85);
      const evt = q.eventDelta[slot] || 0;

      item.lapSec = q.baseSec + (95 - item.effOvr) * 0.085 + tyreBonus + engBonus + wetSkill + mini + evt + (Math.random() - 0.5) * 0.18;
    } else {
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
    const cfg = q.minigameCfg;
    bodyHtml = `
      <div class="f1-quali-panel f1-q-center">
        <div class="f1-q-kicker" style="color:#c084fc">${cfg.kicker}</div>
        <h3 class="f1-q-h3">${cfg.title}</h3>
        <p style="color:#94a3b8;font-size:13px;margin:0 0 20px">${cfg.desc}</p>

        <div class="f1-timing-bar-wrap">
          <div class="f1-timing-zone green" style="left:33.5%;width:33%"></div>
          <div class="f1-timing-zone purple" style="left:43.5%;width:13%"></div>
          <div id="qualiApexCursor" class="f1-timing-cursor" style="left:${q.miniPos}%"></div>
        </div>
        <div class="f1-timing-legend num">
          <span style="color:#f87171">CHYBA (+0.28s)</span>
          <span style="color:#34d399">ZELENÝ SEKTOR (−0.18s)</span>
          <span style="color:#c084fc">FIALOVÝ SEKTOR (−0.45s)</span>
        </div>

        <button type="button" onclick="lockQualiApex()" class="f1-q-primary-btn" style="margin-top:20px;min-width:260px">
          ${cfg.btn}
        </button>
        <div id="qualiMiniFeedback" class="num" style="margin-top:14px;font-size:16px;font-weight:800;min-height:24px;letter-spacing:0.04em"></div>
      </div>
    `;
  } else if (q.phase === 'event' && q.activeEvent) {
    const ev = q.activeEvent;
    bodyHtml = `
      <div class="f1-quali-panel">
        <div class="f1-q-kicker" style="color:#facc15">${ev.code}</div>
        <h3 class="f1-q-h3">${formatQualiTemplate(ev.title)}</h3>
        <p style="color:#cbd5e1;font-size:14px;line-height:1.55;margin:0 0 18px">${formatQualiTemplate(ev.desc)}</p>
        <div class="f1-q-event-choices">
          ${ev.choices.map((c, idx) => `
            <button type="button" onclick="chooseQualiEventOption(${idx})" class="f1-q-choice-btn">
              <b>${formatQualiTemplate(c.label)}</b>
              <span>${formatQualiTemplate(c.sub)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  } else if (q.phase === 'outcome' && q.eventOutcome) {
    const oc = q.eventOutcome;
    const clr = oc.status === 'great' ? '#34d399' : oc.status === 'bad' ? '#f87171' : '#38bdf8';
    const badge = oc.status === 'great' ? 'RIZIKO VYŠLO // ÚSPĚCH' : oc.status === 'bad' ? 'NEÚSPĚCH // ZTRÁTA ČASU' : 'VÝSLEDEK ROZHODNUTÍ';
    bodyHtml = `
      <div class="f1-quali-panel f1-q-center" style="border-top:4px solid ${clr}">
        <div class="f1-q-kicker" style="color:${clr}">${badge}</div>
        <h3 class="f1-q-h3" style="color:${clr};margin-bottom:8px">${oc.headline}</h3>
        <p style="color:#e2e8f0;font-size:14.5px;line-height:1.55;margin:0 0 22px">${oc.detail}</p>
        <button type="button" onclick="finalizeQualifyingResults()" class="f1-q-primary-btn">
          ZOBRAZIT OFICIÁLNÍ VÝSLEDKY KVALIFIKACE →
        </button>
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
              ${q.minigameLabel ? ` · ${q.minigameLabel}` : ''}${q.eventOutcome ? ` · ${q.eventOutcome.headline}` : ''}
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
          <span style="font-weight:800;font-size:16px;letter-spacing:0.03em;text-transform:uppercase">${gp.name} — KVALIFIKACE</span>
        </div>
        <button type="button" onclick="closeQualifyingSession()" class="gt-btn gt-btn-dark-ghost" style="height:34px;padding:0 14px;font-size:12px">
          ← Zpět do kalendáře
        </button>
      </div>
      ${bodyHtml}
    </div>
  `;
}
