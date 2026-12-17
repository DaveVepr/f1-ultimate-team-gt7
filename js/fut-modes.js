/* ==========================================================================
   F1 ULTIMATE TEAM — GT7 × IKEA FUT GAME LOOP ENGINE
   Live 30-Min Rotating Events, Promo Packs, Squad Building Challenges (SBC),
   Driver Evolutions (EVO Lab) & 10-Tier Season Progress Pass
   ========================================================================== */

let activeSbcId = null;
let sbcSelectedItems = []; // [{ key, driverId, source: 'dupe'|'club', driver }]
let liveEventInterval = null;
let lastRenderedEventWindow = -1;

/* ==================== 1. 6 CREATIVE 30-MIN ROTATING LIVE EVENTS ==================== */
function getLiveEventState() {
  const now = Date.now();
  const windowIdx = Math.floor(now / LIVE_EVENT_PERIOD_MS);
  const autoEvent = LIVE_EVENTS[windowIdx % LIVE_EVENTS.length];
  const forced = state && state.forcedEventId
    ? LIVE_EVENTS.find(e => e.id === state.forcedEventId)
    : null;
  const event = forced || autoEvent;
  const nextSwitchMs = (windowIdx + 1) * LIVE_EVENT_PERIOD_MS;
  const remainingSec = Math.max(0, Math.floor((nextSwitchMs - now) / 1000));
  return { windowIdx, event, remainingSec, isForced: !!forced };
}

function setForcedEvent(eventId) {
  state.forcedEventId = eventId || null;
  saveState();
  if (currentView === 'packs') renderPackStore();
  if (currentView === 'season') renderSeasonHub();
  updateHUD();
  const { event } = getLiveEventState();
  showToast(eventId ? `Live Event přepnut na: ${event.name}` : `Live Event nastaven na automatickou 30min rotaci (${event.name})`);
}

function formatCountdown(totalSec) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getPromoBoughtCount(windowIdx, promoId) {
  return (state.promoBought && state.promoBought[`${windowIdx}_${promoId}`]) || 0;
}

function startLiveEventTicker() {
  if (liveEventInterval) clearInterval(liveEventInterval);
  function tick() {
    const { windowIdx, event, remainingSec, isForced } = getLiveEventState();
    const timerStr = isForced ? 'GOD' : formatCountdown(remainingSec);

    document.querySelectorAll('[data-event-timer]').forEach(el => {
      el.textContent = timerStr;
    });
    document.querySelectorAll('[data-event-name]').forEach(el => {
      el.textContent = event.name;
    });
    document.querySelectorAll('[data-event-bonus]').forEach(el => {
      el.textContent = event.bonusText;
    });

    if (lastRenderedEventWindow !== -1 && lastRenderedEventWindow !== windowIdx && !isForced) {
      lastRenderedEventWindow = windowIdx;
      showToast(`Nový 30min Live Event: ${event.name}`);
      if (currentView === 'packs') renderPackStore();
      if (currentView === 'season') renderSeasonHub();
      updateHUD();
    } else if (lastRenderedEventWindow === -1) {
      lastRenderedEventWindow = windowIdx;
    }
  }
  tick();
  liveEventInterval = setInterval(tick, 1000);
}

function rollDriverFromPool(pool, rates, minRarity = null) {
  const validPool = pool && pool.length ? pool : DRIVERS;
  const order = ['BRONZE', 'SILVER', 'GOLD_RARE', 'HERO', 'ICON'];
  const r = Math.random() * 100;
  let acc = 0;
  let chosen = 'GOLD_RARE';
  for (const [k, v] of Object.entries(rates)) {
    acc += v;
    if (r <= acc) { chosen = k; break; }
  }
  if (minRarity && order.indexOf(chosen) < order.indexOf(minRarity)) chosen = minRarity;

  let bucket = validPool.filter(d => d.rarity === chosen);
  if (!bucket.length) {
    // Fallback to closest available rarity in the themed pool
    const minIdx = minRarity ? order.indexOf(minRarity) : 0;
    bucket = validPool.filter(d => order.indexOf(d.rarity) >= minIdx);
  }
  if (!bucket.length) bucket = validPool;
  return typeof pickWeightedDriver === 'function'
    ? pickWeightedDriver(bucket)
    : (bucket[Math.floor(Math.random() * bucket.length)] || DRIVERS[0]);
}

/* Open any custom pack (Event Pack, SBC Reward Pack, GT Café Gift Pack) through Walkout Theater */
function openCustomRewardPack(packSpec, chargePrice = 0, customPool = null) {
  if (chargePrice > 0) {
    if (state.credits < chargePrice) return;
    state.credits -= chargePrice;
  }
  const pulled = [];
  for (let i = 0; i < packSpec.count; i++) {
    const minR = i === 0 ? (packSpec.minRarity || null) : null;
    if (customPool) {
      pulled.push(rollDriverFromPool(customPool, packSpec.rates, minR));
    } else {
      pulled.push(rollDriverFromRates(packSpec.rates, minR));
    }
  }
  pulled.sort((a, b) => b.ovr - a.ovr);

  state.packsOpened++;
  const seen = new Set();
  const results = pulled.map(d => {
    const alreadyOwned = state.owned.includes(d.id) || seen.has(d.id);
    seen.add(d.id);
    if (!alreadyOwned) {
      state.owned.push(d.id);
      return { driver: d, isNew: true, sold: false };
    } else {
      state.duplicates[d.id] = (state.duplicates[d.id] || 0) + 1;
      return { driver: d, isNew: false, sold: false };
    }
  });

  addXP(55);
  saveState();

  activePackResults = results;
  activePackMeta = {
    id: packSpec.img || packSpec.artKey || 'gold',
    artKey: packSpec.artKey || packSpec.img || 'gold',
    isEventPack: !!packSpec.isEventPack,
    name: packSpec.name,
    count: packSpec.count,
    accent: packSpec.accent || '#eab308',
    glow: packSpec.glow || 'rgba(234,179,8,0.45)'
  };
  launchInteractivePackStage();
}

function buyEventPack() {
  const { windowIdx, event } = getLiveEventState();
  const pack = event.pack;
  if (!pack) return;
  const bought = getPromoBoughtCount(windowIdx, pack.id);
  if (!state.godMode && bought >= pack.limit) {
    showToast('Limit tohoto eventového balíčku v aktuálním okně je vyčerpán.');
    return;
  }
  if (!state.godMode && state.credits < pack.price) {
    showToast('Nedostatek kreditů pro tento eventový balíček.');
    return;
  }
  if (!state.godMode) {
    state.promoBought[`${windowIdx}_${pack.id}`] = bought + 1;
  }
  const pool = DRIVERS.filter(event.poolFilter);
  openCustomRewardPack(
    { ...pack, artKey: event.artKey, isEventPack: true, accent: event.accent, glow: 'rgba(255,255,255,0.35)' },
    state.godMode ? 0 : pack.price,
    pool
  );
}

/* ==================== 2. SQUAD BUILDING CHALLENGES (SBC) ==================== */
function getEligibleSbcFodder() {
  // Returns duplicates first, then non-lineup club cards (keeping at least 2 drivers in club)
  const items = [];
  for (const [id, count] of Object.entries(state.duplicates || {})) {
    const d = DRIVER_MAP[id];
    if (!d) continue;
    for (let k = 0; k < count; k++) {
      items.push({ key: `dupe_${id}_${k}`, driverId: id, source: 'dupe', driver: d });
    }
  }
  const removableClub = state.owned.filter(id => !state.lineup.includes(id));
  removableClub.forEach(id => {
    const d = DRIVER_MAP[id];
    if (d) items.push({ key: `club_${id}`, driverId: id, source: 'club', driver: d });
  });
  items.sort((a, b) => (a.source === 'dupe' ? 0 : 1) - (b.source === 'dupe' ? 0 : 1) || a.driver.ovr - b.driver.ovr);
  return items;
}

function renderSbcHub() {
  const grid = document.getElementById('sbcGrid');
  if (!grid) return;
  const dup = getDuplicateStats();
  const fodder = getEligibleSbcFodder();

  const summary = document.getElementById('sbcFodderSummary');
  if (summary) {
    summary.innerHTML = `Dostupné karty pro SBC: <b class="num">${fodder.length}</b> (${dup.totalCount}× duplikát, ${fodder.length - dup.totalCount}× lavička klubu)`;
  }

  grid.innerHTML = SBC_CHALLENGES.map((sbc, idx) => {
    const doneCount = (state.sbcCompleted && state.sbcCompleted[sbc.id]) || 0;
    const lockedOnce = !sbc.repeatable && doneCount > 0;
    return `
      <div class="ikea-card stagger-in" style="--i:${idx}">
        <div>
          <div class="ikea-card-head">
            <span class="ikea-art-code">${sbc.code} · ${sbc.category}</span>
            <span class="ikea-tag ${lockedOnce ? 'is-done' : ''}">${lockedOnce ? 'Splněno' : sbc.repeatable ? `Opakovatelné (${doneCount}×)` : 'Jednorázové'}</span>
          </div>
          <h3 class="ikea-card-title">${sbc.name}</h3>
          <p class="ikea-card-desc">${sbc.ruleText}</p>

          <div class="ikea-spec-table">
            <div class="ikea-spec-row"><span>Počet slotů</span><b class="num">${sbc.slots} karet</b></div>
            <div class="ikea-spec-row"><span>Min. průměr OVR</span><b class="num">${sbc.minAvgOvr} OVR</b></div>
            <div class="ikea-spec-row"><span>Odměna</span><b style="color:var(--f1-crimson)">${sbc.rewardLabel}</b></div>
          </div>
        </div>

        <button onclick="openSbcBuilder('${sbc.id}')" ${lockedOnce ? 'disabled' : ''}
                class="gt-btn ${lockedOnce ? 'gt-btn-light-outline' : 'gt-btn-primary'}" style="width:100%;margin-top:16px">
          ${lockedOnce ? 'Výzva dokončena' : 'Sestavit SBC →'}
        </button>
      </div>
    `;
  }).join('');
}

function validateSbcSelection(sbc, selected) {
  const countOk = selected.length === sbc.slots;
  const avgOvr = selected.length
    ? Math.round(selected.reduce((s, x) => s + x.driver.ovr, 0) / selected.length)
    : 0;
  const ovrOk = countOk && avgOvr >= sbc.minAvgOvr;

  let ruleOk = true;
  if (sbc.ruleType === 'same_era_or_nat') {
    if (selected.length < 2) ruleOk = false;
    else {
      const sameEra = selected.every(x => x.driver.era === selected[0].driver.era);
      const sameNat = selected.every(x => x.driver.nat === selected[0].driver.nat);
      ruleOk = sameEra || sameNat;
    }
  }
  return { countOk, avgOvr, ovrOk, ruleOk, allOk: countOk && ovrOk && ruleOk };
}

function openSbcBuilder(sbcId) {
  activeSbcId = sbcId;
  sbcSelectedItems = [];
  SoundFX.click();
  renderSbcBuilderModal();
}

function renderSbcBuilderModal() {
  const sbc = SBC_CHALLENGES.find(x => x.id === activeSbcId);
  if (!sbc) return;
  const fodder = getEligibleSbcFodder();
  const check = validateSbcSelection(sbc, sbcSelectedItems);
  const selectedKeys = new Set(sbcSelectedItems.map(x => x.key));

  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="ikea-art-code">${sbc.code} · SQUAD BUILDING CHALLENGE</div>
        <h3 style="font-size:22px;font-weight:600;margin:2px 0 0;color:var(--ink-primary)">${sbc.name}</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>

    <!-- IKEA Blueprint Checklist & Slots -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:14px">
      <div class="ikea-check-box ${check.countOk ? 'ok' : ''}">
        <span>Počet karet</span>
        <b class="num">${sbcSelectedItems.length} / ${sbc.slots}</b>
      </div>
      <div class="ikea-check-box ${check.ovrOk ? 'ok' : ''}">
        <span>Průměrné OVR</span>
        <b class="num">${check.avgOvr} / ${sbc.minAvgOvr}</b>
      </div>
      ${sbc.ruleType === 'same_era_or_nat' ? `
        <div class="ikea-check-box ${check.ruleOk ? 'ok' : ''}">
          <span>Shodná éra / národ</span>
          <b>${check.ruleOk ? 'Splněno' : 'Nesplněno'}</b>
        </div>
      ` : `
        <div class="ikea-check-box ok">
          <span>Odměna</span>
          <b>${sbc.rewardLabel}</b>
        </div>
      `}
    </div>

    <!-- Blueprint Slots -->
    <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px;padding:12px;background:var(--surface-subtle);border-radius:4px">
      ${Array.from({ length: sbc.slots }, (_, idx) => {
        const item = sbcSelectedItems[idx];
        if (!item) {
          return `<div class="ikea-sbc-slot empty"><span class="num">SLOT 0${idx + 1}</span></div>`;
        }
        return `
          <button onclick="toggleSbcCandidate('${item.key}')" class="ikea-sbc-slot filled" title="Odebrat ze slotu">
            <span class="num" style="font-weight:800;font-size:15px">${item.driver.ovr}</span>
            <span style="font-size:11.5px;font-weight:600;max-width:94px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${item.driver.name}</span>
            <span style="font-size:9.5px;color:var(--ink-muted)">${item.source === 'dupe' ? 'Duplikát' : 'Klub'} · ✕</span>
          </button>
        `;
      }).join('')}
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
      <span class="gt-kv-label">Vyber karty ze Skladu duplikátů nebo lavičky klubu</span>
      <div style="display:flex;gap:8px">
        <button onclick="autoFillSbc()" class="gt-btn gt-btn-light-outline" style="height:32px;font-size:12px">Automaticky doplnit</button>
        <button onclick="submitSbc()" ${!check.allOk ? 'disabled' : ''} class="gt-btn gt-btn-crimson" style="height:32px;font-size:12px">Odevzdat SBC →</button>
      </div>
    </div>

    ${fodder.length === 0 ? `
      <div style="padding:24px;text-align:center;color:var(--ink-secondary);background:var(--surface-subtle);border-radius:4px;font-size:13px">
        Nemáš žádné volné duplikáty ani náhradníky mimo aktivní sestavu. Otevři balíček v Brand Central!
      </div>
    ` : `
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:7px;max-height:260px;overflow-y:auto;padding-right:4px">
        ${fodder.map(item => {
          const isSel = selectedKeys.has(item.key);
          return `
            <button onclick="toggleSbcCandidate('${item.key}')"
                    class="ikea-fodder-row ${isSel ? 'selected' : ''}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0">
                <span class="num" style="font-weight:800;font-size:14px;width:24px">${item.driver.ovr}</span>
                ${renderFlagSVG(item.driver.nat, 16, 11)}
                <div style="text-align:left;min-width:0">
                  <div style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${item.driver.name}</div>
                  <div style="font-size:10px;opacity:0.7">${item.driver.era} · ${item.source === 'dupe' ? 'Duplikát' : 'Klub'}</div>
                </div>
              </div>
              <span style="font-size:11px;font-weight:700">${isSel ? '✓' : '+'}</span>
            </button>
          `;
        }).join('')}
      </div>
    `}
  `);
}

function toggleSbcCandidate(key) {
  const sbc = SBC_CHALLENGES.find(x => x.id === activeSbcId);
  if (!sbc) return;
  const idx = sbcSelectedItems.findIndex(x => x.key === key);
  if (idx !== -1) {
    sbcSelectedItems.splice(idx, 1);
  } else {
    if (sbcSelectedItems.length >= sbc.slots) {
      showToast(`Všechny sloty (${sbc.slots}) jsou už plné.`);
      return;
    }
    const fodder = getEligibleSbcFodder();
    const found = fodder.find(x => x.key === key);
    if (found) sbcSelectedItems.push(found);
  }
  SoundFX.click();
  renderSbcBuilderModal();
}

function autoFillSbc() {
  const sbc = SBC_CHALLENGES.find(x => x.id === activeSbcId);
  if (!sbc) return;
  const fodder = getEligibleSbcFodder();
  if (fodder.length < sbc.slots) {
    showToast('Nemáš dostatek volných karet pro automatické doplnění.');
    return;
  }

  let pick = [];
  if (sbc.ruleType === 'same_era_or_nat') {
    for (let i = 0; i < fodder.length; i++) {
      for (let j = i + 1; j < fodder.length; j++) {
        const pair = [fodder[i], fodder[j]];
        if (validateSbcSelection(sbc, pair).allOk) { pick = pair; break; }
      }
      if (pick.length) break;
    }
  } else {
    // Try cheapest combo that meets minAvgOvr
    const sorted = [...fodder].sort((a, b) => a.driver.ovr - b.driver.ovr);
    for (let start = 0; start <= sorted.length - sbc.slots; start++) {
      const slice = sorted.slice(start, start + sbc.slots);
      if (validateSbcSelection(sbc, slice).allOk) { pick = slice; break; }
    }
  }

  if (!pick.length) {
    showToast('Žádná kombinace dostupných karet nesplňuje požadované OVR / pravidlo.');
    return;
  }
  sbcSelectedItems = pick;
  SoundFX.chime();
  renderSbcBuilderModal();
}

function submitSbc() {
  const sbc = SBC_CHALLENGES.find(x => x.id === activeSbcId);
  if (!sbc) return;
  const check = validateSbcSelection(sbc, sbcSelectedItems);
  if (!check.allOk) return;

  // Consume submitted cards safely
  sbcSelectedItems.forEach(item => {
    if (item.source === 'dupe') {
      if ((state.duplicates[item.driverId] || 0) > 0) {
        state.duplicates[item.driverId]--;
        if (state.duplicates[item.driverId] <= 0) delete state.duplicates[item.driverId];
      }
    } else {
      if (!state.lineup.includes(item.driverId) && state.owned.length > 2) {
        state.owned = state.owned.filter(id => id !== item.driverId);
        if (state.activeEvo && state.activeEvo.driverId === item.driverId) {
          state.activeEvo = null;
        }
      }
    }
  });

  state.sbcCompleted[sbc.id] = (state.sbcCompleted[sbc.id] || 0) + 1;
  addXP(90);
  saveState();
  closeModal();
  if (currentView === 'sbc') renderSbcHub();

  if (sbc.rewardType === 'pack') {
    openCustomRewardPack(sbc.rewardPack, 0);
  } else if (sbc.rewardType === 'pick') {
    openGenericPlayerPick(sbc.name, sbc.pickMinOvr || 83);
  }
}

function openGenericPlayerPick(title, minOvr = 83) {
  const eligible = DRIVERS.filter(d => d.ovr >= minOvr);
  const pool = eligible.length >= 3 ? eligible : DRIVERS;
  const choices = [];
  const used = new Set();
  for (let i = 0; i < 3; i++) {
    let pick = null;
    for (let t = 0; t < 30; t++) {
      const cand = pool[Math.floor(Math.random() * pool.length)];
      if (!used.has(cand.id)) { pick = cand; break; }
    }
    if (!pick) pick = pool.find(d => !used.has(d.id)) || DRIVERS[0];
    used.add(pick.id);
    choices.push(pick);
  }
  pendingPlayerPick = choices;
  SoundFX.heroFanfare();

  openModal(`
    <div style="text-align:center">
      <div class="ikea-art-code">${title.toUpperCase()} · PLAYER PICK (1 ZE 3)</div>
      <h3 style="font-size:24px;font-weight:600;margin:6px 0 6px;color:var(--ink-primary)">Vyber si 1 jezdce (${minOvr}+ OVR)</h3>
      <p style="font-size:13px;color:var(--ink-secondary);margin:0 0 20px">Klikni na kartu pilota, kterého si chceš vzít do klubu.</p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:20px">
        ${choices.map((d, idx) => {
          const owned = state.owned.includes(d.id);
          return `
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px">
              ${renderDriverCardHTML(d, { size: 'sm', showBadges: false, onClick: `claimPlayerPick(${idx})` })}
              <span style="font-size:11.5px;font-weight:600;color:${owned ? '#b45309' : '#059669'}">${owned ? 'Vlastněno (duplikát)' : 'Nový do sbírky'}</span>
              <button onclick="claimPlayerPick(${idx})" class="gt-btn gt-btn-primary" style="height:34px;font-size:12.5px;width:100%">Vybrat jezdce</button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `);
}

/* ==================== 3. DRIVER EVOLUTIONS (EVO LAB) ==================== */
function renderEvoLab() {
  const activeBox = document.getElementById('evoActiveSlot');
  const listBox = document.getElementById('evoCatalogGrid');
  if (!activeBox || !listBox) return;

  if (state.activeEvo) {
    const evo = EVOLUTIONS.find(e => e.id === state.activeEvo.evoId);
    const drv = getEffectiveDriver(state.activeEvo.driverId);
    const pct = Math.min(100, Math.round((state.activeEvo.progress / state.activeEvo.required) * 100));
    const ready = state.activeEvo.progress >= state.activeEvo.required;
    const inLineup = state.lineup.includes(state.activeEvo.driverId);

    activeBox.innerHTML = `
      <div class="gt-panel" style="padding:22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;border-left:4px solid var(--gt-blue)">
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
          ${drv ? renderDriverCardHTML(drv, { size: 'sm', showBadges: false }) : ''}
          <div>
            <div class="ikea-art-code">${evo.code} · AKTIVNÍ EVOLUCE</div>
            <h3 style="font-size:22px;font-weight:600;margin:4px 0;color:var(--ink-primary)">${evo.name} — ${drv ? drv.name : ''}</h3>
            <div style="font-size:13px;color:var(--ink-secondary);margin-bottom:10px">
              Po dokončení získá trvale <b style="color:var(--gt-blue)">+${evo.ovrBoost} OVR</b> a vylepšené statistiky.
              ${!inLineup ? `<span style="color:#dc2626;font-weight:600"> · Nasaď jezdce v Garáži do sestavy!</span>` : ''}
            </div>
            <div style="max-width:340px">
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:5px">
                <span>Odjeté závody s EVO jezdcem</span>
                <span class="num">${state.activeEvo.progress} / ${state.activeEvo.required}</span>
              </div>
              <div style="height:6px;background:rgba(15,23,42,0.1);border-radius:99px;overflow:hidden">
                <div style="height:100%;width:${pct}%;background:var(--gt-blue);transition:width 0.4s"></div>
              </div>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          ${ready
            ? `<button onclick="claimEvolution()" class="gt-btn gt-btn-crimson" style="height:40px;padding:0 22px">Dokončit &amp; aplikovat EVO +${evo.ovrBoost} →</button>`
            : `<button onclick="navigate('season')" class="gt-btn gt-btn-primary">Jet Grand Prix →</button>`
          }
          <button onclick="cancelEvolution()" class="gt-btn gt-btn-light-outline" style="height:40px;color:#dc2626;border-color:rgba(220,38,38,0.32)">
            Zrušit evoluci
          </button>
        </div>
      </div>
    `;
  } else {
    activeBox.innerHTML = `
      <div class="gt-panel" style="padding:18px 22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div>
          <div class="ikea-art-code">EVO SLOT 01 · VOLNÝ</div>
          <div style="font-size:14px;color:var(--ink-secondary);margin-top:3px">Zvol níže jeden z tréninkových programů EVO Lab a vyber jezdce ze svého klubu, kterého chceš trvale vylepšit.</div>
        </div>
      </div>
    `;
  }

  listBox.innerHTML = EVOLUTIONS.map((evo, idx) => {
    const busy = !!state.activeEvo;
    const canAfford = state.godMode || state.credits >= evo.cost;
    return `
      <div class="ikea-card stagger-in" style="--i:${idx}">
        <div>
          <div class="ikea-card-head">
            <span class="ikea-art-code">${evo.code}</span>
            <span class="ikea-price-tag ${evo.cost === 0 ? 'free' : ''}">${evo.cost === 0 ? 'ZDARMA' : `${evo.cost.toLocaleString('cs-CZ')} Cr.`}</span>
          </div>
          <h3 class="ikea-card-title">${evo.name}</h3>
          <p class="ikea-card-desc">${evo.desc}</p>
          <div class="ikea-spec-table">
            <div class="ikea-spec-row"><span>Max. vstupní OVR</span><b class="num">${evo.maxBaseOvr} OVR</b></div>
            <div class="ikea-spec-row"><span>Vylepšení</span><b class="num" style="color:var(--gt-blue)">+${evo.ovrBoost} OVR</b></div>
            <div class="ikea-spec-row"><span>Úkol</span><b class="num">${evo.racesRequired}× Grand Prix</b></div>
          </div>
        </div>
        <button onclick="openEvoDriverPicker('${evo.id}')" ${busy || !canAfford ? 'disabled' : ''}
                class="gt-btn ${!busy && canAfford ? 'gt-btn-primary' : 'gt-btn-light-outline'}" style="width:100%;margin-top:16px">
          ${busy ? 'Probíhá jiná evoluce' : 'Vybrat jezdce do EVO →'}
        </button>
      </div>
    `;
  }).join('');
}

function cancelEvolution(silent = false) {
  if (!state.activeEvo) return;
  const drvName = DRIVER_MAP[state.activeEvo.driverId]?.name || 'jezdce';
  state.activeEvo = null;
  saveState();
  if (currentView === 'evo') renderEvoLab();
  if (!silent) {
    SoundFX.click();
    showToast(`Evoluce pro ${drvName} byla zrušena. EVO slot je opět volný.`);
  }
}

function openEvoDriverPicker(evoId) {
  const evo = EVOLUTIONS.find(e => e.id === evoId);
  if (!evo || state.activeEvo || (!state.godMode && state.credits < evo.cost)) return;
  const eligible = state.owned
    .map(id => getEffectiveDriver(id))
    .filter(d => d && !d.isEvo && d.ovr <= evo.maxBaseOvr)
    .sort((a, b) => b.ovr - a.ovr);

  openModal(`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--line-light)">
      <div>
        <div class="ikea-art-code">${evo.code} · VÝBĚR PILOTA (MAX ${evo.maxBaseOvr} OVR)</div>
        <h3 style="font-size:21px;font-weight:600;margin:2px 0 0;color:var(--ink-primary)">${evo.name} (+${evo.ovrBoost} OVR)</h3>
      </div>
      <button onclick="closeModal()" class="gt-btn gt-btn-light-outline" style="height:32px;padding:0 10px">✕</button>
    </div>
    ${eligible.length === 0 ? `
      <div style="padding:28px;text-align:center;color:var(--ink-secondary);background:var(--surface-subtle);border-radius:4px">
        V klubu momentálně nemáš žádného nevylepšeného jezdce s OVR do ${evo.maxBaseOvr}.
      </div>
    ` : `
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:18px">
        ${eligible.map(d => renderDriverCardHTML(d, { size: 'sm', onClick: `startEvolution('${evo.id}', '${d.id}')` })).join('')}
      </div>
    `}
  `);
}

function startEvolution(evoId, driverId) {
  const evo = EVOLUTIONS.find(e => e.id === evoId);
  if (!evo || state.activeEvo || (!state.godMode && state.credits < evo.cost)) return;
  if (evo.cost > 0 && !state.godMode) state.credits -= evo.cost;
  state.activeEvo = { evoId: evo.id, driverId, progress: 0, required: evo.racesRequired };
  SoundFX.heroFanfare();
  saveState();
  closeModal();
  renderEvoLab();
  showToast(`Evoluce zahájena: ${DRIVER_MAP[driverId].name} (${evo.name})`);
}

function claimEvolution() {
  if (!state.activeEvo) return;
  const evo = EVOLUTIONS.find(e => e.id === state.activeEvo.evoId);
  if (!evo || state.activeEvo.progress < state.activeEvo.required) return;
  const id = state.activeEvo.driverId;
  state.evoUpgrades[id] = { ovrAdd: evo.ovrBoost, statsAdd: evo.statBoost, evoName: evo.name };
  state.activeEvo = null;
  addXP(180);
  SoundFX.iconFanfare();
  saveState();
  renderEvoLab();
  const upgraded = getEffectiveDriver(id);
  showToast(`EVO DOKONČENO! ${upgraded.name} povýšil na OVR ${upgraded.ovr}!`);
}

/* ==================== 4. GT CAFÉ — COLLECTOR LEVEL GIFTS ==================== */
function renderCafeGiftVisual(item) {
  if (item.type === 'pack') {
    const art = (typeof PACK_ART !== 'undefined' && PACK_ART[item.packId]) ? PACK_ART[item.packId] : '';
    return `
      <div class="cafe-gift-stage">
        <img src="${art}" alt="${item.label}" class="cafe-gift-pack-img" />
      </div>
    `;
  }
  if (item.type === 'pick') {
    return `
      <div class="cafe-gift-stage">
        <div class="cafe-pick-fan">
          <span class="cafe-pick-c c1"></span>
          <span class="cafe-pick-c c2">${item.minOvr}+</span>
          <span class="cafe-pick-c c3"></span>
        </div>
      </div>
    `;
  }
  return `
    <div class="cafe-gift-stage">
      <div class="cafe-credit-ingot">
        <div class="cafe-credit-cr">Cr.</div>
        <div class="cafe-credit-val num">${item.amount.toLocaleString('cs-CZ')}</div>
      </div>
    </div>
  `;
}

function renderCafeLevelRewards() {
  const wrap = document.getElementById('cafeRewardsGrid');
  if (!wrap) return;
  const { lv, pct } = getCollectorLevel();

  const lvEl = document.getElementById('cafeLevelNum');
  const xpEl = document.getElementById('cafeXpBar');
  const xpTxt = document.getElementById('cafeXpNextText');
  if (lvEl) lvEl.textContent = `Úroveň ${lv}`;
  if (xpEl) xpEl.style.width = `${pct}%`;
  if (xpTxt) xpTxt.textContent = `${state.xp % 250} / 250 XP do Úrovně ${lv + 1}`;

  wrap.innerHTML = CAFE_LEVEL_REWARDS.map((item, idx) => {
    const unlocked = lv >= item.level;
    const claimed = state.passClaimed.includes(item.level);
    return `
      <div class="cafe-gift-card stagger-in ${claimed ? 'is-claimed' : unlocked ? 'is-ready' : 'is-locked'}" style="--i:${idx}">
        <div class="cafe-gift-top">
          <span class="ikea-art-code">COLLECTOR LV. ${item.level}</span>
          <span class="cafe-gift-status ${claimed ? 'done' : unlocked ? 'ready' : ''}">
            ${claimed ? 'Vyzvednuto' : unlocked ? 'Dárek připraven' : `Od Lv. ${item.level}`}
          </span>
        </div>

        ${renderCafeGiftVisual(item)}

        <div style="margin-top:10px">
          <div style="font-size:11.5px;color:var(--ink-muted)">${item.title}</div>
          <div style="font-size:15.5px;font-weight:700;color:var(--ink-primary);margin-top:2px">${item.label}</div>
        </div>

        <div style="margin-top:14px">
          ${claimed
            ? `<div class="cafe-btn-claimed">Přijato do klubu</div>`
            : unlocked
              ? `<button onclick="claimCafeLevelReward(${item.level})" class="gt-btn gt-btn-crimson" style="width:100%;height:36px;font-size:12.5px">Převzít dárek →</button>`
              : `<div class="cafe-btn-locked">Dosáhni úrovně ${item.level}</div>`
          }
        </div>
      </div>
    `;
  }).join('');
}

function claimCafeLevelReward(levelNum) {
  const item = CAFE_LEVEL_REWARDS.find(x => x.level === levelNum);
  const { lv } = getCollectorLevel();
  if (!item || lv < item.level || state.passClaimed.includes(levelNum)) return;

  state.passClaimed.push(levelNum);
  saveState();
  renderCafeLevelRewards();

  if (item.type === 'credits') {
    state.credits += item.amount;
    SoundFX.coin();
    saveState();
    showToast(`Paddock Café · Dárek za Úroveň ${item.level}: +${item.amount.toLocaleString('cs-CZ')} Cr.`);
  } else if (item.type === 'pack') {
    const basePack = PACKS.find(p => p.id === item.packId) || PACKS[0];
    openCustomRewardPack({ ...basePack, img: basePack.id, minRarity: basePack.id === 'hero' ? 'HERO' : basePack.id === 'gold' ? 'GOLD_RARE' : 'SILVER' }, 0);
  } else if (item.type === 'pick') {
    openGenericPlayerPick(`Paddock Café · Úroveň ${item.level}`, item.minOvr || 83);
  }
}
