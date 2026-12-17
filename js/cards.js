/* ==========================================================================
   F1 ULTIMATE TEAM — GT7 MASTERPIECE EDITION
   3. Unclipped 3D Collector Card Renderer, Technical F1 2026 Monopost SVG
      Showroom Renderer & Foil Pack Artwork
   ========================================================================== */

let wikiManifestCache = null;

async function ensureWikiManifest() {
  if (wikiManifestCache) return wikiManifestCache;
  try {
    const res = await fetch('./assets/drivers/manifest.json');
    if (res.ok) wikiManifestCache = await res.json();
  } catch (e) {
    wikiManifestCache = {};
  }
  return wikiManifestCache || {};
}

function getDriverLocalPhoto(driverId) {
  if (typeof DRIVER_PORTRAITS !== 'undefined' && DRIVER_PORTRAITS[driverId]) {
    return DRIVER_PORTRAITS[driverId];
  }
  return `./assets/drivers/${driverId}.jpg`;
}

async function handleDriverPhotoError(imgEl, driverId) {
  if (!imgEl || imgEl.dataset.fallbackTried === '1') {
    if (imgEl) imgEl.style.opacity = '0';
    return;
  }
  imgEl.dataset.fallbackTried = '1';
  const manifest = await ensureWikiManifest();
  if (manifest[driverId]) {
    imgEl.src = manifest[driverId];
  } else {
    imgEl.style.opacity = '0';
  }
}

function renderHelmetCrestSVG(colors, size = 56) {
  const [c1, c2] = colors || ['#c8102e', '#d4af37'];
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" style="opacity:0.42">
      <path d="M18,62 C16,32 34,14 58,15 C80,16 88,36 86,58 L88,74 C88,82 78,86 64,86 L34,86 C22,86 18,76 18,62 Z" fill="${c1}"/>
      <path d="M24,42 Q50,24 82,40 L84,50 Q52,35 20,52 Z" fill="${c2}"/>
      <path d="M44,44 L85,46 C87,54 85,62 82,66 L48,64 C42,62 40,50 44,44 Z" fill="#0b0f19" stroke="#e2e8f0" stroke-width="2"/>
    </svg>
  `;
}

/* Precision Inner Shield Filigree SVG matching clip-path polygon(11% 0%, 89% 0%, 100% 5.5%, 100% 91%, 50% 100%, 0% 91%, 0% 5.5%) */
function renderCardBezelSVG() {
  return `
    <svg class="fut-frame-svg" viewBox="0 0 224 352" preserveAspectRatio="none">
      <polygon points="25,2 199,2 222,20 222,319 112,350 2,319 2,20"
               fill="none" stroke="var(--card-frame-stroke)" stroke-width="2.4" />
      <polygon points="28,7 196,7 217,23 217,315 112,344 7,315 7,23"
               fill="none" stroke="var(--card-frame-stroke)" stroke-width="0.8" opacity="0.55" />
    </svg>
  `;
}

function renderDriverCardHTML(driver, opts = {}) {
  const {
    size = 'md',
    locked = false,
    onClick = '',
    showBadges = true
  } = opts;

  const sizeCls = size === 'sm' ? 'size-sm' : size === 'lg' ? 'size-lg' : '';
  const rarityCls = locked ? 'rarity-LOCKED' : `rarity-${driver.rarity}`;
  const glowCls = locked ? '' : `glow-${driver.rarity}`;
  const clickAttr = onClick ? `onclick="${onClick}"` : '';

  if (locked) {
    return `
      <div class="fut-card-wrap">
        <div class="fut-card ${sizeCls} ${rarityCls}">
          ${renderCardBezelSVG()}
          <div class="fut-top">
            <div class="fut-ovr-col">
              <span class="fut-ovr">${driver.ovr}</span>
              <span class="fut-code">???</span>
              <div class="fut-flag-box">${renderFlagSVG(driver.nat, 24, 16)}</div>
            </div>
            <div class="fut-meta-col">
              <span class="fut-rarity-tag" style="background:rgba(255,255,255,0.08);color:#94a3b8">${RARITY_META[driver.rarity].label}</span>
              <span class="fut-era-tag">${driver.era}</span>
            </div>
          </div>
          <div class="fut-portrait-zone" style="opacity:0.35">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <div class="fut-nameplate">
            <div class="fut-name">Neodemčeno</div>
            <div class="fut-team">${driver.team}</div>
          </div>
          <div class="fut-stats-grid" style="opacity:0.45">
            <div class="fut-stat-row"><span class="fut-stat-lbl">RYC</span><span class="fut-stat-val">--</span></div>
            <div class="fut-stat-row"><span class="fut-stat-lbl">DÉŠ</span><span class="fut-stat-val">--</span></div>
            <div class="fut-stat-row"><span class="fut-stat-lbl">ZAT</span><span class="fut-stat-val">--</span></div>
            <div class="fut-stat-row"><span class="fut-stat-lbl">OBR</span><span class="fut-stat-val">--</span></div>
            <div class="fut-stat-row"><span class="fut-stat-lbl">PŘE</span><span class="fut-stat-val">--</span></div>
            <div class="fut-stat-row"><span class="fut-stat-lbl">ZKU</span><span class="fut-stat-val">--</span></div>
          </div>
          <div class="fut-crest-foot">F1 ARCHIVE</div>
        </div>
      </div>
    `;
  }

  if (!locked && typeof getEffectiveDriver === 'function') {
    driver = getEffectiveDriver(driver.id) || driver;
  }

  const dupeCount = (state.duplicates && state.duplicates[driver.id]) || 0;
  const lineupIdx = state.lineup ? state.lineup.indexOf(driver.id) : -1;
  const crestFoot = driver.isEvo
    ? `EVO · ${driver.titles > 0 ? `${driver.titles}× MISTR` : `FIA #${driver.number || 1}`}`
    : driver.titles > 0
      ? `${driver.titles}× MISTR F1`
      : driver.wins > 0
        ? `${driver.wins}× GP VÍTĚZ`
        : `FIA #${driver.number || 1}`;

  return `
    <div class="fut-card-wrap">
      ${showBadges && dupeCount > 0 ? `<div class="fut-dupe-badge" title="Počet duplikátů k prodeji nebo výměně">+${dupeCount} DUPL.</div>` : ''}
      ${showBadges && lineupIdx !== -1 ? `<div class="fut-lineup-badge">#${lineupIdx + 1}</div>` : ''}
      ${driver.isEvo ? `<div class="fut-evo-badge" title="Evoluční karta (${driver.evoName})">EVO</div>` : ''}
      <div ${clickAttr}
           onmousemove="tiltCard(event, this)"
           onmouseleave="resetTilt(this)"
           class="fut-card ${sizeCls} ${rarityCls} ${glowCls} ${driver.isEvo ? 'is-evo' : ''}">
        ${renderCardBezelSVG()}
        <div class="fut-glare"></div>
        <div class="fut-shimmer"></div>

        <!-- Top Rating & Flag Header -->
        <div class="fut-top">
          <div class="fut-ovr-col">
            <span class="fut-ovr">${driver.ovr}</span>
            <span class="fut-code">${driver.code}</span>
            <div class="fut-flag-box">${renderFlagSVG(driver.nat, 24, 16)}</div>
          </div>
          <div class="fut-meta-col">
            <span class="fut-rarity-tag">${RARITY_META[driver.rarity].label}</span>
            <span class="fut-era-tag">${driver.era}</span>
            <span class="fut-team-stripe" style="background:${driver.teamColor}"></span>
          </div>
        </div>

        <!-- Real Driver Photograph + Subtle Helmet Emblem Behind -->
        <div class="fut-portrait-zone">
          ${renderHelmetCrestSVG(driver.helmet)}
          <img src="${getDriverLocalPhoto(driver.id)}"
               alt="${driver.name}"
               class="fut-portrait-img"
               onerror="handleDriverPhotoError(this, '${driver.id}')" />
        </div>

        <!-- Name & Constructor -->
        <div class="fut-nameplate">
          <div class="fut-name">${driver.name}</div>
          <div class="fut-team">${driver.team}</div>
        </div>

        <!-- 6 Czech Telemetry Stats (100% Unclipped inside vertical body) -->
        <div class="fut-stats-grid">
          <div class="fut-stat-row"><span class="fut-stat-lbl">RYC</span><span class="fut-stat-val">${driver.stats.ryc}</span></div>
          <div class="fut-stat-row"><span class="fut-stat-lbl">DÉŠ</span><span class="fut-stat-val">${driver.stats.des}</span></div>
          <div class="fut-stat-row"><span class="fut-stat-lbl">ZAT</span><span class="fut-stat-val">${driver.stats.zat}</span></div>
          <div class="fut-stat-row"><span class="fut-stat-lbl">OBR</span><span class="fut-stat-val">${driver.stats.obr}</span></div>
          <div class="fut-stat-row"><span class="fut-stat-lbl">PŘE</span><span class="fut-stat-val">${driver.stats.pre}</span></div>
          <div class="fut-stat-row"><span class="fut-stat-lbl">ZKU</span><span class="fut-stat-val">${driver.stats.zku}</span></div>
        </div>

        <!-- Shield Apex Collector Foot -->
        <div class="fut-crest-foot">${crestFoot}</div>
      </div>
    </div>
  `;
}

function tiltCard(e, el) {
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  const rx = (0.5 - y) * 16;
  const ry = (x - 0.5) * 16;
  el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.035)`;
  el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
}

function resetTilt(el) {
  el.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
}

/* ==================== DETAILED TECHNICAL F1 2026 MONOPOST SHOWROOM SVG ==================== */
function renderF1ShowroomCarSVG(liv, mode = 'side') {
  if (mode === 'top') {
    // Sleek compact top-down silhouette for World Map Bottom Dock
    return `
      <svg width="116" height="38" viewBox="0 0 280 90" style="filter:drop-shadow(0 6px 12px rgba(0,0,0,0.75))">
        <defs>
          <linearGradient id="topBody_${liv.id}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${liv.accent}"/>
            <stop offset="25%" stop-color="${liv.primary}"/>
            <stop offset="85%" stop-color="${liv.primary}"/>
            <stop offset="100%" stop-color="${liv.secondary}"/>
          </linearGradient>
        </defs>
        <!-- Carbon Floor -->
        <path d="M36,20 L172,22 L220,36 L220,54 L172,68 L36,70 Z" fill="#0f131c" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <!-- Rear Wing -->
        <rect x="12" y="15" width="20" height="60" rx="3" fill="${liv.accent}" stroke="${liv.secondary}" stroke-width="1.6"/>
        <!-- Rear Pirelli Tires -->
        <rect x="36" y="6" width="38" height="17" rx="4.5" fill="#11151e" stroke="#334155" stroke-width="1.5"/>
        <rect x="36" y="67" width="38" height="17" rx="4.5" fill="#11151e" stroke="#334155" stroke-width="1.5"/>
        <!-- Sculpted Sidepods & Nosecone -->
        <path d="M46,28 C82,21 138,21 168,31 L248,39 L248,51 L168,59 C138,69 82,69 46,62 Z" fill="url(#topBody_${liv.id})" stroke="${liv.secondary}" stroke-width="1.4"/>
        <!-- Center Racing Stripe -->
        <path d="M58,41 L246,43 L246,47 L58,49 Z" fill="${liv.secondary}" opacity="0.92"/>
        <!-- Cockpit + Carbon Halo -->
        <ellipse cx="128" cy="45" rx="22" ry="8.5" fill="#070a10" stroke="${liv.secondary}" stroke-width="1.8"/>
        <circle cx="123" cy="45" r="5.5" fill="${liv.wheel}"/>
        <path d="M114,38 L145,45 L114,52" fill="none" stroke="#1e293b" stroke-width="2.4"/>
        <!-- Front Pirelli Tires -->
        <rect x="190" y="9" width="34" height="15" rx="4" fill="#11151e" stroke="#334155" stroke-width="1.5"/>
        <rect x="190" y="66" width="34" height="15" rx="4" fill="#11151e" stroke="#334155" stroke-width="1.5"/>
        <!-- Multi-Element Front Wing -->
        <path d="M236,12 L262,17 L268,45 L262,73 L236,78 L244,45 Z" fill="${liv.primary}" stroke="${liv.secondary}" stroke-width="1.6"/>
      </svg>
    `;
  }

  // High-detail Studio Side-Profile F1 2026 Challenger for Tuning Hangar
  const sq = typeof calculateSquad === 'function' ? calculateSquad() : { d1: DRIVERS[0] };
  const carNum = sq.d1?.number || 1;
  return `
    <svg viewBox="0 0 680 210" style="width:100%;max-width:560px;height:auto;filter:drop-shadow(0 22px 28px rgba(0,0,0,0.88))">
      <defs>
        <linearGradient id="f1BodyGrad" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stop-color="${liv.primary}" />
          <stop offset="55%" stop-color="${liv.primary}" />
          <stop offset="100%" stop-color="#090c14" />
        </linearGradient>
        <linearGradient id="f1Spec" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(255,255,255,0.42)" />
          <stop offset="100%" stop-color="rgba(255,255,255,0)" />
        </linearGradient>
        <linearGradient id="carbonWeave" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e2433" />
          <stop offset="100%" stop-color="#090c12" />
        </linearGradient>
      </defs>

      <!-- Animated CFD Wind-Tunnel Streamlines -->
      <g class="cfd-streamlines" fill="none" stroke-linecap="round">
        <path class="cfd-line cfd-1" d="M20,124 C110,122 145,56 260,52 C380,48 455,88 662,126" stroke="rgba(56,189,248,0.42)" stroke-width="1.6" />
        <path class="cfd-line cfd-2" d="M12,138 C125,134 175,86 300,82 C425,78 510,115 668,140" stroke="rgba(255,255,255,0.28)" stroke-width="1.2" />
        <path class="cfd-line cfd-3" d="M32,168 C190,170 430,170 655,166" stroke="rgba(225,6,0,0.34)" stroke-width="1.3" />
      </g>

      <!-- Ground Contact Shadow -->
      <ellipse cx="342" cy="184" rx="285" ry="11" fill="rgba(0,0,0,0.78)" />

      <!-- Rear Wing Endplate & DRS Flap -->
      <path d="M52,58 L112,58 L104,132 L46,132 Z" fill="url(#carbonWeave)" stroke="${liv.secondary}" stroke-width="2"/>
      <path d="M56,66 L108,64 L106,76 L54,78 Z" fill="${liv.secondary}" />
      <path d="M54,84 L104,84 L102,95 L52,95 Z" fill="${liv.primary}" />

      <!-- Venturi Carbon Floor & Diffuser -->
      <path d="M78,154 L568,154 L588,162 L70,162 Z" fill="url(#carbonWeave)" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
      <path d="M165,154 L455,154 L445,161 L175,161 Z" fill="${liv.secondary}" opacity="0.85"/>

      <!-- Engine Cover Shark Fin & Airbox -->
      <path d="M104,128 L168,68 L286,66 L326,96 L326,134 L104,138 Z" fill="url(#f1BodyGrad)" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
      <!-- Dynamic Livery Slash on Engine Cover -->
      <path d="M142,126 L216,72 L262,72 L195,128 Z" fill="${liv.secondary}" opacity="0.92"/>
      <text x="228" y="112" font-family="Inter, Plus Jakarta Sans, sans-serif" font-weight="800" font-style="italic" font-size="26" fill="#ffffff" opacity="0.92">${carNum}</text>

      <!-- T-Cam -->
      <rect x="276" y="54" width="18" height="6" rx="2" fill="#111827" stroke="${liv.wheel}" stroke-width="1.5"/>
      <rect x="283" y="60" width="4" height="7" fill="#334155"/>

      <!-- Driver Helmet inside Cockpit -->
      <circle cx="322" cy="96" r="13" fill="${liv.secondary}" />
      <path d="M323,90 L335,92 L334,99 L322,98 Z" fill="#090d16" />

      <!-- Titanium Halo Protection -->
      <path d="M294,102 Q342,76 388,104" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
      <path d="M294,102 Q342,76 388,104" fill="none" stroke="${liv.primary}" stroke-width="3" stroke-linecap="round"/>
      <line x1="354" y1="88" x2="366" y2="106" stroke="#1e293b" stroke-width="5.5"/>

      <!-- Sculpted Downwash Sidepod & Sleek Nosecone -->
      <path d="M158,154 L166,112 C220,100 315,98 388,105 L562,134 L618,148 L614,155 Z" fill="url(#f1BodyGrad)" />
      <!-- Specular Studio Highlight across Sidepod & Nose -->
      <path d="M180,116 C245,104 330,104 392,110 L554,136 L550,143 C385,118 255,120 176,128 Z" fill="url(#f1Spec)" />
      <!-- Livery Belt Stripe -->
      <path d="M186,138 L528,142 L548,148 L182,146 Z" fill="${liv.secondary}" />

      <!-- Multi-Element Front Wing & Endplate -->
      <path d="M558,142 L642,146 L648,163 L552,163 Z" fill="url(#carbonWeave)" stroke="${liv.secondary}" stroke-width="1.8"/>
      <path d="M566,154 L644,156 L646,161 L564,161 Z" fill="${liv.primary}" />

      <!-- Rear Pirelli P-Zero 18-inch Wheel -->
      <g transform="translate(124, 144)">
        <circle r="39" fill="#10131a" stroke="#262d3d" stroke-width="3"/>
        <circle r="31" fill="none" stroke="${liv.wheel}" stroke-width="2.4" stroke-dasharray="34 14"/>
        <circle r="23" fill="#0b0e14" stroke="#475569" stroke-width="2"/>
        <circle r="17" fill="#171d29" />
        <circle r="5" fill="${liv.secondary}" />
      </g>

      <!-- Front Pirelli P-Zero 18-inch Wheel -->
      <g transform="translate(518, 144)">
        <circle r="38" fill="#10131a" stroke="#262d3d" stroke-width="3"/>
        <circle r="30" fill="none" stroke="${liv.wheel}" stroke-width="2.4" stroke-dasharray="34 14"/>
        <circle r="22" fill="#0b0e14" stroke="#475569" stroke-width="2"/>
        <circle r="16" fill="#171d29" />
        <circle r="5" fill="${liv.secondary}" />
      </g>
    </svg>
  `;
}

function tiltPack(e, el) {
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  const rx = (0.5 - y) * 18;
  const ry = (x - 0.5) * 20;
  el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale(1.03)`;
  el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
  el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
}

function resetTiltPack(el) {
  el.style.transform = '';
}

/* ==================== PHOTOREALISTIC 3D FOIL BOOSTER PACK ARTWORK ==================== */
function renderFoilPackGraphic(pack, large = false) {
  const artKey = pack.artKey || (pack.id === 'welcome' ? 'silver' : pack.id);
  let imgSrc = '';
  if (pack.isEventPack && typeof EVENT_PACK_ART !== 'undefined' && EVENT_PACK_ART[artKey]) {
    imgSrc = EVENT_PACK_ART[artKey];
  } else if (typeof PACK_ART !== 'undefined' && PACK_ART[artKey]) {
    imgSrc = PACK_ART[artKey];
  } else {
    imgSrc = pack.img || `./assets/images/pack-${artKey}.png`;
  }
  return `
    <div class="foil-pouch-stage ${large ? 'is-large' : ''}" style="--pack-accent:${pack.accent}; --pack-glow:${pack.glow}">
      <div class="foil-pouch-3d" onmousemove="tiltPack(event, this)" onmouseleave="resetTiltPack(this)">
        <img src="${imgSrc}" alt="${pack.name}" class="foil-pouch-img" draggable="false" />
        <div class="foil-pouch-glare"></div>
        <div class="foil-pouch-sheen"></div>
        ${large ? `
          <div class="foil-tear-line">
            <span class="foil-tear-notch-l"></span>
            <span class="foil-tear-dashes"></span>
            <span class="foil-tear-notch-r"></span>
          </div>
        ` : ''}
        <div class="foil-pouch-label">
          <div class="foil-pouch-series">FIA F1 × ULTIMATE</div>
          <div class="foil-pouch-title">${pack.name}</div>
          <div class="foil-pouch-count">${pack.count}× ${pack.count === 1 ? 'MISTROVSKÁ KARTA' : 'SBĚRATELSKÉ KARTY'}</div>
        </div>
      </div>
      <div class="foil-pouch-shadow"></div>
    </div>
  `;
}

/* ==================== CIRCUIT PHOTO, SMOOTH SPLINE & EMBLEM HELPERS ==================== */
function getTrackBgPhoto(gpId) {
  if (typeof TRACK_BG_ART !== 'undefined' && TRACK_BG_ART[gpId]) {
    return TRACK_BG_ART[gpId];
  }
  return `./assets/tracks/${gpId}.jpg`;
}

function getCatmullPt(pts, t) {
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

function getSmoothCircuitSvgPath(pts, w = 260, h = 150, pad = 16, samples = 180) {
  if (!pts || !pts.length) return '';
  const iw = w - pad * 2;
  const ih = h - pad * 2;
  let d = '';
  for (let i = 0; i <= samples; i++) {
    const [nx, ny] = getCatmullPt(pts, i / samples);
    const x = (pad + nx * iw).toFixed(1);
    const y = (pad + ny * ih).toFixed(1);
    d += (i === 0 ? `M${x},${y}` : ` L${x},${y}`);
  }
  return d + ' Z';
}

function renderCircuitLogoSVG(gp, size = 76) {
  const miniPath = getSmoothCircuitSvgPath(gp.pts, 100, 74, 18, 90);
  const accent = gp.color || '#e10600';
  const uid = `circLogo_${gp.id}_${Math.floor(Math.random() * 10000)}`;
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 120 120" style="display:block;flex-shrink:0;filter:drop-shadow(0 8px 18px rgba(0,0,0,0.45))">
      <defs>
        <linearGradient id="${uid}_rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="45%" stop-color="#94a3b8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <radialGradient id="${uid}_bg" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#090c14"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="url(#${uid}_bg)" stroke="url(#${uid}_rim)" stroke-width="3.5"/>
      <circle cx="60" cy="60" r="49" fill="none" stroke="${accent}" stroke-width="2.2" stroke-dasharray="14 4 4 4" opacity="0.9"/>
      <path d="M22,26 A45,45 0 0,1 98,26" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
      <text x="60" y="23" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="8.5" letter-spacing="2.2" fill="rgba(255,255,255,0.72)">EST. ${gp.estYear || 1950}</text>
      <g transform="translate(10, 21)">
        <path d="${miniPath}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="${miniPath}" fill="none" stroke="${accent}" stroke-width="2.6" stroke-linejoin="round"/>
      </g>
      <rect x="28" y="83" width="64" height="19" rx="9.5" fill="${accent}"/>
      <text x="60" y="96" text-anchor="middle" font-family="Oswald,Inter,sans-serif" font-weight="800" font-size="12.5" letter-spacing="1.6" fill="#ffffff">${gp.code || gp.id.slice(0,3).toUpperCase()}</text>
    </svg>
  `;
}

