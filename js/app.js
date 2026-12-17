/* ==========================================================================
   F1 ULTIMATE TEAM — GRAN TURISMO 7 EDITION
   6. Main Application Controller: World Map, Brand Central 3D Foil Showroom,
      Tuning Shop, Garage, Museum, GT Café, Duplicate Vault & Season Hub
   ========================================================================== */

let currentView = 'map';
let activeTuningTier = 1;
let pendingPlayerPick = null;
let lastDisplayedCredits = null;
let lastDisplayedPP = null;

/* Smooth 3D Mouse Parallax on Living GT7 World Map */
window.addEventListener('mousemove', (e) => {
  if (currentView !== 'map') return;
  const layer = document.getElementById('mapParallaxLayer');
  if (!layer) return;
  const nx = (e.clientX / window.innerWidth - 0.5) * -18;
  const ny = (e.clientY / window.innerHeight - 0.5) * -12;
  layer.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
});

/* GT7 Keyboard Navigation (ESC = Map/Close Modal, M = Music, 1–7 = Pavilions) */
window.addEventListener('keydown', (e) => {
  if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
  const walkoutOpen = !document.getElementById('walkoutOverlay')?.classList.contains('hidden');
  const modalOpen = !document.getElementById('modalBackdrop')?.classList.contains('hidden');

  if (e.key === 'Escape') {
    if (walkoutOpen) { skipWalkout(); return; }
    if (modalOpen) { closeModal(); return; }
    if (currentView !== 'map' && currentView !== 'race') navigate('map');
    return;
  }
  if (walkoutOpen || modalOpen || currentView === 'race') return;

  if (e.key.toLowerCase() === 'm') {
    MusicPlayer.togglePlay();
  } else {
    const shortcuts = { '1': 'packs', '2': 'museum', '3': 'garage', '4': 'standings', '5': 'cafe', '6': 'tuning', '7': 'season', '8': 'sbc', '9': 'evo' };
    if (shortcuts[e.key]) navigate(shortcuts[e.key]);
  }
});

function animateCounter(el, from, to, formatFn, dur = 480) {
  if (!el) return;
  if (from === null || from === to) {
    el.textContent = formatFn(to);
    return;
  }
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = formatFn(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = formatFn(to);
  }
  requestAnimationFrame(tick);
}

function navigate(view) {
  SoundFX.click();
  currentView = view;
  const views = ['map', 'season', 'race', 'standings', 'packs', 'tuning', 'garage', 'museum', 'cafe', 'sbc', 'evo'];
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.toggle('hidden', v !== view);
  });

  const backBtn = document.getElementById('btnBackToMap');
  if (backBtn) backBtn.classList.toggle('hidden', view === 'map' || view === 'race');

  const bottomFooter = document.getElementById('bottomHintsFooter');
  if (bottomFooter) bottomFooter.classList.toggle('hidden', view === 'race');

  if (view === 'cafe') MusicPlayer.setContextMood('cafe');
  else if (view !== 'race') MusicPlayer.setContextMood('menu');

  if (view === 'season') {
    previewSeasonRoundIdx = null;
    renderSeasonHub();
  }
  if (view === 'standings') renderStandings();
  if (view === 'packs') renderPackStore();
  if (view === 'tuning') renderTuningShop();
  if (view === 'garage') renderGarage();
  if (view === 'museum') renderMuseum();
  if (view === 'cafe' && typeof renderCafeLevelRewards === 'function') renderCafeLevelRewards();
  if (view === 'sbc' && typeof renderSbcHub === 'function') renderSbcHub();
  if (view === 'evo' && typeof renderEvoLab === 'function') renderEvoLab();

  updateHUD();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getSortedWCC() {
  const liv = getLivery();
  const teams = [
    { id: 'player', name: state.teamName, color: liv.primary, pts: state.seasonData.wcc.player || 0, isPlayer: true },
    ...RIVAL_TEAMS.map(t => ({ id: t.id, name: t.name, color: t.color, pts: state.seasonData.wcc[t.id] || 0, isPlayer: false }))
  ];
  return teams.sort((a, b) => b.pts - a.pts);
}

function updateHUD() {
  const sq = calculateSquad();
  const pp = calculatePP();
  const { lv, pct } = getCollectorLevel();
  const liv = getLivery();
  const dupStats = getDuplicateStats();
  const roundIdx = Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round);
  const nextGp = SEASON_CALENDAR[roundIdx];

  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  setTxt('hudTeamName', state.teamName);
  const dot = document.getElementById('hudTeamColorDot');
  if (dot) dot.style.background = liv.primary;

  setTxt('hudLevel', lv);
  const xpBar = document.getElementById('hudXpBar');
  if (xpBar) xpBar.style.width = `${pct}%`;

  setTxt('hudSeason', state.season);
  setTxt('hudRoundText', `Kolo ${Math.min(10, state.seasonData.round + 1)}/10`);

  animateCounter(document.getElementById('hudPP'), lastDisplayedPP, pp, v => v.toFixed(2));
  lastDisplayedPP = pp;

  animateCounter(document.getElementById('hudCredits'), lastDisplayedCredits, state.credits, v => Math.round(v).toLocaleString('cs-CZ'));
  lastDisplayedCredits = state.credits;

  const godBtn = document.getElementById('btnGodMode');
  if (godBtn) {
    godBtn.textContent = state.godMode ? 'GOD ON' : 'GOD';
    godBtn.style.background = state.godMode ? '#ffdb00' : 'transparent';
    godBtn.style.color = state.godMode ? '#111318' : '#ffdb00';
  }

  const dupeHudBtn = document.getElementById('hudDupeBtn');
  if (dupeHudBtn) {
    dupeHudBtn.classList.toggle('hidden', dupStats.totalCount === 0);
    setTxt('hudDupeCount', dupStats.totalCount);
  }

  // World Map Pavilion Live Labels
  setTxt('pinSeasonSub', `Kolo ${Math.min(10, state.seasonData.round + 1)}/10 · ${nextGp.name.replace('GP ', '')}`);

  // Color-tinted Brand Central Map Pin with Active Live Event & Tiny Timer
  const packPin = document.getElementById('pinPacks');
  const packSub = document.getElementById('pinPackSub');
  if (packPin && packSub && typeof getLiveEventState === 'function') {
    const { event, remainingSec, isForced } = getLiveEventState();
    const disc = packPin.querySelector('.gt-pin-disc');
    const plate = packPin.querySelector('.gt-pin-plate');
    if (disc) {
      disc.style.background = event.pinBg || event.accent;
      disc.style.color = '#ffffff';
      disc.style.boxShadow = `0 10px 26px rgba(0,0,0,0.42), 0 0 0 3px ${event.accent}`;
    }
    if (plate) {
      plate.style.borderTop = `3px solid ${event.accent}`;
    }
    packSub.innerHTML = `<span style="color:${event.accent};font-weight:700">${event.name}</span> · <span data-event-timer class="num">${isForced ? 'GOD' : formatCountdown(remainingSec)}</span>`;
    packSub.className = 'gt-pin-meta';
  }

  setTxt('pinGarageSub', dupStats.totalCount > 0 ? `OVR ${sq.teamOvr} · ${dupStats.totalCount}× dupl.` : `OVR ${sq.teamOvr} · Chemie ${sq.chem}`);
  setTxt('pinTuningSub', `PP ${pp.toFixed(2)}`);
  setTxt('pinMuseumSub', `${state.owned.length} / ${DRIVERS.length} jezdců`);

  const claimableCafe = typeof CAFE_LEVEL_REWARDS !== 'undefined' && CAFE_LEVEL_REWARDS.some(r => lv >= r.level && !state.passClaimed.includes(r.level));
  const cafeSub = document.getElementById('pinCafeSub');
  if (cafeSub) {
    cafeSub.textContent = claimableCafe ? 'Dárek připraven!' : `Úroveň ${lv} · ${state.passClaimed.length}/${CAFE_LEVEL_REWARDS.length}`;
    cafeSub.className = claimableCafe ? 'gt-pin-meta alert' : 'gt-pin-meta';
  }

  const wccSorted = getSortedWCC();
  const myRank = wccSorted.findIndex(x => x.id === 'player') + 1;
  const myPts = state.seasonData.wcc.player || 0;
  setTxt('pinStandingsSub', `WCC #${myRank} · ${myPts} b.`);

  // Live SBC & EVO Map Pin Labels
  const sbcSub = document.getElementById('pinSbcSub');
  if (sbcSub) {
    sbcSub.textContent = dupStats.totalCount >= 3 ? `${dupStats.totalCount}× dupl. připraveno` : `${SBC_CHALLENGES.length} výzev · Picky`;
    sbcSub.className = dupStats.totalCount >= 3 ? 'gt-pin-meta alert' : 'gt-pin-meta';
  }
  const evoSub = document.getElementById('pinEvoSub');
  if (evoSub) {
    if (state.activeEvo) {
      const ready = state.activeEvo.progress >= state.activeEvo.required;
      evoSub.textContent = ready ? 'EVO připraveno!' : `Probíhá (${state.activeEvo.progress}/${state.activeEvo.required})`;
      evoSub.className = ready ? 'gt-pin-meta alert' : 'gt-pin-meta';
    } else {
      evoSub.textContent = 'Volný EVO slot';
      evoSub.className = 'gt-pin-meta';
    }
  }

  // Bottom World Map Dock
  setTxt('dockPP', pp.toFixed(2));
  const dockCar = document.getElementById('dockCarSvg');
  if (dockCar) dockCar.innerHTML = renderF1ShowroomCarSVG(liv, 'top');

  const dockDrivers = document.getElementById('dockDrivers');
  if (dockDrivers) {
    dockDrivers.innerHTML = [sq.d1, sq.d2].map((d, idx) => `
      <button onclick="navigate('garage')" style="display:flex;align-items:center;gap:9px;padding:4px 10px 4px 5px;border-radius:5px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);color:#fff;transition:background 0.16s" title="Otevřít Garáž (#${idx + 1} ${d.name})">
        <div style="width:32px;height:32px;border-radius:50%;overflow:hidden;background:#1a1e28;border:1px solid rgba(255,255,255,0.2)">
          <img src="${getDriverLocalPhoto(d.id)}" alt="${d.name}" style="width:100%;height:100%;object-fit:cover;object-position:center 15%" onerror="handleDriverPhotoError(this,'${d.id}')"/>
        </div>
        <div style="text-align:left;line-height:1.2">
          <div style="display:flex;align-items:center;gap:5px">
            ${renderFlagSVG(d.nat, 14, 9)}
            <span style="font-weight:700;font-size:12.5px">${d.code}</span>
          </div>
          <div class="num" style="font-size:10.5px;color:rgba(255,255,255,0.65)">OVR ${d.ovr}</div>
        </div>
      </button>
    `).join('') + `
      <div class="hide-mobile num" style="padding:0 10px;height:38px;display:flex;align-items:center;border-left:1px solid rgba(255,255,255,0.12);font-size:12px;color:rgba(255,255,255,0.78)">
        Chemie <b style="color:#fff;margin-left:5px">${sq.chem}</b>
      </div>
    `;
  }
}

let activeShopTab = 'catalog';

function switchShopTab(tab) {
  activeShopTab = tab === 'event' ? 'event' : 'catalog';
  SoundFX.click();
  renderPackStore();
}

function renderLiveEventStage() {
  const stage = document.getElementById('liveEventStage');
  if (!stage || typeof getLiveEventState !== 'function') return;
  const { windowIdx, event, remainingSec, isForced } = getLiveEventState();
  const pack = event.pack;
  const bought = getPromoBoughtCount(windowIdx, pack.id);
  const left = Math.max(0, pack.limit - bought);
  const canBuy = state.godMode || (left > 0 && state.credits >= pack.price);

  const glowMap = {
    icons_festival:   'rgba(212, 175, 55, 0.48)',
    fiesta_espanola:  'rgba(220, 38, 38, 0.48)',
    british_heritage: 'rgba(21, 128, 61, 0.48)',
    tifosi_rosso:     'rgba(225, 6, 0, 0.52)',
    rain_masters:     'rgba(2, 132, 199, 0.48)',
    nextgen_academy:  'rgba(0, 88, 163, 0.50)'
  };
  const tintMap = {
    icons_festival:   '#f5d77f',
    fiesta_espanola:  '#fbbf24',
    british_heritage: '#86efac',
    tifosi_rosso:     '#ff7b75',
    rain_masters:     '#7dd3fc',
    nextgen_academy:  '#93c5fd'
  };
  const viewPacks = document.getElementById('view-packs');
  if (viewPacks) {
    viewPacks.dataset.eventId = event.id;
    viewPacks.style.setProperty('--evt-accent', event.accent);
    viewPacks.style.setProperty('--evt-glow', glowMap[event.id] || 'rgba(212,175,55,0.45)');
    viewPacks.style.setProperty('--evt-title-tint', tintMap[event.id] || '#f5d77f');
  }

  const poolDrivers = DRIVERS.filter(event.poolFilter).sort((a, b) => b.ovr - a.ovr);
  const topPreview = poolDrivers.slice(0, 10);
  const ratesHtml = Object.entries(pack.rates)
    .filter(([, v]) => v > 0)
    .map(([k, v]) => `<div class="gt-odds-row"><span>${RARITY_META[k].czLabel}</span><b>${v} %</b></div>`)
    .join('');

  stage.innerHTML = `
    <div class="evt-stage-open">
      <div>
        <div class="evt-badge-row">
          <span class="evt-live-chip">${event.code} · LIVE EVENT</span>
          <span class="evt-timer-chip num">${isForced ? 'GOD MODE' : `Zbývá ${formatCountdown(remainingSec)}`}</span>
          <span class="evt-bonus-chip">Bonus v závodech: ${event.bonusText}</span>
        </div>

        <h2 class="evt-hero-title" style="font-family:${event.titleFont}">${event.name}</h2>
        <div class="evt-subtitle">${event.subtitle}</div>
        <p class="evt-desc">${event.poolDesc}</p>

        <div style="margin-top:22px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.68)">
          Pool jezdců v tomto eventu (${poolDrivers.length} pilotů)
        </div>
        <div class="evt-pool-strip">
          ${topPreview.map(d => `
            <div class="evt-pool-chip">
              <img src="${getDriverLocalPhoto(d.id)}" alt="${d.name}" onerror="this.style.display='none'" />
              ${renderFlagSVG(d.nat, 14, 9)}
              <span>${d.name}</span>
              <b class="num" style="color:${tintMap[event.id] || '#f5d77f'}">${d.ovr}</b>
            </div>
          `).join('')}
          ${poolDrivers.length > 10 ? `<button type="button" onclick="openEventPoolModal('${event.id}')" class="evt-pool-chip" style="padding:5px 13px;cursor:pointer;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.12);color:#fff;font-weight:600">+${poolDrivers.length - 10} dalších · Zobrazit všechny</button>` : ''}
        </div>
      </div>

      <div>
        <div class="evt-pack-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <span class="ikea-art-code">${pack.artCode}</span>
            <span class="ikea-price-tag">${state.godMode ? 'Neomezeně' : `Zbývá ${left}/${pack.limit}`}</span>
          </div>

          <div class="evt-pack-pedestal" onclick="${canBuy ? 'buyEventPack()' : ''}" style="cursor:${canBuy ? 'pointer' : 'default'}">
            ${renderFoilPackGraphic({ ...pack, artKey: event.artKey, isEventPack: true, accent: event.accent }, false)}
          </div>

          <h3 style="font-size:19px;font-weight:700;margin:0;color:#ffffff">${pack.name}</h3>
          <p style="font-size:12.5px;color:rgba(226,232,240,0.82);margin:5px 0 0;line-height:1.45">${pack.desc}</p>

          <div class="gt-pack-odds">${ratesHtml}</div>

          <button onclick="buyEventPack()" ${!canBuy ? 'disabled' : ''} class="gt-btn evt-buy-btn num">
            ${!state.godMode && left === 0 ? 'Vyprodáno v tomto okně' : `${pack.price.toLocaleString('cs-CZ')} Cr.`}
          </button>
        </div>
      </div>
    </div>
  `;
}

function openEventPoolModal(eventId) {
  const ev = LIVE_EVENTS.find(e => e.id === eventId);
  if (!ev) return;
  const poolDrivers = DRIVERS.filter(ev.poolFilter).sort((a, b) => b.ovr - a.ovr);
  SoundFX.click();
  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="gt-eyebrow">${ev.code} · POOL EVENTU (${poolDrivers.length} JEZDCŮ)</div>
        <h3 style="font-size:21px;font-weight:700;margin:2px 0 0;color:var(--ink-primary)">${ev.name}</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>
    <p style="font-size:12.5px;color:var(--ink-secondary);margin:0 0 14px;line-height:1.45">${ev.poolDesc}</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;max-height:420px;overflow-y:auto;padding-right:4px">
      ${poolDrivers.map(d => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:4px;background:var(--surface-subtle);border:1px solid var(--line-light)">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">
            <img src="${getDriverLocalPhoto(d.id)}" alt="${d.name}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;object-position:top center;flex-shrink:0;background:#0f172a" onerror="this.style.display='none'" />
            <div style="min-width:0">
              <div style="font-size:12.5px;font-weight:600;color:var(--ink-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${d.name}</div>
              <div style="display:flex;align-items:center;gap:5px;font-size:10.5px;color:var(--ink-muted)">
                ${renderFlagSVG(d.nat, 14, 9)}
                <span>${d.team}</span>
                <span>· ${RARITY_META[d.rarity].label}</span>
              </div>
            </div>
          </div>
          <span class="num" style="font-size:15px;font-weight:800;color:${RARITY_META[d.rarity].color};flex-shrink:0">${d.ovr}</span>
        </div>
      `).join('')}
    </div>
  `);
}

function renderPackStore() {
  const today = new Date().toISOString().slice(0, 10);
  const dailyBtn = document.getElementById('btnDailyBonus');
  const claimedToday = state.dailyClaimedDate === today;
  if (dailyBtn) {
    dailyBtn.disabled = claimedToday;
    dailyBtn.textContent = claimedToday ? 'Denní bonus vyzvednut' : 'Denní bonus (+2 500 Cr.)';
  }

  const freeBtn = document.getElementById('btnFreePack');
  if (freeBtn) {
    freeBtn.classList.toggle('hidden', state.freePacks <= 0);
    const cnt = document.getElementById('freePackCount');
    if (cnt) cnt.textContent = state.freePacks;
  }

  // Tab states & full-screen dynamic background
  const isEvt = activeShopTab === 'event';
  const viewPacks = document.getElementById('view-packs');
  if (viewPacks) {
    viewPacks.classList.toggle('is-event-mode', isEvt);
    if (!isEvt) {
      delete viewPacks.dataset.eventId;
    }
  }
  document.getElementById('packsTabCatalog')?.classList.toggle('hidden', isEvt);
  document.getElementById('packsTabEvent')?.classList.toggle('hidden', !isEvt);
  document.getElementById('tabShopCatalog')?.classList.toggle('active', !isEvt);
  document.getElementById('tabShopEvent')?.classList.toggle('active', isEvt);

  const bgImg = document.getElementById('packsBgImg');
  if (bgImg && typeof getLiveEventState === 'function') {
    const { event } = getLiveEventState();
    bgImg.src = (isEvt && typeof EVENT_BG_ART !== 'undefined' && EVENT_BG_ART[event.artKey])
      ? EVENT_BG_ART[event.artKey]
      : './assets/images/brand-central.jpg';
  }

  if (isEvt) {
    renderLiveEventStage();
    return;
  }

  const grid = document.getElementById('packsGrid');
  if (!grid) return;
  grid.innerHTML = PACKS.map((p, idx) => {
    const canAfford = state.godMode || state.credits >= p.price;
    const ratesHtml = Object.entries(p.rates)
      .filter(([, v]) => v > 0)
      .map(([k, v]) => `
        <div class="gt-odds-row">
          <span>${RARITY_META[k].czLabel}</span>
          <b>${v} %</b>
        </div>
      `).join('');

    return `
      <div class="gt-pack-card stagger-in" style="--i:${idx}">
        <div style="display:flex;flex-direction:column;flex:1">
          <div class="gt-pack-top-meta">
            <span class="ikea-art-code">ART. 2026.0${idx + 1}</span>
            <span class="num" style="font-size:11px;font-weight:600;color:var(--ink-secondary)">${p.count}× karta</span>
          </div>

          <div class="gt-pack-pedestal" onclick="${canAfford ? `openPack('${p.id}')` : ''}" style="cursor:${canAfford ? 'pointer' : 'default'}">
            ${renderFoilPackGraphic(p, false)}
          </div>

          <h3 class="gt-pack-title">${p.name}</h3>
          <p class="gt-pack-desc">${p.desc}</p>

          <div class="gt-pack-odds">${ratesHtml}</div>
        </div>

        <button onclick="openPack('${p.id}')" ${!canAfford ? 'disabled' : ''}
                class="gt-btn ${canAfford ? 'gt-btn-primary' : 'gt-btn-light-outline'} num"
                style="width:100%">
          ${p.price.toLocaleString('cs-CZ')} Cr.
        </button>
      </div>
    `;
  }).join('');
}

function claimDailyBonus() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.dailyClaimedDate === today) return;
  state.dailyClaimedDate = today;
  state.credits += 2500;
  SoundFX.coin();
  saveState();
  renderPackStore();
  showToast('Denní kreditní bonus připsán: +2 500 Cr.');
}

/* ==================== GT7 TUNING SHOP & WIND TUNNEL ==================== */
function renderTuningShop() {
  const pp = calculatePP();
  const pitTime = (3.4 - state.tuning.pitcrew * 0.375).toFixed(2);
  const hp = 920 + state.tuning.power * 34;
  document.getElementById('tuningPP').textContent = pp.toFixed(2);
  document.getElementById('tuningPitTime').textContent = `${pitTime} s`;
  document.getElementById('tuningPowerHp').textContent = `${hp} HP`;

  const liv = getLivery();
  document.getElementById('liveryNameLabel').textContent = liv.name;
  document.getElementById('tuningCarPreview').innerHTML = renderF1ShowroomCarSVG(liv, 'side');

  document.getElementById('liveryPresets').innerHTML = LIVERIES.map(l => `
    <button onclick="selectLivery('${l.id}')" title="${l.name}"
            style="height:30px;border-radius:4px;border:${l.id === state.livery ? '2px solid #14171f' : '1px solid rgba(15,23,42,0.16)'};background:linear-gradient(135deg, ${l.primary} 55%, ${l.secondary} 100%);transform:${l.id === state.livery ? 'scale(1.06)' : 'scale(1)'};transition:all 0.16s">
    </button>
  `).join('');

  document.getElementById('sliderAero').value = state.setup.aero;
  document.getElementById('sliderSusp').value = state.setup.susp;
  document.getElementById('sliderErs').value = state.setup.ers;
  document.getElementById('valAero').textContent = `${state.setup.aero} / 10`;
  document.getElementById('valSusp').textContent = `${state.setup.susp} / 10`;
  document.getElementById('valErs').textContent = `${state.setup.ers} / 10`;

  const nextGp = SEASON_CALENDAR[Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round)];
  const match = getSetupMatch(nextGp);
  document.getElementById('setupNextTrackHint').innerHTML = `Příští podnik: <b>${nextGp.name}</b> · Ideální přítlak <b>${nextGp.idealAero}/10</b>, podvozek <b>${nextGp.idealSusp}/10</b>`;
  const badge = document.getElementById('setupMatchBadge');
  badge.textContent = `Shoda ${match} %`;
  badge.style.color = match >= 85 ? '#059669' : match >= 65 ? '#b45309' : '#dc2626';

  document.getElementById('tuningTierTabs').innerHTML = TUNING_TIERS.map(t => `
    <button onclick="activeTuningTier=${t.level}; SoundFX.click(); renderTuningShop();"
            class="gt-tier-tab ${activeTuningTier === t.level ? 'active' : ''}">
      ${t.name}
    </button>
  `).join('');

  const tierObj = TUNING_TIERS.find(t => t.level === activeTuningTier);
  document.getElementById('tuningPartsList').innerHTML = TUNING_CATEGORIES.map((cat, idx) => {
    const curLv = state.tuning[cat.id] || 0;
    const owned = curLv >= tierObj.level;
    const locked = curLv < tierObj.level - 1;
    const cost = Math.round(cat.baseCost * tierObj.costMult);
    const canBuy = !owned && !locked && state.credits >= cost;

    return `
      <div class="gt-subpanel stagger-in" style="--i:${idx};padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
        <div style="flex:1;min-width:220px">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span style="font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:3px;background:var(--surface-subtle);color:var(--ink-secondary)">${cat.code}</span>
            <span style="font-size:14.5px;font-weight:600;color:var(--ink-primary)">${cat.name}</span>
            <span class="num" style="font-size:11.5px;color:var(--ink-muted)">Úroveň ${curLv}/4</span>
          </div>
          <p style="font-size:12.5px;color:var(--ink-secondary);margin:4px 0 0">${cat.desc}</p>
        </div>
        <div>
          ${owned
            ? `<span style="display:inline-block;padding:7px 13px;border-radius:4px;background:rgba(5,150,105,0.1);color:#059669;font-size:12px;font-weight:700">Nainstalováno</span>`
            : locked
              ? `<span style="display:inline-block;padding:7px 13px;border-radius:4px;background:var(--surface-subtle);color:var(--ink-muted);font-size:12px">Vyžaduje Lv.${tierObj.level - 1}</span>`
              : `<button onclick="buyTuningPart('${cat.id}', ${tierObj.level}, ${cost})" ${!canBuy ? 'disabled' : ''}
                         class="gt-btn ${canBuy ? 'gt-btn-primary' : 'gt-btn-light-outline'} num" style="height:36px;font-size:12.5px">
                   ${cost.toLocaleString('cs-CZ')} Cr.
                 </button>`
          }
        </div>
      </div>
    `;
  }).join('');
}

function selectLivery(id) {
  state.livery = id;
  SoundFX.click();
  saveState();
  renderTuningShop();
}

function updateSetupSlider(key, val) {
  state.setup[key] = parseInt(val, 10);
  saveState();
  renderTuningShop();
}

function buyTuningPart(catId, level, cost) {
  if (state.credits < cost) return;
  state.credits -= cost;
  state.tuning[catId] = level;
  addXP(60);
  SoundFX.coin();
  saveState();
  renderTuningShop();
  showToast(`Díl nainstalován — výkon monopostu vzrostl na PP ${calculatePP().toFixed(2)}`);
}

/* ==================== GARAGE, DUPLICATE VAULT & SCUDERIA EXCHANGE ==================== */
function renderGarage() {
  const sq = calculateSquad();
  const dup = getDuplicateStats();

  document.getElementById('garageSlot0').innerHTML = renderDriverCardHTML(sq.d1, { onClick: `openCardDetail('${sq.d1.id}')` });
  document.getElementById('garageSlot1').innerHTML = renderDriverCardHTML(sq.d2, { onClick: `openCardDetail('${sq.d2.id}')` });
  document.getElementById('garageChemVal').textContent = sq.chem;
  document.getElementById('garageTeamOvr').textContent = sq.teamOvr;
  document.getElementById('garageChemBoost').textContent = `+${sq.ovrBonus} OVR bonus na trati`;

  // Animate circular SVG Chemistry gauge
  const ring = document.getElementById('garageChemRing');
  if (ring) {
    const circ = 326.7;
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = (circ - (circ * sq.chem) / 100).toFixed(1);
    });
  }

  document.getElementById('garageChemLinks').innerHTML = sq.links.length
    ? sq.links.map(l => `<span style="padding:3px 9px;border-radius:4px;background:rgba(29,99,220,0.1);color:var(--gt-blue);font-size:11px;font-weight:600">${l}</span>`).join('')
    : `<span style="font-size:12px;color:var(--ink-muted)">Žádná aktivní synergie</span>`;

  const banner = document.getElementById('garageDupeBanner');
  if (banner) {
    banner.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div>
          <div style="font-size:15.5px;font-weight:700;color:var(--ink-primary)">Klubový sklad &amp; Správa duplikátů</div>
          <div style="font-size:13px;color:var(--ink-secondary);margin-top:2px">
            Vlastníš <b>${state.owned.length}</b> unikátních jezdců a <b style="color:#b45309">${dup.totalCount}× duplikát</b> v hodnotě <b class="num">${dup.totalValue.toLocaleString('cs-CZ')} Cr.</b>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <button onclick="openDuplicatesVaultModal()" class="gt-btn ${dup.totalCount > 0 ? 'gt-btn-primary' : 'gt-btn-light-outline'}">
            Sklad duplikátů (${dup.totalCount}) ${dup.totalCount >= 3 ? '· Výměna dostupná' : ''}
          </button>
          <button onclick="navigate('museum')" class="gt-btn gt-btn-light-outline">
            Muzeum jezdců →
          </button>
        </div>
      </div>
    `;
  }
}

function openDriverPicker(slot) {
  SoundFX.click();
  const other = state.lineup[slot === 0 ? 1 : 0];
  const list = state.owned
    .map(id => DRIVER_MAP[id])
    .filter(d => d && d.id !== other)
    .sort((a, b) => b.ovr - a.ovr);

  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="gt-eyebrow">Garáž · Výběr pilota</div>
        <h3 style="font-size:22px;font-weight:500;margin:2px 0 0;color:var(--ink-primary)">Zvol jezdce pro Monopost #${slot + 1}</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:18px">
      ${list.map(d => renderDriverCardHTML(d, { size: 'sm', onClick: `assignDriver(${slot}, '${d.id}')` })).join('')}
    </div>
  `);
}

function assignDriver(slot, id) {
  if (!state.owned.includes(id)) return;
  const otherSlot = slot === 0 ? 1 : 0;
  if (state.lineup[otherSlot] === id) state.lineup[otherSlot] = state.lineup[slot];
  state.lineup[slot] = id;
  SoundFX.chime();
  saveState();
  closeModal();
  if (currentView === 'garage') renderGarage();
  if (currentView === 'museum') renderMuseum();
}

/* ==================== MUSEUM & CLUB COLLECTION ==================== */
function renderMuseum() {
  const q = (document.getElementById('museumSearch')?.value || '').toLowerCase();
  const own = document.getElementById('filterOwn')?.value || 'all';
  const rar = document.getElementById('filterRarity')?.value || 'all';

  const pct = Math.round((state.owned.length / DRIVERS.length) * 100);
  document.getElementById('museumProgressText').textContent = `${state.owned.length} / ${DRIVERS.length} (${pct} %)`;
  document.getElementById('museumProgressBar').style.width = `${pct}%`;

  const dup = getDuplicateStats();
  const dupBtn = document.getElementById('museumDupeBtn');
  if (dupBtn) {
    dupBtn.textContent = `Sklad duplikátů (${dup.totalCount}) · ${dup.totalValue.toLocaleString('cs-CZ')} Cr.`;
    dupBtn.className = `gt-btn ${dup.totalCount > 0 ? 'gt-btn-primary' : 'gt-btn-light-outline'}`;
  }

  const list = DRIVERS.filter(d => {
    const isOwned = state.owned.includes(d.id);
    const hasDupe = (state.duplicates[d.id] || 0) > 0;
    if (own === 'owned' && !isOwned) return false;
    if (own === 'dupes' && !hasDupe) return false;
    if (own === 'missing' && isOwned) return false;
    if (rar !== 'all' && d.rarity !== rar) return false;
    if (q && !d.name.toLowerCase().includes(q) && !d.team.toLowerCase().includes(q) && !d.nat.toLowerCase().includes(q)) return false;
    return true;
  }).sort((a, b) => b.ovr - a.ovr);

  const grid = document.getElementById('museumGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="gt-panel" style="width:100%;padding:36px;text-align:center;color:var(--ink-secondary)">Žádný jezdec neodpovídá zvolenému filtru.</div>`;
    return;
  }

  grid.innerHTML = list.map((d, idx) => {
    const isOwned = state.owned.includes(d.id);
    return `<div class="stagger-in" style="--i:${Math.min(idx, 12)}">${renderDriverCardHTML(d, {
      size: 'sm',
      locked: !isOwned,
      onClick: isOwned ? `openCardDetail('${d.id}')` : ''
    })}</div>`;
  }).join('');
}

function openCardDetail(id) {
  const d = DRIVER_MAP[id];
  if (!d) return;
  SoundFX.click();

  const isOwned = state.owned.includes(id);
  const inLineup = state.lineup.includes(id);
  const dupeCount = state.duplicates[id] || 0;
  const sellVal = RARITY_META[d.rarity].sellValue;
  const canQuickSellClubCard = isOwned && !inLineup && state.owned.length > 2;

  openModal(`
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:28px">
      <div>${renderDriverCardHTML(d, { size: 'lg' })}</div>
      <div style="flex:1;min-width:270px;text-align:left">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span class="gt-eyebrow">${RARITY_META[d.rarity].czLabel} · Éra ${d.era}</span>
          <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:30px;padding:0 10px">✕</button>
        </div>
        <h3 style="font-size:28px;font-weight:600;margin:4px 0 4px;color:var(--ink-primary);letter-spacing:-0.02em">${d.name}</h3>
        <div style="display:flex;align-items:center;gap:9px;margin-bottom:14px">
          ${renderFlagSVG(d.nat, 22, 15)}
          <span style="font-weight:600;color:var(--ink-secondary)">${d.team} · #${d.number || 1}</span>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:14px">
          <div class="gt-subpanel" style="padding:10px 12px;background:var(--surface-subtle)">
            <div class="gt-kv-label">Tituly WDC</div>
            <div class="num" style="font-size:19px;font-weight:700;color:var(--ink-primary)">${d.titles}×</div>
          </div>
          <div class="gt-subpanel" style="padding:10px 12px;background:var(--surface-subtle)">
            <div class="gt-kv-label">Vítězství GP</div>
            <div class="num" style="font-size:19px;font-weight:700;color:var(--ink-primary)">${d.wins}</div>
          </div>
          <div class="gt-subpanel" style="padding:10px 12px;background:var(--surface-subtle)">
            <div class="gt-kv-label">Duplikáty</div>
            <div class="num" style="font-size:19px;font-weight:700;color:${dupeCount > 0 ? '#b45309' : 'var(--ink-muted)'}">${dupeCount}×</div>
          </div>
        </div>

        <p style="padding:12px 14px;border-radius:5px;background:var(--surface-subtle);font-size:13px;color:var(--ink-secondary);line-height:1.55;margin:0 0 16px">
          ${d.bio}
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:9px;margin-bottom:12px">
          ${!inLineup ? `
            <button onclick="assignDriver(0,'${d.id}')" class="gt-btn gt-btn-primary" style="height:36px;font-size:12.5px">Nasadit jako Jezdec #1</button>
            <button onclick="assignDriver(1,'${d.id}')" class="gt-btn gt-btn-light-outline" style="height:36px;font-size:12.5px">Nasadit jako Jezdec #2</button>
          ` : `
            <span style="padding:7px 12px;border-radius:4px;background:rgba(29,99,220,0.1);color:var(--gt-blue);font-size:12px;font-weight:600">
              Aktivní v sestavě (Monopost #${state.lineup.indexOf(id) + 1})
            </span>
          `}
        </div>

        <div style="padding-top:12px;border-top:1px solid var(--line-light);display:flex;flex-wrap:wrap;gap:9px;align-items:center">
          ${dupeCount > 0 ? `
            <button onclick="sellDuplicateFromClub('${d.id}', false, true)" class="gt-btn gt-btn-gold" style="height:36px;font-size:12.5px">
              Prodat 1× duplikát (+${sellVal.toLocaleString('cs-CZ')} Cr.)
            </button>
          ` : ''}

          ${canQuickSellClubCard ? `
            <button onclick="quickSellOwnedDriver('${d.id}')" class="gt-btn gt-btn-light-outline" style="height:36px;font-size:12px;border-color:rgba(225,6,0,0.35);color:#dc2626">
              Prodat kartu z klubu (+${sellVal.toLocaleString('cs-CZ')} Cr.)
            </button>
          ` : inLineup ? `
            <span style="font-size:12px;color:var(--ink-muted)">Pro prodej karty jezdce nejprve vystřídej v Garáži.</span>
          ` : state.owned.length <= 2 ? `
            <span style="font-size:12px;color:var(--ink-muted)">V klubu musí zůstat alespoň 2 jezdci.</span>
          ` : ''}
        </div>
      </div>
    </div>
  `);
}

function sellDuplicateFromClub(driverId, sellAllOfDriver = false, reopenCardDetail = false) {
  const cur = state.duplicates[driverId] || 0;
  const d = DRIVER_MAP[driverId];
  if (!d || cur <= 0) return;

  const qty = sellAllOfDriver ? cur : 1;
  const earned = qty * RARITY_META[d.rarity].sellValue;
  state.duplicates[driverId] = cur - qty;
  if (state.duplicates[driverId] <= 0) delete state.duplicates[driverId];

  state.credits += earned;
  SoundFX.coin();
  saveState();

  if (currentView === 'garage') renderGarage();
  if (currentView === 'museum') renderMuseum();
  showToast(`Prodán duplikát: ${qty}× ${d.name} (+${earned.toLocaleString('cs-CZ')} Cr.)`);

  if (reopenCardDetail) openCardDetail(driverId);
  else openDuplicatesVaultModal();
}

function sellAllClubDuplicates() {
  const dup = getDuplicateStats();
  if (dup.totalCount <= 0) return;
  state.duplicates = {};
  state.credits += dup.totalValue;
  SoundFX.coin();
  saveState();
  if (currentView === 'garage') renderGarage();
  if (currentView === 'museum') renderMuseum();
  openDuplicatesVaultModal();
  showToast(`Prodány všechny duplikáty (${dup.totalCount}×) za +${dup.totalValue.toLocaleString('cs-CZ')} Cr.`);
}

function quickSellOwnedDriver(driverId) {
  const d = DRIVER_MAP[driverId];
  if (!d) return;
  if (state.lineup.includes(driverId)) {
    showToast('Jezdec je v aktivní sestavě — nejprve ho v Garáži vystřídej.');
    return;
  }
  if (state.owned.length <= 2) {
    showToast('V klubu musí zůstat minimálně 2 jezdci.');
    return;
  }
  if ((state.duplicates[driverId] || 0) > 0) {
    sellDuplicateFromClub(driverId, false, true);
    return;
  }
  state.owned = state.owned.filter(id => id !== driverId);
  const val = RARITY_META[d.rarity].sellValue;
  state.credits += val;
  SoundFX.coin();
  saveState();
  closeModal();
  if (currentView === 'garage') renderGarage();
  if (currentView === 'museum') renderMuseum();
  showToast(`Jezdec ${d.name} prodán z klubu za +${val.toLocaleString('cs-CZ')} Cr.`);
}

function openDuplicatesVaultModal() {
  SoundFX.click();
  const dup = getDuplicateStats();

  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="gt-eyebrow">Klubový trezor · Přestupový list</div>
        <h3 style="font-size:22px;font-weight:600;margin:2px 0 0;color:var(--ink-primary)">Sklad duplikátů (${dup.totalCount} ks)</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>

    <div style="padding:16px 18px;margin-bottom:18px;border-radius:6px;background:var(--surface-subtle);border-left:3px solid var(--f1-crimson);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
      <div>
        <div style="font-size:15px;font-weight:700;color:var(--ink-primary)">Scuderia Výměna (3× Duplikát → Výběr 1 ze 3 jezdců)</div>
        <div style="font-size:12.5px;color:var(--ink-secondary);margin-top:2px">Vymění 3 nejlevnější duplikáty za Player Pick (Gold Rare / Hero / Icon).</div>
      </div>
      <button onclick="executeScuderiaExchange()" ${dup.totalCount < 3 ? 'disabled' : ''} class="gt-btn gt-btn-primary">
        Vyměnit 3 duplikáty (${Math.min(3, dup.totalCount)}/3)
      </button>
    </div>

    ${dup.entries.length === 0 ? `
      <div style="padding:36px;text-align:center;color:var(--ink-secondary);background:var(--surface-subtle);border-radius:6px">
        Nemáš žádné neprodané duplikáty. Pokud si duplikát z balíčku necháš, uloží se sem.
      </div>
    ` : `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <span style="font-size:13px;color:var(--ink-secondary)">Celková hodnota skladu: <b class="num" style="color:var(--ink-primary)">${dup.totalValue.toLocaleString('cs-CZ')} Cr.</b></span>
        <button onclick="sellAllClubDuplicates()" class="gt-btn gt-btn-crimson" style="height:34px;font-size:12.5px">
          Prodat vše (+${dup.totalValue.toLocaleString('cs-CZ')} Cr.)
        </button>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;max-height:360px;overflow-y:auto;padding-right:4px">
        ${dup.entries.map(item => `
          <div class="gt-subpanel" style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:40px;height:40px;border-radius:50%;overflow:hidden;background:#14171f">
                <img src="${getDriverLocalPhoto(item.driver.id)}" alt="${item.driver.name}" style="width:100%;height:100%;object-fit:cover;object-position:center 15%" onerror="handleDriverPhotoError(this,'${item.driver.id}')"/>
              </div>
              <div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="num" style="font-weight:800;font-size:14px;color:var(--ink-primary)">OVR ${item.driver.ovr}</span>
                  ${renderFlagSVG(item.driver.nat, 18, 12)}
                  <span style="font-weight:600;color:var(--ink-primary)">${item.driver.name}</span>
                  <span class="num" style="font-size:11px;padding:2px 7px;border-radius:3px;background:var(--surface-subtle);color:#b45309;font-weight:700">×${item.count}</span>
                </div>
                <div style="font-size:11.5px;color:var(--ink-muted)">${RARITY_META[item.driver.rarity].czLabel} · ${item.driver.team} · ${item.unitVal.toLocaleString('cs-CZ')} Cr./ks</div>
              </div>
            </div>

            <div style="display:flex;gap:8px">
              <button onclick="sellDuplicateFromClub('${item.driver.id}', false, false)" class="gt-btn gt-btn-primary" style="height:32px;padding:0 12px;font-size:12px">
                Prodat 1× (+${item.unitVal.toLocaleString('cs-CZ')} Cr.)
              </button>
              ${item.count > 1 ? `
                <button onclick="sellDuplicateFromClub('${item.driver.id}', true, false)" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 12px;font-size:12px">
                  Vše (+${item.stackVal.toLocaleString('cs-CZ')} Cr.)
                </button>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `}
  `);
}

function executeScuderiaExchange() {
  const dup = getDuplicateStats();
  if (dup.totalCount < 3) return;

  const asc = [...dup.entries].sort((a, b) => a.unitVal - b.unitVal || a.driver.ovr - b.driver.ovr);
  let remaining = 3;
  for (const entry of asc) {
    while (remaining > 0 && (state.duplicates[entry.driver.id] || 0) > 0) {
      state.duplicates[entry.driver.id]--;
      if (state.duplicates[entry.driver.id] <= 0) delete state.duplicates[entry.driver.id];
      remaining--;
    }
    if (remaining === 0) break;
  }

  const choices = [];
  const used = new Set();
  for (let i = 0; i < 3; i++) {
    let candidate = null;
    for (let tries = 0; tries < 20; tries++) {
      const c = rollDriverFromRates({ BRONZE: 0, SILVER: 18, GOLD_RARE: 56, HERO: 21, ICON: 5 }, 'SILVER');
      if (!used.has(c.id)) { candidate = c; break; }
    }
    if (!candidate) candidate = DRIVERS.find(d => !used.has(d.id)) || DRIVERS[0];
    used.add(candidate.id);
    choices.push(candidate);
  }

  pendingPlayerPick = choices;
  saveState();
  SoundFX.heroFanfare();

  openModal(`
    <div style="text-align:center">
      <div class="gt-eyebrow">Scuderia Výměna · Player Pick (1 ze 3)</div>
      <h3 style="font-size:24px;font-weight:600;margin:6px 0 6px;color:var(--ink-primary)">Vyber si 1 jezdce do klubu</h3>
      <p style="font-size:13px;color:var(--ink-secondary);margin:0 0 22px">Klikni na kartu jezdce, kterého si chceš ponechat.</p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:22px">
        ${choices.map((d, idx) => {
          const owned = state.owned.includes(d.id);
          return `
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
              ${renderDriverCardHTML(d, { size: 'sm', showBadges: false, onClick: `claimPlayerPick(${idx})` })}
              <span style="font-size:11.5px;font-weight:600;color:${owned ? '#b45309' : '#059669'}">${owned ? 'Vlastněno (půjde do duplikátů)' : 'Nový do sbírky'}</span>
              <button onclick="claimPlayerPick(${idx})" class="gt-btn gt-btn-primary" style="height:34px;font-size:12.5px;width:100%">Vybrat jezdce</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `);
}

function claimPlayerPick(idx) {
  if (!pendingPlayerPick || !pendingPlayerPick[idx]) return;
  const chosen = pendingPlayerPick[idx];
  pendingPlayerPick = null;

  if (!state.owned.includes(chosen.id)) {
    state.owned.push(chosen.id);
    showToast(`Nový jezdec z výměny: ${chosen.name} (OVR ${chosen.ovr})`);
  } else {
    state.duplicates[chosen.id] = (state.duplicates[chosen.id] || 0) + 1;
    showToast(`${chosen.name} přidán do Skladu duplikátů.`);
  }
  SoundFX.iconFanfare();
  saveState();
  closeModal();
  if (currentView === 'garage') renderGarage();
  if (currentView === 'museum') renderMuseum();
}

/* ==================== GT CAFÉ (MENU BOOKS) ==================== */
function renderCafe() {
  document.getElementById('cafeGrid').innerHTML = MENU_BOOKS.map((b, idx) => {
    const claimed = state.claimedBooks.includes(b.id);
    const done = b.check(state);
    return `
      <div class="gt-menu-book stagger-in ${claimed ? 'is-done' : done ? 'is-ready' : ''}" style="--i:${idx}">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid rgba(15,23,42,0.08)">
            <span style="font-size:11.5px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${claimed ? '#059669' : done ? 'var(--f1-crimson)' : 'var(--ink-muted)'}">
              ${claimed ? 'Dokončeno' : done ? 'Odměna připravena' : `Menu Book ${b.num}`}
            </span>
            <span class="num" style="font-size:11.5px;font-weight:700;color:var(--ink-primary);white-space:nowrap">${b.rewardText}</span>
          </div>
          <h3 style="font-size:18px;font-weight:600;margin:0;color:var(--ink-primary)">${b.title}</h3>
          <p style="font-size:13px;color:var(--ink-secondary);margin:8px 0 0;line-height:1.5">${b.desc}</p>
        </div>
        <div style="margin-top:20px">
          ${claimed
            ? `<div style="padding:9px;border-radius:4px;background:rgba(5,150,105,0.1);color:#059669;text-align:center;font-size:12px;font-weight:700">Splněno &amp; vyzvednuto</div>`
            : done
              ? `<button onclick="claimBook('${b.id}')" class="gt-btn gt-btn-crimson" style="width:100%">Vyzvednout odměnu</button>`
              : `<div style="padding:9px;border-radius:4px;background:rgba(15,23,42,0.05);color:var(--ink-muted);text-align:center;font-size:12px">Probíhá plnění</div>`
          }
        </div>
      </div>
    `;
  }).join('');
}

function claimBook(id) {
  const b = MENU_BOOKS.find(x => x.id === id);
  if (!b || state.claimedBooks.includes(id) || !b.check(state)) return;
  state.claimedBooks.push(id);
  state.credits += b.credits;
  if (b.pack) state.freePacks++;
  addXP(b.xp);
  SoundFX.heroFanfare();
  saveState();
  renderCafe();
  showToast(`Paddock Café ${b.num} dokončeno: +${b.credits.toLocaleString('cs-CZ')} Cr.`);
}

/* ==================== WORLD CIRCUITS / SEASON HUB + PREVIEW ==================== */
let previewSeasonRoundIdx = null;

function selectSeasonPreview(idx) {
  previewSeasonRoundIdx = idx;
  SoundFX.click();
  renderSeasonHub();
}

function setDifficulty(diffId) {
  if (!DIFFICULTIES[diffId]) return;
  state.difficulty = diffId;
  SoundFX.click();
  saveState();
  renderSeasonHub();
}

function renderSeasonHub() {
  document.getElementById('seasonNumTitle').textContent = state.season;
  const activeIdx = Math.min(SEASON_CALENDAR.length - 1, state.seasonData.round);
  const shownIdx = (previewSeasonRoundIdx !== null && previewSeasonRoundIdx >= 0 && previewSeasonRoundIdx < SEASON_CALENDAR.length)
    ? previewSeasonRoundIdx
    : activeIdx;
  const diff = DIFFICULTIES[state.difficulty] || DIFFICULTIES.pro;

  const gp = SEASON_CALENDAR[shownIdx];
  const bgImg = document.getElementById('seasonBgImg');
  if (bgImg && gp) {
    bgImg.src = getTrackBgPhoto(gp.id);
  }

  document.getElementById('seasonCalendarStrip').innerHTML = SEASON_CALENDAR.map((item, idx) => {
    const res = state.seasonData.results[idx];
    const isCurrent = idx === activeIdx;
    const isSelected = idx === shownIdx;
    return `
      <button type="button" onclick="selectSeasonPreview(${idx})"
              class="season-round-card stagger-in ${isCurrent ? 'current' : res ? 'done' : ''} ${isSelected ? 'is-selected' : ''}"
              style="--i:${idx};text-align:left">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="num" style="font-size:10.5px;font-weight:700;color:${isCurrent ? 'var(--f1-crimson)' : 'var(--ink-muted)'}">Kolo ${idx + 1} · ${item.code}</span>
          ${renderFlagSVG(item.nat, 18, 12)}
        </div>
        <div style="font-size:13px;font-weight:700;color:var(--ink-primary);margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${item.name}</div>
        <div class="num" style="font-size:11px;margin-top:4px;color:${res ? '#059669' : isCurrent ? 'var(--f1-crimson)' : 'var(--ink-muted)'};font-weight:600">
          ${res ? `Dokončeno · P${res.bestPos}` : isCurrent ? 'Aktuální podnik' : 'Náhled okruhu'}
        </div>
      </button>
    `;
  }).join('');

  const match = getSetupMatch(gp);
  const adjReward = Math.round(gp.reward * diff.rewardMult);
  const trackPath = getSmoothCircuitSvgPath(gp.pts, 320, 185, 22, 180);
  const [sfX, sfY] = getCatmullPt(gp.pts, 0);
  const sfSvgX = (22 + sfX * (320 - 44)).toFixed(1);
  const sfSvgY = (22 + sfY * (185 - 44)).toFixed(1);

  const diffButtons = Object.values(DIFFICULTIES).map(d => {
    const active = d.id === diff.id;
    const peppers = '●'.repeat(d.peppers) + '○'.repeat(3 - d.peppers);
    return `
      <button onclick="setDifficulty('${d.id}')" class="gt-diff-btn ${active ? 'active' : ''}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <span style="font-weight:700;font-size:13px">${d.name}</span>
          <span class="gt-diff-peppers">${peppers}</span>
        </div>
        <div class="gt-diff-sub num" style="font-size:11px;color:var(--ink-muted);margin-top:2px">Odměna ${Math.round(d.rewardMult * 100)} % Cr.</div>
      </button>
    `;
  }).join('');

  const isPreviewingOther = shownIdx !== activeIdx;

  document.getElementById('nextGpSpotlight').innerHTML = `
    <div class="wc-spotlight-grid">
      <!-- Left: Atmospheric Circuit Showcase + World Circuits Emblem + Catmull-Rom Track Model -->
      <div class="wc-track-stage" style="--gp-accent:${gp.color}">
        <img src="${getTrackBgPhoto(gp.id)}" alt="${gp.track}" class="wc-stage-photo" />
        <div class="wc-stage-overlay"></div>

        <div class="wc-stage-top">
          ${renderCircuitLogoSVG(gp, 72)}
          <div style="min-width:0">
            <div class="wc-stage-code">${gp.location} · EST. ${gp.estYear}</div>
            <div class="wc-stage-trackname">${gp.track}</div>
          </div>
        </div>

        <div class="wc-stage-svg-wrap">
          <svg viewBox="0 0 320 185" style="width:100%;max-width:340px;height:185px">
            <path d="${trackPath}" fill="none" stroke="rgba(0,0,0,0.65)" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="${gp.color}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
            <path d="${trackPath}" fill="none" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" class="gp-trace-line"/>
            <circle cx="${sfSvgX}" cy="${sfSvgY}" r="5.5" fill="#ffffff" stroke="${gp.color}" stroke-width="2.5"/>
          </svg>
        </div>

        <div class="wc-telemetry-chips num">
          <span><b>${gp.lengthKm}</b> délka</span>
          <span><b>${gp.corners}</b> zatáček</span>
          <span><b>${gp.drsZones}×</b> DRS</span>
          <span><b>${gp.topSpeed}</b> max</span>
        </div>
      </div>

      <!-- Right: Crisp Race Briefing, Fun Fact, Difficulty & Launch -->
      <div class="wc-briefing-col">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px">
          <div style="display:inline-flex;align-items:center;gap:9px">
            ${renderFlagSVG(gp.nat, 22, 15)}
            <span class="gt-kv-label">Kolo ${shownIdx + 1} z 10 · ${gp.laps} kol · 1. GP ${gp.firstGp}</span>
          </div>
          ${isPreviewingOther ? `<button onclick="selectSeasonPreview(${activeIdx})" class="gt-btn gt-btn-light-outline" style="height:28px;font-size:11.5px;padding:0 10px">Zpět na aktuální kolo (${activeIdx + 1})</button>` : ''}
        </div>

        <h3 style="font-size:30px;font-weight:700;margin:0;color:var(--ink-primary);letter-spacing:-0.02em">${gp.name}</h3>
        <p style="font-size:13.5px;color:var(--ink-secondary);margin:4px 0 12px">
          ${gp.type} · Pravděpodobnost deště: <b class="num" style="color:var(--gt-blue)">${Math.round(gp.rainChance * 100)} %</b>
        </p>

        <div class="wc-funfact-box">
          <div class="wc-funfact-meta">
            <span>REKORD KOLA: <b class="num">${gp.lapRecord}</b></span>
          </div>
          <p>${gp.funFact}</p>
        </div>

        <div class="gt-kv-label" style="margin-bottom:6px">Obtížnost soupeřů FIA</div>
        <div class="gt-diff-bar">${diffButtons}</div>
        <div style="font-size:12px;color:var(--ink-muted);margin:-10px 0 14px">${diff.desc}</div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;margin-bottom:18px">
          <div class="gt-subpanel" style="padding:10px 12px;background:var(--surface-subtle)">
            <div class="gt-kv-label">Prémie za 1. místo</div>
            <div class="num" style="font-size:17px;font-weight:700;color:var(--ink-primary);margin-top:2px">${adjReward.toLocaleString('cs-CZ')} Cr.</div>
          </div>
          <div class="gt-subpanel" style="padding:10px 12px;background:var(--surface-subtle)">
            <div class="gt-kv-label">Shoda setupu</div>
            <div class="num" style="font-size:17px;font-weight:700;color:${match >= 80 ? '#059669' : '#b45309'};margin-top:2px">${match} %</div>
          </div>
          <div class="gt-subpanel" style="padding:10px 12px;background:var(--surface-subtle)">
            <div class="gt-kv-label">Ideální přítlak / podv.</div>
            <div class="num" style="font-size:17px;font-weight:700;color:var(--ink-primary);margin-top:2px">${gp.idealAero}/10 · ${gp.idealSusp}/10</div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <button onclick="${isPreviewingOther ? `selectSeasonPreview(${activeIdx}); startTrackIntroCutscene();` : 'startTrackIntroCutscene()'}" class="gt-cta-race">
            ${isPreviewingOther ? `Spustit aktuální Kolo ${activeIdx + 1} →` : 'Vstoupit na víkend Grand Prix →'}
          </button>
          <button onclick="navigate('tuning')" class="gt-btn gt-btn-light-outline" style="height:40px">
            Upravit setup v Tuning Shopu
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ==================== STANDINGS (WDC / WCC) ==================== */
function renderStandings() {
  document.getElementById('standingsSeasonNum').textContent = state.season;
  const liv = getLivery();
  const sq = calculateSquad();

  const wdcEntries = [
    { id: sq.d1.id, name: sq.d1.name, nat: sq.d1.nat, team: state.teamName, color: liv.primary, pts: state.seasonData.wdc[sq.d1.id] || 0, isPlayer: true },
    { id: sq.d2.id, name: sq.d2.name, nat: sq.d2.nat, team: state.teamName, color: liv.primary, pts: state.seasonData.wdc[sq.d2.id] || 0, isPlayer: true }
  ];
  RIVAL_TEAMS.forEach(t => {
    t.drivers.forEach(dId => {
      const d = DRIVER_MAP[dId];
      if (!d) return;
      const aiKey = state.lineup.includes(dId) ? `ai_${dId}` : dId;
      wdcEntries.push({ id: aiKey, name: d.name, nat: d.nat, team: t.name, color: t.color, pts: state.seasonData.wdc[aiKey] || 0, isPlayer: false });
    });
  });
  wdcEntries.sort((a, b) => b.pts - a.pts);

  document.getElementById('wdcTable').innerHTML = wdcEntries.map((e, i) => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-radius:4px;font-size:13px;${e.isPlayer ? 'background:rgba(225,6,0,0.08);border:1px solid rgba(225,6,0,0.28);font-weight:700' : 'background:var(--surface-pure);border:1px solid var(--line-light)'}">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        <span class="num" style="width:22px;font-weight:700;color:${i < 3 ? 'var(--f1-crimson)' : 'var(--ink-muted)'}">${i + 1}</span>
        <span style="width:3px;height:16px;border-radius:2px;background:${e.color}"></span>
        ${renderFlagSVG(e.nat, 18, 12)}
        <span style="color:var(--ink-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e.name}</span>
        <span class="hide-mobile" style="font-size:11.5px;color:var(--ink-muted)">${e.team}</span>
      </div>
      <span class="num" style="font-weight:700;color:var(--ink-primary)">${e.pts} b.</span>
    </div>
  `).join('');

  const wcc = getSortedWCC();
  document.getElementById('wccTable').innerHTML = wcc.map((t, i) => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-radius:4px;font-size:13px;${t.isPlayer ? 'background:#14171f;color:#ffffff;font-weight:700' : 'background:var(--surface-pure);border:1px solid var(--line-light)'}">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        <span class="num" style="width:22px;font-weight:700;color:${t.isPlayer ? '#f5d77f' : i === 0 ? 'var(--f1-crimson)' : 'var(--ink-muted)'}">${i + 1}</span>
        <span style="width:4px;height:18px;border-radius:2px;background:${t.color}"></span>
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t.name}</span>
      </div>
      <span class="num" style="font-weight:700">${t.pts} b.</span>
    </div>
  `).join('');
}

/* ==================== JUKEBOX, TEAM NAME & SETTINGS MODALS ==================== */
function openJukeboxModal() {
  MusicPlayer.init();
  SoundFX.click();
  const playing = MusicPlayer.audio && !MusicPlayer.audio.paused;

  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="gt-eyebrow">Paddock Sound System</div>
        <h3 style="font-size:22px;font-weight:600;margin:2px 0 0;color:var(--ink-primary)">Hudební přehrávač &amp; Zvuk</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>

    <div style="padding:14px 16px;margin-bottom:16px;border-radius:6px;background:var(--surface-subtle);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px">
      <div style="display:flex;align-items:center;gap:10px">
        <button onclick="MusicPlayer.togglePlay(); openJukeboxModal();" class="gt-btn gt-btn-primary" style="height:36px">
          ${playing ? 'Pozastavit hudbu' : 'Spustit hudbu'}
        </button>
        <button onclick="MusicPlayer.nextTrack(false); openJukeboxModal();" class="gt-btn gt-btn-light-outline" style="height:36px">
          Další skladba
        </button>
      </div>

      <div style="display:flex;align-items:center;gap:10px;min-width:190px">
        <span class="gt-kv-label">Hlasitost</span>
        <input type="range" min="0" max="1" step="0.02" value="${MusicPlayer.volume}"
               oninput="MusicPlayer.setVolume(this.value)" class="gt-slider" style="width:120px"/>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:16px">
      ${MusicPlayer.tracks.map((t, idx) => {
        const active = idx === MusicPlayer.currentIndex;
        return `
          <button onclick="MusicPlayer.selectTrack(${idx}, true); openJukeboxModal();"
                  class="gt-subpanel"
                  style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;text-align:left;${active ? 'border-color:#14171f;background:var(--surface-subtle)' : ''}">
            <div>
              <div style="font-weight:600;font-size:13.5px;color:var(--ink-primary)">${idx + 1}. ${t.title}</div>
              <div style="font-size:11.5px;color:var(--ink-muted)">${t.artist}</div>
            </div>
            <span style="font-size:11.5px;font-weight:700;color:${active ? 'var(--f1-crimson)' : 'var(--ink-muted)'}">${active ? 'Aktivní' : 'Přehrát'}</span>
          </button>
        `;
      }).join('')}
    </div>

    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid var(--line-light)">
      <label class="gt-btn gt-btn-light-outline" style="cursor:pointer;height:36px;font-size:12.5px">
        + Nahrát vlastní MP3 / WAV
        <input type="file" accept="audio/*" style="display:none" onchange="if(this.files[0]){MusicPlayer.loadCustomFile(this.files[0]); openJukeboxModal();}"/>
      </label>

      <button onclick="SoundFX.enabled = !SoundFX.enabled; MusicPlayer.savePref(); openJukeboxModal();" class="gt-btn gt-btn-light-outline" style="height:36px;font-size:12.5px">
        Zvukové efekty UI: ${SoundFX.enabled ? 'Zapnuto' : 'Vypnuto'}
      </button>
    </div>
  `);
}

function openTeamNameModal() {
  SoundFX.click();
  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <h3 style="font-size:20px;font-weight:600;margin:0;color:var(--ink-primary)">Název stáje Formule 1</h3>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:30px;padding:0 10px">✕</button>
    </div>
    <input id="inputTeamName" type="text" maxlength="26" value="${state.teamName}" class="gt-input" style="width:100%;height:42px;font-size:15px;font-weight:600"/>
    <button onclick="saveTeamName()" class="gt-btn gt-btn-primary" style="width:100%;margin-top:14px">Uložit název stáje</button>
  `);
}

function saveTeamName() {
  const v = (document.getElementById('inputTeamName')?.value || '').trim();
  if (v) {
    state.teamName = v;
    saveState();
    showToast(`Název týmu změněn na ${v}`);
  }
  closeModal();
}

function toggleGodMode() {
  state.godMode = !state.godMode;
  if (state.godMode) {
    state.credits = 9999999;
    SoundFX.iconFanfare();
    showToast('GOD MODE ZAPNUT — Neomezené kredity (9 999 999 Cr.) & Promo balíčky bez limitu!');
  } else {
    SoundFX.click();
    showToast('God Mode vypnut.');
  }
  saveState();
  if (currentView === 'packs') renderPackStore();
  if (currentView === 'tuning') renderTuningShop();
  if (currentView === 'evo' && typeof renderEvoLab === 'function') renderEvoLab();
  openGodModeModal();
}

function openGodModeModal() {
  SoundFX.click();
  const on = !!state.godMode;
  const curForced = state.forcedEventId || null;
  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="ikea-art-code">DEVELOPER SANDBOX · WALKOUT &amp; EVENT TESTER</div>
        <h3 style="font-size:22px;font-weight:600;margin:2px 0 0;color:var(--ink-primary)">God Mode &amp; Test Walkoutů</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>

    <!-- Unlimited Credits Toggle -->
    <div style="padding:14px 16px;border-radius:6px;background:${on ? '#14171f' : 'var(--surface-subtle)'};color:${on ? '#ffffff' : 'var(--ink-primary)'};border-left:4px solid #ffdb00;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px">
      <div>
        <div style="font-size:14.5px;font-weight:700">Neomezené kredity (9 999 999 Cr.) &amp; Event balíčky bez limitu</div>
        <div style="font-size:12px;opacity:0.78;margin-top:2px">Kredity se při každém nákupu automaticky doplní zpět na 9 999 999 Cr.</div>
      </div>
      <button onclick="toggleGodMode()" class="gt-btn ${on ? 'gt-btn-crimson' : 'gt-btn-primary'}" style="min-width:150px;height:36px">
        ${on ? 'Vypnout God Mode' : 'Zapnout God Mode'}
      </button>
    </div>

    <!-- Live Event Switcher (Test all 6 Events anytime) -->
    <div class="gt-subpanel" style="padding:14px 16px;margin-bottom:14px">
      <div class="ikea-art-code" style="margin-bottom:6px">PŘEPNOUT LIVE EVENT V BRAND CENTRAL (6 EVENTŮ)</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:7px">
        <button onclick="setForcedEvent(null); openGodModeModal();"
                class="gt-btn ${!curForced ? 'gt-btn-primary' : 'gt-btn-light-outline'}" style="height:34px;font-size:12px;justify-content:flex-start;padding:0 10px">
          Auto (30min rotace)
        </button>
        ${LIVE_EVENTS.map(ev => `
          <button onclick="setForcedEvent('${ev.id}'); activeShopTab='event'; closeModal(); navigate('packs');"
                  class="gt-btn ${curForced === ev.id ? 'gt-btn-crimson' : 'gt-btn-light-outline'}"
                  style="height:34px;font-size:12px;justify-content:flex-start;padding:0 10px;border-left:3px solid ${ev.accent}">
            ${ev.name}
          </button>
        `).join('')}
      </div>
    </div>

    <!-- Instant Walkout Showpiece Triggers -->
    <div class="gt-subpanel" style="padding:14px 16px;margin-bottom:14px">
      <div class="ikea-art-code" style="margin-bottom:8px">PŘÍMÉ SPUŠTĚNÍ WALKOUTŮ</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">
        <button onclick="closeModal(); window.__debugWalkout('ICON');" class="gt-btn gt-btn-gold" style="height:38px">
          ICON Walkout (92–97)
        </button>
        <button onclick="closeModal(); window.__debugWalkout('HERO');" class="gt-btn gt-btn-crimson" style="height:38px">
          HERO Walkout (87–91)
        </button>
        <button onclick="closeModal(); window.__debugWalkout('GOLD_RARE');" class="gt-btn gt-btn-primary" style="height:38px">
          GOLD RARE Walkout
        </button>
      </div>
    </div>

    <!-- Quick Utility Boosts -->
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      <button onclick="addXP(500); showToast('+500 XP (+2 Collector Levely do Paddock Café)!'); if(currentView==='cafe' && typeof renderCafeLevelRewards==='function') renderCafeLevelRewards();" class="gt-btn gt-btn-light-outline" style="height:34px;font-size:12px">
        +500 XP (+2 Levely)
      </button>
      <button onclick="state.freePacks += 5; saveState(); if(currentView==='packs') renderPackStore(); showToast('+5× Bonus balíček přidán!');" class="gt-btn gt-btn-light-outline" style="height:34px;font-size:12px">
        +5× Bonus balíček
      </button>
      <button onclick="closeModal(); navigate('packs');" class="gt-btn gt-btn-primary" style="height:34px;font-size:12px;margin-left:auto">
        Otevřít Brand Central →
      </button>
    </div>
  `);
}

function openSettingsModal() {
  SoundFX.click();
  const curTrack = MusicPlayer.tracks[MusicPlayer.currentIndex] || MusicPlayer.tracks[0];
  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="gt-eyebrow">System Configuration</div>
        <h3 style="font-size:22px;font-weight:600;margin:2px 0 0;color:var(--ink-primary)">Nastavení &amp; Hudba</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>

    <!-- Music & Audio Settings Row -->
    <div style="padding:14px 16px;border-radius:6px;background:var(--surface-subtle);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px">
      <div>
        <div style="font-weight:700;color:var(--ink-primary)">Hudba &amp; Soundtrack</div>
        <div style="font-size:12px;color:var(--ink-secondary)">Aktuální skladba: <b>${curTrack.title}</b> (${curTrack.artist})</div>
      </div>
      <button onclick="openJukeboxModal()" class="gt-btn gt-btn-primary" style="height:36px;font-size:12.5px">Změnit hudbu / Hlasitost</button>
    </div>

    <!-- God Mode Row -->
    <div style="padding:14px 16px;border-radius:6px;background:var(--surface-subtle);border-left:3px solid #ffdb00;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px">
      <div>
        <div style="font-weight:700;color:var(--ink-primary)">God Mode, Live Eventy &amp; Test Walkoutů</div>
        <div style="font-size:12px;color:var(--ink-secondary)">Neomezené kredity, přepínání všech 6 eventů a spuštění ICON / HERO walkoutů.</div>
      </div>
      <button onclick="openGodModeModal()" class="gt-btn gt-btn-light-outline" style="height:36px;font-size:12.5px">Otevřít God Mode</button>
    </div>

    <!-- Save Reset Row -->
    <div style="padding:14px 16px;border-radius:6px;background:rgba(225,6,0,0.06);border:1px solid rgba(225,6,0,0.22);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
      <div>
        <div style="font-weight:700;color:#b91c1c">Resetovat kariéru od začátku</div>
        <div style="font-size:12px;color:var(--ink-secondary)">Obnoví Sezónu 1, startovní rozpočet 4 500 Cr. a Starter balíček.</div>
      </div>
      <button onclick="resetFullGame()" class="gt-btn gt-btn-crimson" style="height:36px;font-size:12.5px">Smazat uloženou hru</button>
    </div>
  `);
}

function resetFullGame() {
  state = structuredClone(DEFAULT_STATE);
  saveState();
  closeModal();
  navigate('map');
  showToast('Kariéra byla resetována do výchozího stavu.');
}

function openModal(html) {
  const box = document.getElementById('modalContent');
  const back = document.getElementById('modalBackdrop');
  if (box && back) {
    box.innerHTML = html;
    back.classList.remove('hidden');
  }
}

function closeModal() {
  const back = document.getElementById('modalBackdrop');
  if (back) back.classList.add('hidden');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3400);
}

function switchCafeTab(tab) {
  SoundFX.click();
  const isPass = tab === 'pass';
  document.getElementById('cafeBooksPanel')?.classList.toggle('hidden', isPass);
  document.getElementById('cafePassPanel')?.classList.toggle('hidden', !isPass);
  document.getElementById('tabCafeBooks')?.classList.toggle('active', !isPass);
  document.getElementById('tabCafePass')?.classList.toggle('active', isPass);
  if (isPass && typeof renderSeasonPass === 'function') renderSeasonPass();
}

/* ==================== BOOTSTRAP ==================== */
window.addEventListener('DOMContentLoaded', () => {
  MusicPlayer.init();
  if (typeof startLiveEventTicker === 'function') startLiveEventTicker();
  updateHUD();
  navigate('map');
});
