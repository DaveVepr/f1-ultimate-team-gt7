/* ==========================================================================
   F1 ULTIMATE TEAM — GT7 CINEMATIC WALKOUT THEATER
   4. Interactive 3D Foil Pack Rip + Tiered F1 Broadcast × FUT Clue Walkout
      (BRONZE/SILVER Quick Flip · GOLD RARE Spotlight · HERO Broadcast Clues
       · ICON Golden Vault + 5 FIA Start Lights + Shockwave + Stat Count-Up)
   ========================================================================== */

let walkoutSessionId = 0;
let walkoutAnimFrame = null;
let walkoutParticles = [];
let activePackResults = [];
let activePackMeta = null;

function pickWeightedDriver(bucket) {
  if (!bucket || !bucket.length) return DRIVERS[0];
  if (bucket.length === 1) return bucket[0];
  const maxOvr = Math.max(...bucket.map(d => d.ovr));
  const rar = bucket[0].rarity;
  const exp = (rar === 'ICON' || rar === 'HERO') ? 1.15 : 1.75;
  const weights = bucket.map(d => Math.pow(1 + Math.max(0, maxOvr - d.ovr), exp));
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < bucket.length; i++) {
    r -= weights[i];
    if (r <= 0) return bucket[i];
  }
  return bucket[bucket.length - 1];
}

function rollDriverFromRates(rates, minRarity = null) {
  const r = Math.random() * 100;
  let acc = 0;
  let chosen = 'BRONZE';
  for (const [k, v] of Object.entries(rates)) {
    acc += v;
    if (r <= acc) { chosen = k; break; }
  }
  if (minRarity) {
    const order = ['BRONZE', 'SILVER', 'GOLD_RARE', 'HERO', 'ICON'];
    if (order.indexOf(chosen) < order.indexOf(minRarity)) chosen = minRarity;
  }
  const pool = DRIVERS.filter(d => d.rarity === chosen);
  return pickWeightedDriver(pool);
}

function openPack(packId) {
  let pulled = [];
  let packMeta = null;

  if (packId === 'welcome') {
    if (state.freePacks <= 0) return;
    state.freePacks--;
    packMeta = {
      id: 'welcome',
      name: 'GT7 Starter Bonus Pack',
      count: 3,
      img: './assets/images/pack-silver.png',
      foilBg: 'linear-gradient(155deg, #94a3b8 0%, #1e293b 55%, #cbd5e1 100%)',
      accent: '#cbd5e1',
      glow: 'rgba(148, 163, 184, 0.48)'
    };
    // Balanced starter bonus pack: guarantees 1 Silver + 2 mostly Bronze scouting cards
    pulled.push(rollDriverFromRates({ BRONZE: 0, SILVER: 94, GOLD_RARE: 6, HERO: 0, ICON: 0 }, 'SILVER'));
    pulled.push(rollDriverFromRates({ BRONZE: 78, SILVER: 22, GOLD_RARE: 0, HERO: 0, ICON: 0 }));
    pulled.push(rollDriverFromRates({ BRONZE: 92, SILVER: 8, GOLD_RARE: 0, HERO: 0, ICON: 0 }));
  } else {
    const pack = PACKS.find(p => p.id === packId);
    if (!pack || state.credits < pack.price) return;
    state.credits -= pack.price;
    packMeta = pack;
    for (let i = 0; i < pack.count; i++) {
      let minR = null;
      if (i === 0 && pack.id === 'silver') minR = 'SILVER';
      if (i === 0 && pack.id === 'gold') minR = 'GOLD_RARE';
      if (i === 0 && pack.id === 'hero') minR = 'HERO';
      if (i === 0 && pack.id === 'icon') minR = 'HERO';
      pulled.push(rollDriverFromRates(pack.rates, minR));
    }
  }

  state.packsOpened++;
  pulled.sort((a, b) => b.ovr - a.ovr);

  const seenInThisPack = new Set();
  const results = pulled.map(d => {
    const alreadyOwned = state.owned.includes(d.id) || seenInThisPack.has(d.id);
    seenInThisPack.add(d.id);
    if (!alreadyOwned) {
      state.owned.push(d.id);
      return { driver: d, isNew: true, sold: false };
    } else {
      state.duplicates[d.id] = (state.duplicates[d.id] || 0) + 1;
      return { driver: d, isNew: false, sold: false };
    }
  });

  addXP(40);
  saveState();

  activePackResults = results;
  activePackMeta = packMeta;
  launchInteractivePackStage();
}

/* QA & God Mode preview helper to test any walkout rarity directly */
window.__debugWalkout = function (rarity = 'ICON') {
  const pool = DRIVERS.filter(d => d.rarity === rarity);
  const pick = pool[Math.floor(Math.random() * pool.length)] || DRIVERS[0];
  const packMap = { ICON: 'icon', HERO: 'hero', GOLD_RARE: 'gold', SILVER: 'silver', BRONZE: 'bronze' };
  activePackMeta = PACKS.find(p => p.id === packMap[rarity]) || PACKS[0];
  activePackResults = [{ driver: pick, isNew: !state.owned.includes(pick.id), sold: false }];
  launchInteractivePackStage();
};

function getWalkoutTier(driver) {
  if (driver.rarity === 'ICON') return 'ICON';
  if (driver.rarity === 'HERO') return 'HERO';
  if (driver.rarity === 'GOLD_RARE' && driver.ovr >= 88) return 'HERO_GOLD';
  if (driver.rarity === 'GOLD_RARE') return 'GOLD';
  return 'STANDARD';
}

function startWalkoutBackdropFX(tier, accentColor) {
  const canvas = document.getElementById('walkoutCanvas');
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = tier === 'ICON' ? 95 : (tier === 'HERO' || tier === 'HERO_GOLD') ? 68 : 34;
  walkoutParticles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * (tier === 'ICON' ? 1.8 : 1.1),
    vy: -0.45 - Math.random() * (tier === 'ICON' ? 2.4 : 1.5),
    r: 1.2 + Math.random() * (tier === 'ICON' ? 2.5 : 1.9),
    alpha: 0.25 + Math.random() * 0.65,
    color: tier === 'ICON'
      ? (Math.random() > 0.24 ? '#f5d77f' : '#ffffff')
      : tier === 'HERO'
        ? (Math.random() > 0.3 ? '#ef4444' : '#f8fafc')
        : accentColor
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < walkoutParticles.length; i++) {
      const p = walkoutParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      else if (p.x > w + 10) p.x = -10;
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
    ctx.globalAlpha = 1;
    walkoutAnimFrame = requestAnimationFrame(tick);
  }

  if (walkoutAnimFrame) cancelAnimationFrame(walkoutAnimFrame);
  tick();
}

function burstWalkoutSparks(color = '#f5d77f', count = 48) {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 2.2 + Math.random() * 8.2;
    walkoutParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 1.2,
      r: 1.5 + Math.random() * 2.6,
      alpha: 0.92,
      color: Math.random() > 0.25 ? color : '#ffffff'
    });
  }
  if (walkoutParticles.length > 165) {
    walkoutParticles.splice(0, walkoutParticles.length - 165);
  }
}

function triggerStageFlash(color = '#ffffff') {
  const fl = document.getElementById('walkoutFlash');
  if (!fl) return;
  fl.style.background = color;
  fl.classList.remove('active');
  void fl.offsetWidth;
  fl.classList.add('active');
}

function triggerCameraShake() {
  const ov = document.getElementById('walkoutOverlay');
  if (!ov) return;
  ov.classList.remove('wk-shake');
  void ov.offsetWidth;
  ov.classList.add('wk-shake');
}

function triggerShockwave(color = '#d4af37') {
  const sw = document.getElementById('walkoutShockwave');
  if (!sw) return;
  sw.style.setProperty('--wk-accent', color);
  sw.classList.remove('fire');
  void sw.offsetWidth;
  sw.classList.add('fire');
}

function setBeams(indices, color) {
  const overlay = document.getElementById('walkoutOverlay');
  if (overlay && color) overlay.style.setProperty('--wk-beam-color', color);
  for (let i = 1; i <= 5; i++) {
    const el = document.getElementById(`wkBeam${i}`);
    if (!el) continue;
    if (indices.includes(i)) el.classList.add('on');
    else el.classList.remove('on');
  }
}

function setGhostPortrait(driver) {
  const gp = document.getElementById('walkoutGhost');
  if (!gp) return;
  if (!driver) {
    gp.classList.remove('visible');
    gp.innerHTML = '';
    return;
  }
  gp.innerHTML = `<img src="${getDriverLocalPhoto(driver.id)}" alt="" onerror="this.style.display='none'" />`;
  requestAnimationFrame(() => gp.classList.add('visible'));
}

function scheduleBeat(session, delayMs, fn) {
  setTimeout(() => {
    if (session !== walkoutSessionId) return;
    fn();
  }, delayMs);
}

/* Stage 0: Interactive 3D Studio Foil Pack Rip */
function launchInteractivePackStage() {
  const session = ++walkoutSessionId;
  if (typeof MusicPlayer !== 'undefined') MusicPlayer.duckVolume(true);

  const overlay = document.getElementById('walkoutOverlay');
  const stage = document.getElementById('walkoutStage');
  const doorL = document.getElementById('vaultDoorL');
  const doorR = document.getElementById('vaultDoorR');
  const skipBtn = document.getElementById('btnSkipWalkout');

  overlay.classList.remove('hidden', 'wk-dark', 'wk-lit', 'wk-shake');
  skipBtn.classList.remove('hidden');
  doorL.classList.add('hidden');
  doorR.classList.add('hidden');
  doorL.classList.remove('open', 'cracked');
  doorR.classList.remove('open', 'cracked');
  setBeams([], 'rgba(255,255,255,0.3)');
  setGhostPortrait(null);

  const best = activePackResults[0].driver;
  const tier = getWalkoutTier(best);
  startWalkoutBackdropFX(tier, RARITY_META[best.rarity].color);
  SoundFX.chime();

  stage.innerHTML = `
    <div class="wk-clue-card">
      <div class="wk-clue-kicker">BRAND CENTRAL · ${activePackMeta.name.toUpperCase()}</div>
      <div id="interactiveFoilWrap" onclick="tearOpenFoilPack(${session})" style="cursor:pointer">
        ${renderFoilPackGraphic(activePackMeta, true)}
      </div>
      <div class="wk-rip-prompt">Klikni na balíček pro roztržení pečetě</div>
    </div>
  `;
}

function tearOpenFoilPack(session) {
  if (session !== walkoutSessionId) return;
  const wrap = document.getElementById('interactiveFoilWrap');
  if (wrap) {
    wrap.onclick = null;
    const stageEl = wrap.querySelector('.foil-pouch-stage');
    if (stageEl) stageEl.classList.add('is-ripping');
  }
  SoundFX.packRip();
  burstWalkoutSparks(activePackMeta?.accent || '#ffffff', 42);
  scheduleBeat(session, 480, () => {
    triggerStageFlash('#ffffff');
    playWalkoutSequence(session);
  });
}

function playWalkoutSequence(session) {
  if (session !== walkoutSessionId) return;
  const overlay = document.getElementById('walkoutOverlay');
  const stage = document.getElementById('walkoutStage');
  const doorL = document.getElementById('vaultDoorL');
  const doorR = document.getElementById('vaultDoorR');
  const best = activePackResults[0].driver;
  const tier = getWalkoutTier(best);

  overlay.classList.add('wk-dark');

  /* ==================== TIER 4: ICON — GOLDEN VAULT + 5 FIA LIGHTS ==================== */
  if (tier === 'ICON') {
    const gold = '#e5c158';
    doorL.classList.remove('hidden', 'open', 'cracked');
    doorR.classList.remove('hidden', 'open', 'cracked');
    SoundFX.heartbeat();

    stage.innerHTML = `
      <div class="wk-clue-card">
        <div class="wk-clue-kicker" style="color:#f5d77f">GT7 GOLDEN VAULT · DETEKOVÁNA LEGENDA</div>
      </div>
    `;

    // Crack vault doors open slightly
    scheduleBeat(session, 550, () => {
      doorL.classList.add('cracked');
      doorR.classList.add('cracked');
      SoundFX.vaultUnlock();
      triggerStageFlash('rgba(245, 215, 127, 0.35)');
    });

    // Open vault doors & ignite 5 Red FIA Start Lights Gantry
    scheduleBeat(session, 1300, () => {
      doorL.classList.add('open');
      doorR.classList.add('open');
      SoundFX.whoosh();
      stage.innerHTML = `
        <div class="wk-clue-card">
          <div class="wk-clue-kicker" style="color:#f5d77f">FIA HALL OF FAME · ICON WALKOUT</div>
          <div class="wk-gantry" id="wkGantry">
            <div class="wk-gantry-pod"></div>
            <div class="wk-gantry-pod"></div>
            <div class="wk-gantry-pod"></div>
            <div class="wk-gantry-pod"></div>
            <div class="wk-gantry-pod"></div>
          </div>
        </div>
      `;
      for (let i = 0; i < 5; i++) {
        scheduleBeat(session, 240 + i * 330, () => {
          const pods = document.querySelectorAll('#wkGantry .wk-gantry-pod');
          if (pods[i]) pods[i].classList.add('red');
          SoundFX.gantryBeep(i);
          setBeams(Array.from({ length: i + 1 }, (_, k) => k + 1), 'rgba(245, 215, 127, 0.42)');
        });
      }
    });

    // LIGHTS OUT! Clue 1: National Flag
    scheduleBeat(session, 3350, () => {
      overlay.classList.remove('wk-dark');
      overlay.classList.add('wk-lit');
      SoundFX.lightsOutBoom();
      triggerStageFlash('#fff7d6');
      triggerCameraShake();
      burstWalkoutSparks(gold, 70);
      stage.innerHTML = `
        <div class="wk-clue-card">
          <div class="wk-clue-kicker" style="color:#f5d77f">NÁRODNOST ŠAMPIONA</div>
          <div class="wk-clue-flag-wrap">${renderFlagSVG(best.nat, 136, 90)}</div>
          <div class="wk-clue-main">${best.nat}</div>
        </div>
      `;
    });

    // Clue 2: Constructor & Era
    scheduleBeat(session, 4750, () => {
      SoundFX.lightThunk(1.15);
      stage.innerHTML = `
        <div class="wk-clue-card">
          <div class="wk-clue-kicker">KONSTRUKTÉR & HISTORICKÁ ÉRA</div>
          <div class="wk-clue-main">${best.team}</div>
          <div class="wk-clue-stripe" style="background:${best.teamColor}"></div>
          <div class="wk-clue-kicker" style="color:#f5d77f;margin-top:4px">ÉRA ${best.era}</div>
        </div>
      `;
    });

    // Clue 3: Titles & Race Number + Ghost Portrait emerges
    scheduleBeat(session, 6050, () => {
      SoundFX.tensionPulse();
      setGhostPortrait(best);
      const titlesBadge = best.titles > 0 ? `${best.titles}× MISTR SVĚTA F1` : `${best.wins}× VÍTĚZ GRAND PRIX`;
      stage.innerHTML = `
        <div class="wk-clue-card" style="--wk-accent:${gold}">
          <div class="wk-clue-kicker" style="color:#f5d77f">${titlesBadge}</div>
          <div class="wk-clue-number">#${best.number || 1}</div>
        </div>
      `;
    });

    // Final Impact Slam: ICON Card + Shockwave + Kinetic Name + Stat Count-Up
    scheduleBeat(session, 7450, () => {
      triggerStageFlash('#fff9e6');
      triggerShockwave(gold);
      triggerCameraShake();
      SoundFX.cardSlam();
      SoundFX.iconFanfare();
      SoundFX.stadiumRoar();
      burstWalkoutSparks(gold, 95);
      renderWalkoutHeroShowcase(session, best, 'GT7 ICON · SÍŇ SLÁVY', gold, true);
    });
    return;
  }

  /* ==================== TIER 3: HERO / ELITE GOLD 88+ BROADCAST WALKOUT ==================== */
  if (tier === 'HERO' || tier === 'HERO_GOLD') {
    const isHero = tier === 'HERO';
    const accent = isHero ? '#ef4444' : '#eab308';
    const beamCol = isHero ? 'rgba(239, 68, 68, 0.42)' : 'rgba(234, 179, 8, 0.38)';

    // Stadium beams ignite in sequence
    setBeams([1, 5], beamCol);
    SoundFX.lightThunk(0.95);
    scheduleBeat(session, 300, () => { setBeams([1, 2, 4, 5], beamCol); SoundFX.lightThunk(1.1); });
    scheduleBeat(session, 600, () => { setBeams([1, 2, 3, 4, 5], beamCol); SoundFX.lightThunk(1.25); });

    // Clue 1: Flag
    scheduleBeat(session, 750, () => {
      overlay.classList.remove('wk-dark');
      overlay.classList.add('wk-lit');
      SoundFX.whoosh();
      stage.innerHTML = `
        <div class="wk-clue-card">
          <div class="wk-clue-kicker" style="color:${accent}">${isHero ? 'MOTORSPORT HERO WALKOUT' : 'ELITE GOLD RARE WALKOUT'}</div>
          <div class="wk-clue-flag-wrap">${renderFlagSVG(best.nat, 126, 84)}</div>
          <div class="wk-clue-main">${best.nat}</div>
        </div>
      `;
    });

    // Clue 2: Team & Era
    scheduleBeat(session, 2050, () => {
      SoundFX.lightThunk(1.2);
      stage.innerHTML = `
        <div class="wk-clue-card">
          <div class="wk-clue-kicker">STÁJ & ÉRA</div>
          <div class="wk-clue-main">${best.team}</div>
          <div class="wk-clue-stripe" style="background:${best.teamColor}"></div>
          <div class="wk-clue-kicker" style="color:${accent}">${best.era}</div>
        </div>
      `;
    });

    // Clue 3: Race Number + Ghost Portrait
    scheduleBeat(session, 3300, () => {
      SoundFX.tensionPulse();
      setGhostPortrait(best);
      stage.innerHTML = `
        <div class="wk-clue-card" style="--wk-accent:${accent}">
          <div class="wk-clue-kicker">STARTOVNÍ ČÍSLO</div>
          <div class="wk-clue-number">#${best.number || 1}</div>
        </div>
      `;
    });

    // Card Slam
    scheduleBeat(session, 4550, () => {
      triggerStageFlash(isHero ? 'rgba(255,215,220,0.85)' : 'rgba(255,248,210,0.85)');
      triggerShockwave(accent);
      triggerCameraShake();
      SoundFX.cardSlam();
      SoundFX.heroFanfare();
      burstWalkoutSparks(accent, 65);
      renderWalkoutHeroShowcase(session, best, isHero ? 'MOTORSPORT HERO' : 'GOLD RARE ELITE', accent, false);
    });
    return;
  }

  /* ==================== TIER 2: GOLD RARE (84–87) SPOTLIGHT REVEAL ==================== */
  if (tier === 'GOLD') {
    const accent = '#eab308';
    overlay.classList.remove('wk-dark');
    overlay.classList.add('wk-lit');
    setBeams([2, 3, 4], 'rgba(234, 179, 8, 0.34)');
    SoundFX.whoosh();

    stage.innerHTML = `
      <div class="wk-clue-card">
        <div class="wk-clue-kicker" style="color:${accent}">GOLD RARE · PADDOCK REVEAL</div>
        <div class="wk-clue-flag-wrap">${renderFlagSVG(best.nat, 110, 74)}</div>
        <div class="wk-clue-main" style="font-size:clamp(30px,4.5vw,50px)">${best.team}</div>
      </div>
    `;

    scheduleBeat(session, 1350, () => {
      triggerStageFlash('rgba(255,250,220,0.7)');
      triggerShockwave(accent);
      SoundFX.cardSlam();
      SoundFX.chime();
      burstWalkoutSparks(accent, 40);
      renderWalkoutHeroShowcase(session, best, 'GOLD RARE', accent, false);
    });
    return;
  }

  /* ==================== TIER 1: STANDARD (BRONZE / SILVER) QUICK FLIP ==================== */
  const accent = RARITY_META[best.rarity].color;
  overlay.classList.remove('wk-dark');
  overlay.classList.add('wk-lit');
  setBeams([3], 'rgba(226, 232, 240, 0.25)');
  SoundFX.cardFlip();
  renderWalkoutHeroShowcase(session, best, RARITY_META[best.rarity].czLabel.toUpperCase(), accent, false);
}

function animateDriverName(session, elId, fullName) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = '';
  for (let i = 0; i < fullName.length; i++) {
    scheduleBeat(session, i * 28, () => {
      const target = document.getElementById(elId);
      if (target) target.textContent = fullName.slice(0, i + 1);
    });
  }
}

function animateCardStatsCountUp(session, container) {
  if (!container) return;
  const valEls = container.querySelectorAll('.fut-stat-val');
  valEls.forEach((el, idx) => {
    const finalVal = parseInt(el.textContent, 10);
    if (isNaN(finalVal)) return;
    const startVal = Math.max(40, finalVal - 24);
    const startTime = performance.now() + idx * 55;
    const dur = 520;
    function step(now) {
      if (session !== walkoutSessionId) return;
      const t = Math.min(1, Math.max(0, (now - startTime) / dur));
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(startVal + (finalVal - startVal) * eased);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = finalVal;
    }
    requestAnimationFrame(step);
  });
}

function renderWalkoutHeroShowcase(session, driver, badgeText, accent, isIcon) {
  const stage = document.getElementById('walkoutStage');
  stage.innerHTML = `
    <div class="wk-hero-showcase" style="--wk-accent:${accent}">
      <div class="wk-tier-banner">${badgeText}</div>
      <div id="wkSlamCard" class="wk-card-slam ${isIcon ? 'is-icon' : ''}">
        ${renderDriverCardHTML(driver, { size: 'lg', showBadges: false })}
      </div>
      <div id="wkTypedName" class="wk-driver-title"></div>
      <div class="wk-driver-meta">${driver.bio}</div>
      <div style="margin-top:8px">
        <button onclick="renderPackSummaryScreen()" class="gt-btn gt-btn-primary" style="min-width:220px">
          ${activePackResults.length > 1 ? `Zobrazit všechny karty (${activePackResults.length}) →` : 'Pokračovat do přehledu →'}
        </button>
      </div>
    </div>
  `;

  animateDriverName(session, 'wkTypedName', driver.name);
  animateCardStatsCountUp(session, document.getElementById('wkSlamCard'));
}

function skipWalkout() {
  walkoutSessionId++;
  const doorL = document.getElementById('vaultDoorL');
  const doorR = document.getElementById('vaultDoorR');
  if (doorL) doorL.classList.add('hidden');
  if (doorR) doorR.classList.add('hidden');
  setGhostPortrait(null);
  renderPackSummaryScreen();
}

function renderPackSummaryScreen() {
  walkoutSessionId++;
  const skipBtn = document.getElementById('btnSkipWalkout');
  if (skipBtn) skipBtn.classList.add('hidden');
  setGhostPortrait(null);

  const stage = document.getElementById('walkoutStage');
  const unsoldDupes = activePackResults.filter(r => !r.isNew && !r.sold);
  const unsoldValue = unsoldDupes.reduce((sum, r) => sum + RARITY_META[r.driver.rarity].sellValue, 0);

  stage.innerHTML = `
    <div class="wk-summary-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px;margin-bottom:22px;text-align:left;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:16px">
        <div>
          <div class="wk-clue-kicker">BRAND CENTRAL · OBSAH BALÍČKU</div>
          <h3 style="font-size:26px;font-weight:500;margin:4px 0 0;color:#fff">${activePackMeta ? activePackMeta.name : 'Balíček jezdců'}</h3>
        </div>
        <div style="font-size:12.5px;color:rgba(255,255,255,0.62)">
          Neprodané duplikáty zůstávají uloženy ve Skladu duplikátů.
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:22px;margin-bottom:24px">
        ${activePackResults.map((res, idx) => {
          const sellVal = RARITY_META[res.driver.rarity].sellValue;
          return `
            <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
              ${renderDriverCardHTML(res.driver, { size: 'md', showBadges: false })}
              ${res.isNew
                ? `<div style="font-size:11.5px;font-weight:600;padding:5px 12px;border-radius:4px;background:rgba(16,185,129,0.16);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7">NOVÝ V KLUBU</div>`
                : res.sold
                  ? `<div style="font-size:11.5px;font-weight:600;padding:5px 12px;border-radius:4px;background:rgba(255,255,255,0.08);color:#94a3b8">PRODÁNO (+${sellVal.toLocaleString('cs-CZ')} Cr.)</div>`
                  : `
                    <div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%">
                      <span style="font-size:11px;font-weight:600;color:#f5d77f">DUPLIKÁT · VE SKLADU</span>
                      <button onclick="sellPackDuplicate(${idx})" class="gt-btn gt-btn-gold" style="height:34px;font-size:12px;width:100%">
                        Prodat ihned (+${sellVal.toLocaleString('cs-CZ')} Cr.)
                      </button>
                    </div>
                  `
              }
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px">
        ${unsoldDupes.length > 0 ? `
          <button onclick="sellAllPackDuplicates()" class="gt-btn gt-btn-crimson">
            Prodat všechny duplikáty (+${unsoldValue.toLocaleString('cs-CZ')} Cr.)
          </button>
        ` : ''}
        <button onclick="closeWalkoutTheater()" class="gt-btn gt-btn-primary" style="min-width:190px">
          ${unsoldDupes.length > 0 ? 'Uložit duplikáty & zavřít' : 'Dokončit & pokračovat'}
        </button>
      </div>
    </div>
  `;
}

function sellPackDuplicate(idx) {
  const res = activePackResults[idx];
  if (!res || res.isNew || res.sold) return;
  const id = res.driver.id;
  if ((state.duplicates[id] || 0) > 0) {
    state.duplicates[id]--;
    if (state.duplicates[id] <= 0) delete state.duplicates[id];
  }
  res.sold = true;
  const val = RARITY_META[res.driver.rarity].sellValue;
  state.credits += val;
  SoundFX.coin();
  saveState();
  showToast(`Duplikát ${res.driver.name} prodán za +${val.toLocaleString('cs-CZ')} Cr.`);
  renderPackSummaryScreen();
}

function sellAllPackDuplicates() {
  let total = 0;
  let count = 0;
  activePackResults.forEach(res => {
    if (!res.isNew && !res.sold) {
      const id = res.driver.id;
      if ((state.duplicates[id] || 0) > 0) {
        state.duplicates[id]--;
        if (state.duplicates[id] <= 0) delete state.duplicates[id];
      }
      res.sold = true;
      total += RARITY_META[res.driver.rarity].sellValue;
      count++;
    }
  });
  if (count > 0) {
    state.credits += total;
    SoundFX.coin();
    saveState();
    showToast(`Prodáno ${count}× duplikát za +${total.toLocaleString('cs-CZ')} Cr.`);
    renderPackSummaryScreen();
  }
}

function closeWalkoutTheater() {
  walkoutSessionId++;
  if (walkoutAnimFrame) {
    cancelAnimationFrame(walkoutAnimFrame);
    walkoutAnimFrame = null;
  }
  const overlay = document.getElementById('walkoutOverlay');
  if (overlay) overlay.classList.add('hidden');
  setGhostPortrait(null);
  if (typeof MusicPlayer !== 'undefined') MusicPlayer.duckVolume(false);
  if (typeof renderPackStore === 'function') renderPackStore();
  if (typeof updateHUD === 'function') updateHUD();
}
