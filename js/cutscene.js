/* ==========================================================================
   F1 ULTIMATE TEAM — PADDOCK EDITION
   5A. 4-Act Cinematic Broadcast Pre-Race Cutscene Engine
       Canvas 2D Speedlines / Particles / Laser Track Flyover + CSS 3D Camera
       (Act I: Circuit Crest & Establishing Shot · Act II: Flying Lap & Records
        Act III: Legendary Moments in History · Act IV: Live 20-Car Grid Reveal)
   ========================================================================== */

let cutsceneSessionId = 0;
let cutsceneTimers = [];
let cutsceneAnimFrame = null;
let cutsceneAct = 1;
let cutsceneParticles = [];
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
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const ctx = canvas.getContext('2d');

  const accent = gp.color || '#e10600';
  const isRainyTrack = gp.id === 'spa' || gp.id === 'interlagos' || gp.id === 'silverstone';
  const isNightTrack = gp.id === 'bahrain' || gp.id === 'singapore' || gp.id === 'abudhabi';

  cutsceneParticles = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (isRainyTrack ? -2.2 : 1.5 + Math.random() * 5.2) * dpr,
    vy: (isRainyTrack ? 5.5 + Math.random() * 6 : (Math.random() - 0.5) * 1.4) * dpr,
    len: (16 + Math.random() * 55) * dpr,
    r: (1.0 + Math.random() * 2.2) * dpr,
    alpha: 0.14 + Math.random() * 0.55,
    gold: Math.random() < 0.35
  }));

  let lastTs = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Volumetric horizon sweep glow
    const pulse = 0.5 + 0.5 * Math.sin(now * 0.0022);
    const grad = ctx.createRadialGradient(
      canvas.width * (0.28 + 0.44 * pulse),
      canvas.height * 0.35,
      10,
      canvas.width * 0.5,
      canvas.height * 0.5,
      canvas.width * 0.72
    );
    grad.addColorStop(0, isNightTrack ? 'rgba(56, 189, 248, 0.14)' : `${accent}26`);
    grad.addColorStop(0.55, 'rgba(245, 215, 127, 0.05)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Horizontal Broadcast Speedlines & Embers / Rain
    cutsceneParticles.forEach(p => {
      p.x += p.vx * (cutsceneAct === 4 ? 1.45 : 1.0);
      p.y += p.vy;
      if (p.x > canvas.width + 80) p.x = -80;
      if (p.x < -80) p.x = canvas.width + 80;
      if (p.y > canvas.height + 60) p.y = -40;
      if (p.y < -60) p.y = canvas.height + 40;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      if (isRainyTrack && cutsceneAct <= 2) {
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.55)';
        ctx.lineWidth = 1.4 * dpr;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 10 * dpr, p.y + 28 * dpr);
        ctx.stroke();
      } else {
        ctx.strokeStyle = p.gold ? '#f5d77f' : accent;
        ctx.lineWidth = p.r;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.len, p.y);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Animate Flying Lap telemetry laser dot if Act II laser canvas is active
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

  // Start Cutscene-ONLY Soundtrack!
  if (typeof MusicPlayer !== 'undefined' && MusicPlayer.startCutsceneTheme) {
    MusicPlayer.startCutsceneTheme();
  }
  SoundFX.whoosh();

  const ov = document.getElementById('trackIntroCutsceneOverlay');
  if (!ov) {
    openPreRaceCutscene();
    return;
  }

  ov.classList.remove('hidden');
  ov.innerHTML = `
    <div class="ic-bg-wrap">
      <img id="icBgImg" src="${getTrackBgPhoto(gp.id)}" alt="${gp.track}" class="ic-bg-img ic-cam-act1" />
      <div class="ic-scrim"></div>
      <div class="ic-laser-sweep"></div>
      <canvas id="cutsceneCanvas" class="ic-canvas"></canvas>
      <div class="ic-shutter top"></div>
      <div class="ic-shutter bottom"></div>
    </div>

    <!-- Top Broadcast Chrome -->
    <div class="ic-hud-top">
      <div class="ic-broadcast-pill">
        <span class="ic-live-dot"></span>
        <span>FIA WORLD FEED · KOLO ${Math.min(10, state.seasonData.round + 1)} / 10 · ${gp.code}</span>
      </div>
      <div class="ic-act-dots">
        <span id="icDot1" class="ic-dot active">01 OKRUH</span>
        <span id="icDot2" class="ic-dot">02 REKORDY</span>
        <span id="icDot3" class="ic-dot">03 MOMENTY</span>
        <span id="icDot4" class="ic-dot">04 START ROŠT</span>
      </div>
      <button onclick="finishTrackIntroCutscene()" class="gt-btn gt-btn-dark-ghost ic-skip-btn">
        Přeskočit na strategii →
      </button>
    </div>

    <!-- Main Dynamic Act Stage -->
    <div id="icStage" class="ic-stage"></div>

    <!-- Progress Ticker -->
    <div class="ic-progress-bar"><div id="icProgressFill" class="ic-progress-fill" style="background:${gp.color}"></div></div>
  `;

  spawnCutsceneCanvasFX(gp);

  // Smooth progress sweep across ~13.8s total
  requestAnimationFrame(() => {
    const fill = document.getElementById('icProgressFill');
    if (fill) fill.style.width = '100%';
  });

  // Render Act I immediately
  renderCutsceneAct1(gp);

  // ACT II (3.3s): 3D Track Flyover + Most Wins Champions
  scheduleCutscene(session, 3300, () => {
    cutsceneAct = 2;
    setActiveCutsceneDot(2);
    const img = document.getElementById('icBgImg');
    if (img) img.className = 'ic-bg-img ic-cam-act2';
    SoundFX.tensionPulse();
    renderCutsceneAct2(gp);
  });

  // ACT III (7.0s): Iconic Legendary Moments
  scheduleCutscene(session, 7000, () => {
    cutsceneAct = 3;
    setActiveCutsceneDot(3);
    const img = document.getElementById('icBgImg');
    if (img) img.className = 'ic-bg-img ic-cam-act3';
    SoundFX.chime();
    renderCutsceneAct3(gp);
  });

  // ACT IV (10.7s): Exact 20-Car Live Qualifying Starting Grid Reveal
  scheduleCutscene(session, 10700, () => {
    cutsceneAct = 4;
    setActiveCutsceneDot(4);
    const img = document.getElementById('icBgImg');
    if (img) img.className = 'ic-bg-img ic-cam-act4';
    SoundFX.beepLow();
    renderCutsceneAct4(gp);
  });

  // Auto-transition at 14.5s into Strategy & Starting Tyres Briefing
  scheduleCutscene(session, 14500, () => {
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
  if (typeof MusicPlayer !== 'undefined' && MusicPlayer.stopCutsceneTheme) {
    MusicPlayer.stopCutsceneTheme(false);
  }
  openPreRaceCutscene();
}

function renderCutsceneAct1(gp) {
  const stage = document.getElementById('icStage');
  if (!stage) return;
  stage.innerHTML = `
    <div class="ic-act1-wrap">
      <div class="ic-act1-crest">${renderCircuitLogoSVG(gp, 138)}</div>
      <div class="ic-act1-loc">
        ${renderFlagSVG(gp.nat, 28, 18)}
        <span>${gp.location} · EST. ${gp.estYear}</span>
      </div>
      <h1 class="ic-act1-title">${gp.name}</h1>
      <div class="ic-act1-track">${gp.track}</div>
      <div class="ic-act1-specs num">
        <div><span>DÉLKA</span><b>${gp.lengthKm}</b></div>
        <div><span>ZATÁČKY</span><b>${gp.corners}</b></div>
        <div><span>DRS ZÓNY</span><b>${gp.drsZones}×</b></div>
        <div><span>MAX RYCHLOST</span><b>${gp.topSpeed}</b></div>
        <div><span>ŠANCE DEŠTĚ</span><b style="color:#7dd3fc">${Math.round(gp.rainChance * 100)} %</b></div>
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
        <div class="ic-kicker">TELEMETRY FLYOVER · ZÁVODNÍ STOPA ${gp.code}</div>
        <div class="ic-3d-track-stage">
          <svg viewBox="0 0 400 220" style="width:100%;max-width:440px;height:auto">
            <path d="${trackPath}" fill="none" stroke="rgba(0,0,0,0.65)" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="${gp.color}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" class="cutscene-svg-draw"/>
            <circle cx="${sfSvgX}" cy="${sfSvgY}" r="6" fill="#ffffff" stroke="${gp.color}" stroke-width="2.5"/>
            <circle id="cutsceneFlyDot" cx="${sfSvgX}" cy="${sfSvgY}" r="8" fill="#ffffff" stroke="${gp.color}" stroke-width="3" style="filter:drop-shadow(0 0 12px #ffffff)"/>
          </svg>
        </div>
        <div class="ic-record-chip num">
          <span>TRAŤOVÝ REKORD</span>
          <b>${gp.lapRecord}</b>
        </div>
      </div>

      <div class="ic-act2-hall">
        <div class="ic-kicker">KRÁLOVÉ OKRUHU · NEJVÍCE VÍTĚZSTVÍ</div>
        <h2 class="ic-act-heading">Rekordmani ${gp.name.replace('GP ', 'Velké ceny ')}</h2>
        <div class="ic-winners-list">
          ${winners.map((w, idx) => {
            const drv = DRIVER_MAP[w.id];
            return `
              <div class="ic-winner-row" style="--stagger:${idx}">
                <span class="ic-rank-num num">0${idx + 1}</span>
                ${drv ? `<img src="${getDriverLocalPhoto(drv.id)}" alt="${drv.name}" class="ic-winner-img" onerror="handleDriverPhotoError(this,'${drv.id}')"/>` : ''}
                ${drv ? renderFlagSVG(drv.nat, 22, 14) : ''}
                <span class="ic-winner-name">${w.label}</span>
              </div>
            `;
          }).join('')}
        </div>
        <div class="ic-funfact-glass">
          <div class="ic-kicker" style="color:#f5d77f;margin-bottom:4px">ARCHIV FORMULE 1 · OD ROKU ${gp.firstGp}</div>
          <p>${gp.funFact}</p>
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
        <div class="ic-kicker" style="color:#f5d77f">HISTORICKÉ KRONIKY · ${gp.track.toUpperCase()}</div>
        <h2 class="ic-act-heading" style="font-size:34px;margin:4px 0 0">Nejlegendárnější momenty historie</h2>
      </div>

      <div class="ic-moments-grid">
        ${moments.map((m, idx) => {
          const imgs = (m.drivers || []).map(id => DRIVER_MAP[id]).filter(Boolean);
          return `
            <div class="ic-moment-card" style="--stagger:${idx};border-top:3px solid ${gp.color}">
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
          <div class="ic-kicker" style="color:#fca5a5">OFICIÁLNÍ KVALIFIKACE DOKONČENA</div>
          <h2 class="ic-act-heading" style="font-size:30px;margin:2px 0 0">Aktuální startovní rošt — ${gp.name}</h2>
        </div>
        <div class="ic-pole-badge">
          <span style="font-size:10px;letter-spacing:0.12em;color:#f5d77f;font-weight:800">POLE POSITION P1</span>
          <div style="display:flex;align-items:center;gap:8px;margin-top:3px">
            <img src="${getDriverLocalPhoto(pole.driver.id)}" alt="${pole.driver.name}" style="width:28px;height:28px;border-radius:50%;object-fit:cover;object-position:top center" onerror="this.style.display='none'"/>
            ${renderFlagSVG(pole.driver.nat, 18, 12)}
            <b style="font-size:14px;color:#fff">${pole.driver.name}</b>
          </div>
        </div>
      </div>

      <div class="ic-starting-grid">
        ${grid.map((item, idx) => `
          <div class="ic-grid-slot ${item.isPlayer ? 'is-player' : ''}" style="--stagger:${idx}">
            <div class="ic-grid-pos num">P${idx + 1}</div>
            <span class="ic-grid-stripe" style="background:${item.color}"></span>
            <img src="${getDriverLocalPhoto(item.driver.id)}" alt="${item.driver.name}" class="ic-grid-avatar" onerror="this.style.display='none'"/>
            <div style="min-width:0;flex:1">
              <div style="display:flex;align-items:center;gap:5px">
                ${renderFlagSVG(item.driver.nat, 14, 9)}
                <span class="ic-grid-name">${item.driver.name}</span>
              </div>
              <div class="ic-grid-team">${item.teamName}</div>
            </div>
            <span class="ic-grid-ovr num">${item.isPlayer ? 'TVŮJ TÝM' : `OVR ${item.driver.ovr}`}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
