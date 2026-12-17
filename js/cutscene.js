/* ==========================================================================
   F1 ULTIMATE TEAM — PADDOCK EDITION
   5A. 4-Act Official F1 World Feed Broadcast Pre-Race Cutscene
       Sharp Broadcast Lower-Thirds, Red Speed-Bar Wipes, 3D Track Telemetry,
       F1 Archive & Official Qualifying Starting Grid Reveal
   ========================================================================== */

let cutsceneSessionId = 0;
let cutsceneTimers = [];
let cutsceneAnimFrame = null;
let cutsceneAct = 1;
let cutsceneStreaks = [];
let cutsceneFlyT = 0;

function scheduleCutscene(session, ms, fn) {
  const id = setTimeout(() => {
    if (session === cutsceneSessionId) fn();
  }, ms);
  cutsceneTimers.push(id);
}

function clearCutsceneAsync() {
  cutsceneTimers.forEach(clearTimeout);
  cutsceneTimers = [];
  if (cutsceneAnimFrame) {
    cancelAnimationFrame(cutsceneAnimFrame);
    cutsceneAnimFrame = null;
  }
}

function spawnCutsceneCanvasFX(gp) {
  const canvas = document.getElementById('cutsceneCanvas');
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  const ctx = canvas.getContext('2d');

  // Subtle horizontal F1 TV telemetry scanlines & crisp red/white speed streaks
  cutsceneStreaks = Array.from({ length: 42 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (4.5 + Math.random() * 11) * dpr,
    len: (45 + Math.random() * 140) * dpr,
    h: (1 + Math.random() * 1.4) * dpr,
    alpha: 0.08 + Math.random() * 0.24,
    red: Math.random() < 0.42
  }));

  let lastTs = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle broadcast telemetry speed-lines (clean, sharp, never cartoonish)
    cutsceneStreaks.forEach(s => {
      s.x += s.vx * (cutsceneAct === 4 ? 1.35 : 1.0);
      if (s.x - s.len > canvas.width) {
        s.x = -s.len * 0.4;
        s.y = Math.random() * canvas.height;
      }
      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.red ? '#e10600' : '#ffffff';
      ctx.fillRect(s.x - s.len, s.y, s.len, s.h);
      ctx.restore();
    });

    // Animate Flying Lap telemetry marker on Act II SVG circuit
    const flyDot = document.getElementById('cutsceneFlyDot');
    if (flyDot && gp.pts) {
      cutsceneFlyT = (cutsceneFlyT + dt * 0.24) % 1;
      const [nx, ny] = getCatmullPt(gp.pts, cutsceneFlyT);
      const sx = 24 + nx * (400 - 48);
      const sy = 24 + ny * (220 - 48);
      flyDot.setAttribute('cx', sx.toFixed(1));
      flyDot.setAttribute('cy', sy.toFixed(1));
    }

    cutsceneAnimFrame = requestAnimationFrame(frame);
  }
  cutsceneAnimFrame = requestAnimationFrame(frame);
}

function triggerF1WipeFlash() {
  const wipe = document.getElementById('icRedWipe');
  if (!wipe) return;
  wipe.classList.remove('play');
  void wipe.offsetWidth;
  wipe.classList.add('play');
}

function startTrackIntroCutscene(reuseGrid = false) {
  const gp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  if (!gp) return;

  if (!reuseGrid || !pendingRaceGrid || pendingRaceGrid.gpId !== gp.id) {
    computePendingRaceGrid(gp);
  }

  cutsceneSessionId++;
  const session = cutsceneSessionId;
  clearCutsceneAsync();
  cutsceneAct = 1;
  cutsceneFlyT = 0;

  // Start Cutscene-ONLY Soundtrack (and keep it seamlessly playing into Pre-Race Strategy!)
  if (typeof MusicPlayer !== 'undefined' && MusicPlayer.startCutsceneTheme && !MusicPlayer.cutsceneActive) {
    MusicPlayer.startCutsceneTheme();
  }
  SoundFX.whoosh();

  const ov = document.getElementById('trackIntroCutsceneOverlay');
  if (!ov) {
    openPreRaceCutscene();
    return;
  }

  const roundNum = String(Math.min(10, state.seasonData.round + 1)).padStart(2, '0');
  ov.classList.remove('hidden');
  ov.innerHTML = `
    <div class="ic-bg-wrap">
      <img id="icBgImg" src="${getTrackBgPhoto(gp.id)}" alt="${gp.track}" class="ic-bg-img ic-cam-act1" />
      <div class="ic-scrim"></div>
      <canvas id="cutsceneCanvas" class="ic-canvas"></canvas>
      <div id="icRedWipe" class="ic-red-wipe"></div>
      <div class="ic-shutter top"></div>
      <div class="ic-shutter bottom"></div>
    </div>

    <!-- Official F1 World Feed Top Bar -->
    <div class="ic-hud-top">
      <div class="ic-broadcast-pill">
        <span class="ic-f1-mark">F1</span>
        <span class="ic-live-dot"></span>
        <span>WORLD FEED // R${roundNum} ${gp.code}</span>
      </div>
      <div class="ic-act-dots">
        <span id="icDot1" class="ic-dot active">01 OKRUH</span>
        <span id="icDot2" class="ic-dot">02 REKORDY</span>
        <span id="icDot3" class="ic-dot">03 ARCHIV</span>
        <span id="icDot4" class="ic-dot">04 START ROŠT</span>
      </div>
      <button onclick="finishTrackIntroCutscene()" class="ic-skip-btn">
        NA STRATEGII →
      </button>
    </div>

    <!-- Main Broadcast Stage -->
    <div id="icStage" class="ic-stage"></div>

    <!-- Progress Ticker -->
    <div class="ic-progress-bar"><div id="icProgressFill" class="ic-progress-fill"></div></div>
  `;

  spawnCutsceneCanvasFX(gp);

  requestAnimationFrame(() => {
    const fill = document.getElementById('icProgressFill');
    if (fill) fill.style.width = '100%';
  });

  // ACT I (0s): F1 Broadcast Title Lower-Third & Telemetry Spec Strip
  triggerF1WipeFlash();
  renderCutsceneAct1(gp);

  // ACT II (4.4s): FIA Circuit Telemetry & All-Time Winners
  scheduleCutscene(session, 4400, () => {
    cutsceneAct = 2;
    setActiveCutsceneDot(2);
    const img = document.getElementById('icBgImg');
    if (img) img.className = 'ic-bg-img ic-cam-act2';
    triggerF1WipeFlash();
    SoundFX.tensionPulse();
    renderCutsceneAct2(gp);
  });

  // ACT III (9.2s): F1 Historical Archive
  scheduleCutscene(session, 9200, () => {
    cutsceneAct = 3;
    setActiveCutsceneDot(3);
    const img = document.getElementById('icBgImg');
    if (img) img.className = 'ic-bg-img ic-cam-act3';
    triggerF1WipeFlash();
    SoundFX.chime();
    renderCutsceneAct3(gp);
  });

  // ACT IV (14.0s): Official Starting Grid (from Qualifying!)
  scheduleCutscene(session, 14000, () => {
    cutsceneAct = 4;
    setActiveCutsceneDot(4);
    const img = document.getElementById('icBgImg');
    if (img) img.className = 'ic-bg-img ic-cam-act4';
    triggerF1WipeFlash();
    SoundFX.beepLow();
    renderCutsceneAct4(gp);
  });

  // Auto-transition at 18.5s into Strategy & Starting Tyres Briefing (KEEPING MUSIC PLAYING!)
  scheduleCutscene(session, 18500, () => {
    finishTrackIntroCutscene();
  });
}

function setActiveCutsceneDot(actNum) {
  for (let i = 1; i <= 4; i++) {
    const el = document.getElementById(`icDot${i}`);
    if (el) {
      el.classList.toggle('active', i === actNum);
      el.classList.toggle('done', i < actNum);
    }
  }
}

function finishTrackIntroCutscene() {
  cutsceneSessionId++;
  clearCutsceneAsync();
  const ov = document.getElementById('trackIntroCutsceneOverlay');
  if (ov) ov.classList.add('hidden');
  // Intentionally KEEP MusicPlayer cutscene theme playing seamlessly into Pre-Race Strategy!
  openPreRaceCutscene();
}

function renderCutsceneAct1(gp) {
  const stage = document.getElementById('icStage');
  if (!stage) return;
  const roundNum = String(Math.min(10, state.seasonData.round + 1)).padStart(2, '0');
  stage.innerHTML = `
    <div class="ic-act1-wrap">
      <div class="ic-act1-hero-row">
        <div class="ic-act1-crest">${renderCircuitLogoSVG(gp, 118)}</div>
        <div class="ic-act1-titles">
          <div class="ic-act1-loc">
            ${renderFlagSVG(gp.nat, 26, 17)}
            <span>ROUND ${roundNum} // ${gp.location.toUpperCase()} · EST. ${gp.estYear}</span>
          </div>
          <h1 class="ic-act1-title">${gp.name}</h1>
          <div class="ic-act1-track">${gp.track}</div>
        </div>
      </div>

      <div class="ic-act1-specs num">
        <div><span>DÉLKA OKRUHU</span><b>${gp.lengthKm}</b></div>
        <div><span>ZATÁČKY</span><b>${gp.corners}</b></div>
        <div><span>DRS ZÓNY</span><b>${gp.drsZones}</b></div>
        <div><span>MAX. RYCHLOST</span><b>${gp.topSpeed}</b></div>
        <div><span>DÉŠŤ</span><b style="color:#7dd3fc">${Math.round(gp.rainChance * 100)} %</b></div>
      </div>
    </div>
  `;
}

function renderCutsceneAct2(gp) {
  const stage = document.getElementById('icStage');
  if (!stage) return;
  const trackPath = getSmoothCircuitSvgPath(gp.pts, 400, 220, 24, 200);
  const [sfX, sfY] = getCatmullPt(gp.pts, 0);
  const sfSvgX = (24 + sfX * (400 - 48)).toFixed(1);
  const sfSvgY = (24 + sfY * (220 - 48)).toFixed(1);
  const winners = gp.topWinners || [];

  stage.innerHTML = `
    <div class="ic-act2-grid">
      <div class="ic-act2-map-card">
        <div class="ic-kicker">FIA TELEMETRY // ${gp.code} CIRCUIT MAP</div>
        <div class="ic-3d-track-stage">
          <svg viewBox="0 0 400 220" style="width:100%;max-width:440px;height:auto">
            <path d="${trackPath}" fill="none" stroke="rgba(0,0,0,0.7)" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="#e10600" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" class="cutscene-svg-draw"/>
            <circle cx="${sfSvgX}" cy="${sfSvgY}" r="5.5" fill="#ffffff" stroke="#e10600" stroke-width="2.5"/>
            <circle id="cutsceneFlyDot" cx="${sfSvgX}" cy="${sfSvgY}" r="7.5" fill="#ffffff" stroke="#e10600" stroke-width="3"/>
          </svg>
        </div>
        <div class="ic-record-chip num">
          <span>TRAŤOVÝ REKORD</span>
          <b>${gp.lapRecord}</b>
        </div>
      </div>

      <div class="ic-act2-hall">
        <div class="ic-kicker">ALL-TIME WINNERS // ${gp.name.toUpperCase()}</div>
        <h2 class="ic-act-heading">Nejúspěšnější piloti</h2>
        <div class="ic-winners-list">
          ${winners.map((w, idx) => {
            const drv = DRIVER_MAP[w.id];
            return `
              <div class="ic-winner-row" style="--stagger:${idx}">
                <span class="ic-rank-num num">${idx + 1}</span>
                ${drv ? `<img src="${getDriverLocalPhoto(drv.id)}" alt="${drv.name}" class="ic-winner-img" onerror="handleDriverPhotoError(this,'${drv.id}')"/>` : ''}
                ${drv ? renderFlagSVG(drv.nat, 20, 13) : ''}
                <span class="ic-winner-name">${w.label}</span>
              </div>
            `;
          }).join('')}
        </div>
        <div class="ic-funfact-glass">
          <div class="ic-kicker" style="color:#94a3b8;margin-bottom:4px">F1 DATA // PRVNÍ GP ${gp.firstGp}</div>
          <p style="margin:0">${gp.funFact}</p>
        </div>
      </div>
    </div>
  `;
}

function renderCutsceneAct3(gp) {
  const stage = document.getElementById('icStage');
  if (!stage) return;
  const moments = gp.iconicMoments || [];

  stage.innerHTML = `
    <div class="ic-act3-wrap">
      <div class="ic-act3-header">
        <div class="ic-kicker">F1 ARCHIVE // ${gp.track.toUpperCase()}</div>
        <h2 class="ic-act-heading" style="font-size:32px;margin:2px 0 0">Klíčové momenty historie</h2>
      </div>

      <div class="ic-moments-grid">
        ${moments.map((m, idx) => {
          const imgs = (m.drivers || []).map(id => DRIVER_MAP[id]).filter(Boolean);
          return `
            <div class="ic-moment-card" style="--stagger:${idx}">
              <div class="ic-moment-top">
                <span class="ic-year-badge num">${m.year}</span>
                <div class="ic-moment-avatars">
                  ${imgs.map(d => `<img src="${getDriverLocalPhoto(d.id)}" alt="${d.name}" title="${d.name}" onerror="this.style.display='none'"/>`).join('')}
                </div>
              </div>
              <h3 class="ic-moment-title">${m.title}</h3>
              <p class="ic-moment-desc">${m.desc}</p>
              <div class="ic-moment-drivers">
                ${imgs.map(d => `<span>${renderFlagSVG(d.nat, 15, 10)} <b>${d.name}</b></span>`).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderCutsceneAct4(gp) {
  const stage = document.getElementById('icStage');
  if (!stage || !pendingRaceGrid) return;
  const grid = pendingRaceGrid.grid;
  const pole = grid[0];

  stage.innerHTML = `
    <div class="ic-act4-wrap">
      <div class="ic-act4-head">
        <div>
          <div class="ic-kicker">FIA OFFICIAL CLASSIFICATION // QUALIFYING</div>
          <h2 class="ic-act-heading" style="font-size:28px;margin:2px 0 0">Startovní rošt — ${gp.name}</h2>
        </div>
        <div class="ic-pole-badge">
          <span class="ic-pole-tag">POLE</span>
          <img src="${getDriverLocalPhoto(pole.driver.id)}" alt="${pole.driver.name}" style="width:28px;height:28px;object-fit:cover;object-position:top center;border:1px solid rgba(255,255,255,0.25)" onerror="this.style.display='none'"/>
          ${renderFlagSVG(pole.driver.nat, 18, 12)}
          <b style="font-size:14px;color:#fff">${pole.driver.name}</b>
          ${pole.qualiTimeStr ? `<span class="num" style="color:#facc15;font-size:12px;margin-left:4px">${pole.qualiTimeStr}</span>` : ''}
        </div>
      </div>

      <div class="ic-starting-grid">
        ${grid.map((item, idx) => `
          <div class="ic-grid-slot ${item.isPlayer ? 'is-player' : ''}" style="--stagger:${idx}">
            <div class="ic-grid-pos num">${idx + 1}</div>
            <span class="ic-grid-stripe" style="background:${item.color}"></span>
            <img src="${getDriverLocalPhoto(item.driver.id)}" alt="${item.driver.name}" class="ic-grid-avatar" onerror="this.style.display='none'"/>
            <div style="min-width:0;flex:1">
              <div style="display:flex;align-items:center;gap:5px">
                ${renderFlagSVG(item.driver.nat, 14, 9)}
                <span class="ic-grid-name">${item.driver.name}</span>
              </div>
              <div class="ic-grid-team">${item.teamName}</div>
            </div>
            <span class="ic-grid-ovr num">${item.qualiGapStr || (item.isPlayer ? 'TVŮJ TÝM' : `OVR ${item.driver.ovr}`)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
