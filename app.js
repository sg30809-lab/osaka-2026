(function () {
  const STORAGE_KEY = 'kansai_2026_guide_state_v3';
  const DATA = window.TRIP_DATA;
  const REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const defaultState = {
    activeTab: 'itinerary',
    activeDay: 'day1',
    openItems: {},
    joyUsed: {},
    checklistDone: {},
    flexPinned: {},
    mealOverrides: {}
  };

  let state = loadState();
  let galleryList = [];
  let galleryIndex = 0;
  let lastDir = 1; // 1 = forward (right), -1 = backward (left)
  let runTimer = null;

  // USJ Interactive Map state (default to real official map)
  let usjMapMode = 'official';
  let usjActiveStop = 0;
  let usjActivePhase = 'all';
  let usjShowAltInfo = false;

  // Snowflakes canvas animation state
  let flakes = [];
  let snowAnimId = null;

  function getDayIndex(dayId) {
    const idx = DATA.days.findIndex((d) => d.id === dayId);
    return idx >= 0 ? idx : 0;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        openItems: parsed.openItems || {},
        joyUsed: parsed.joyUsed || {},
        checklistDone: parsed.checklistDone || {},
        flexPinned: parsed.flexPinned || {},
        mealOverrides: parsed.mealOverrides || {}
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('is-show'), 2200);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mapUrl(query) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }

  function getResolvedItem(item) {
    const ov = state.mealOverrides[item.id];
    if (!ov) return item;
    return {
      ...item,
      time: ov.time || item.time,
      title: ov.title || item.title,
      brief: ov.brief || item.brief,
      details: ov.details !== undefined ? ov.details : item.details,
      mapQuery: ov.title || item.mapQuery
    };
  }

  function iconSvg(name) {
    const icons = {
      chevron: '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
      pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
      copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="1"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>',
      photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="8.5" cy="9.5" r="1.5"/><polyline points="21 16 16 11 5 20"/></svg>',
      taxi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="10" rx="2"/><line x1="6" y1="11" x2="18" y2="11"/></svg>'
    };
    return icons[name] || '';
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('已複製' + (label || '文字'))).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('已複製' + (label || '文字'));
    } catch {
      showToast('複製失敗，請手動選取');
    }
    document.body.removeChild(ta);
  }

  /* ---- Winter Snow Nagano Santa Bear Running Engine ---- */
  function initSnowStage(idx, animateRun) {
    const stage = document.getElementById('snow-stage');
    if (!stage) return;

    const total = DATA.days.length - 1;
    const ratio = total > 0 ? idx / total : 0;
    const bg = document.getElementById('snow-bg');
    const bear = document.getElementById('bear-wrap');

    if (bg) {
      bg.style.transform = `translate3d(${(-ratio * 48).toFixed(2)}%, 0, 0)`;
    }
    if (bear) {
      bear.classList.toggle('is-reverse', lastDir < 0);
      bear.style.left = `${(4 + ratio * 76).toFixed(1)}%`;
      if (animateRun && !REDUCED_MOTION) {
        bear.classList.add('is-running');
        clearTimeout(runTimer);
        runTimer = setTimeout(() => bear.classList.remove('is-running'), 890);
      }
    }

    document.querySelectorAll('.river-stop-dot').forEach((dot, i) => {
      dot.classList.toggle('is-current', i === idx);
    });

    if (!REDUCED_MOTION) {
      startSnowCanvas(animateRun ? 18 : 10);
    }
  }

  function startSnowCanvas(burstCount) {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    for (let i = 0; i < burstCount; i++) {
      flakes.push({
        x: Math.random() * rect.width,
        y: Math.random() * (burstCount > 12 ? 32 : rect.height) - 10,
        vx: (lastDir < 0 ? 0.45 : -0.45) + (Math.random() - 0.5) * 0.4,
        vy: 0.45 + Math.random() * 0.75,
        r: 1.5 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.4
      });
    }
    if (flakes.length > 48) flakes = flakes.slice(-48);

    if (snowAnimId) cancelAnimationFrame(snowAnimId);
    function tick() {
      const c = document.getElementById('snow-canvas');
      if (!c) {
        snowAnimId = null;
        return;
      }
      ctx.clearRect(0, 0, rect.width, rect.height);
      for (let i = flakes.length - 1; i >= 0; i--) {
        const f = flakes[i];
        f.phase += 0.035;
        f.x += f.vx + Math.sin(f.phase) * 0.25;
        f.y += f.vy;
        if (f.y > rect.height + 6 || f.x < -10 || f.x > rect.width + 10) {
          flakes.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(f.alpha * 0.92).toFixed(2)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(145, 165, 185, ${(f.alpha * 0.35).toFixed(2)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      // Continuous soft winter snow
      if (flakes.length < 18 && Math.random() < 0.14) {
        flakes.push({
          x: Math.random() * rect.width,
          y: -6,
          vx: -0.2 + (Math.random() - 0.5) * 0.3,
          vy: 0.35 + Math.random() * 0.45,
          r: 1.4 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.5 + Math.random() * 0.4
        });
      }
      snowAnimId = requestAnimationFrame(tick);
    }
    snowAnimId = requestAnimationFrame(tick);
  }

  function renderFull() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === state.activeTab);
    });

    const root = document.getElementById('app-root');
    if (state.activeTab === 'itinerary') {
      root.innerHTML = buildItineraryShell();
      renderDayContent(false);
      initSnowStage(getDayIndex(state.activeDay), false);
    } else {
      if (snowAnimId) {
        cancelAnimationFrame(snowAnimId);
        snowAnimId = null;
      }
      if (state.activeTab === 'passes') {
        root.innerHTML = renderPasses();
      } else if (state.activeTab === 'dining') {
        root.innerHTML = renderDining();
      } else if (state.activeTab === 'prep') {
        root.innerHTML = renderPrep();
      }
    }
    bindGlobalViewEvents();
  }

  function buildItineraryShell() {
    const stripHtml = DATA.days.map((d) => `
      <button type="button" class="day-btn ${d.id === state.activeDay ? 'is-active' : ''}" data-day="${d.id}">
        <span class="d-date">${esc(d.date)}</span>
        <span class="d-wk">${esc(d.weekday)}</span>
      </button>
    `).join('');

    const stopsHtml = DATA.days.map((d) => `
      <span class="river-stop-dot ${d.id === state.activeDay ? 'is-current' : ''}">${esc(d.riverStop)}</span>
    `).join('');

    return `
      <div class="day-strip" role="tablist" aria-label="選擇旅遊日期">
        <div class="day-strip-inner">${stripHtml}</div>
      </div>
      <div class="snow-stage" id="snow-stage" aria-hidden="true">
        <div class="snow-bg" id="snow-bg"></div>
        <div class="snow-track"></div>
        <div class="bear-wrap" id="bear-wrap">
          <div class="bear-shadow"></div>
          <div class="bear-sprite"></div>
        </div>
        <canvas class="snow-canvas" id="snow-canvas"></canvas>
        <div class="river-stops">${stopsHtml}</div>
      </div>
      <div id="day-content-mount"></div>
    `;
  }

  function renderDayContent(animateTransition) {
    const mount = document.getElementById('day-content-mount');
    if (!mount) return;
    const day = DATA.days.find((d) => d.id === state.activeDay) || DATA.days[0];

    const itemsHtml = day.items.map((rawItem) => {
      const item = getResolvedItem(rawItem);
      const isOpen = !!state.openItems[item.id];
      const tagsHtml = (item.tags || []).map((t) => {
        const isAccent = ['已訂位', '已預約', '已購票', '快速通關', '關鍵動線', '關鍵換票', '建議改訂', '周遊券 1/3', '周遊券 2/3', '周遊券 3/3', '現金', '無現金新制', '關鍵轉乘', '限定光雕', '17:00 關門'].includes(t);
        return `<span class="tag ${isAccent ? 'tag--accent' : ''}">${esc(t)}</span>`;
      }).join('');

      const galleryBtn = item.gallery && item.gallery.length
        ? `<button type="button" class="btn btn--primary" data-gallery="${item.id}">${iconSvg('photo')}<span>檢視轉乘實景圖（${item.gallery.length} 張）</span></button>`
        : '';

      const copyAddrBtn = item.jpAddress
        ? `<button type="button" class="btn" data-copy="${esc(item.jpAddress)}" data-copy-label="日文地址">${iconSvg('copy')}<span>複製日文地址</span></button>`
        : '';

      const mapBtn = item.mapQuery
        ? `<a class="btn ${galleryBtn ? '' : 'btn--primary'}" href="${mapUrl(item.mapQuery)}" target="_blank" rel="noopener">${iconSvg('pin')}<span>開啟地圖</span></a>`
        : '';

      const thumbHtml = item.photo
        ? `<img class="item-thumb" src="${esc(item.photo)}" alt="" loading="lazy" />`
        : '<span></span>';

      return `
        <li class="timeline-item ${isOpen ? 'is-open' : ''}" data-item-id="${item.id}">
          <button type="button" class="item-trigger" data-toggle="${item.id}" aria-expanded="${isOpen}">
            <div class="item-time">${esc(item.time)}</div>
            <div class="item-main">
              <h3 class="item-title">${esc(item.title)}</h3>
              <div class="tag-row">${tagsHtml}</div>
              <p class="item-brief">${esc(item.brief)}</p>
            </div>
            ${thumbHtml}
            ${iconSvg('chevron')}
          </button>
          <div class="item-drawer">
            ${item.photo ? `<div class="drawer-photo-wrap" data-single-photo="${esc(item.photo)}" data-single-cap="${esc(item.title)}"><img class="drawer-photo" src="${esc(item.photo)}" alt="${esc(item.title)}" loading="lazy" /></div>` : ''}
            <p class="drawer-details">${esc(item.details)}</p>
            ${item.jpAddress ? `<div class="drawer-address">${esc(item.jpAddress)}</div>` : ''}
            <div class="btn-row">
              ${galleryBtn}
              ${mapBtn}
              ${copyAddrBtn}
            </div>
          </div>
        </li>
      `;
    }).join('');

    let flexHtml = '';
    if (day.flexOptions && day.flexOptions.length) {
      const cards = day.flexOptions.map((fx) => {
        const pinned = !!state.flexPinned[fx.id];
        return `
          <article class="flex-card ${pinned ? 'is-pinned' : ''}">
            ${fx.photo ? `<div class="flex-photo-wrap" data-single-photo="${esc(fx.photo)}" data-single-cap="${esc(fx.title)}"><img src="${esc(fx.photo)}" alt="${esc(fx.title)}" loading="lazy" /></div>` : ''}
            <div class="flex-slot">${esc(fx.slot)}</div>
            <h4 class="flex-title">${esc(fx.title)}</h4>
            <p class="flex-hours">${esc(fx.hours)}</p>
            <p class="flex-desc">${esc(fx.desc)}</p>
            <div class="btn-row">
              <button type="button" class="btn ${pinned ? 'btn--primary' : ''}" data-pin-flex="${fx.id}">
                <span>${pinned ? '已標記為今日優先備案' : '加入今日優先備案'}</span>
              </button>
              <a class="btn" href="${mapUrl(fx.mapQuery)}" target="_blank" rel="noopener">${iconSvg('pin')}<span>開啟地圖</span></a>
            </div>
          </article>
        `;
      }).join('');

      flexHtml = `
        <section class="flex-section">
          <h3 class="section-heading">當日機動彈性備案</h3>
          <p class="section-sub">順路且免費入場，當日可依體力與時間自由開關，不影響主線行程。</p>
          ${cards}
        </section>
      `;
    }

    const animClass = animateTransition ? (lastDir < 0 ? 'day-content-stage enter-left' : 'day-content-stage') : '';
    const usjMapHtml = day.usjMap ? renderUsjMapCard(day.usjMap) : '';

    mount.innerHTML = `
      <div class="view-pad ${animClass}">
        <section class="day-hero">
          <p class="kicker">${esc(day.dayNum)} ｜ ${esc(day.date)}（${esc(day.weekday)}）</p>
          <h2>${esc(day.area)}</h2>
          <p class="day-weather">${esc(day.weather)}</p>
          ${day.coverPhoto ? `<div class="hero-cover-frame" data-single-photo="${esc(day.coverPhoto)}" data-single-cap="${esc(day.dayNum + ' ' + day.area)}"><img src="${esc(day.coverPhoto)}" alt="${esc(day.area)}" /></div>` : ''}
          <p class="day-summary">${esc(day.summary)}</p>
        </section>
        ${usjMapHtml}
        <ul class="timeline">${itemsHtml}</ul>
        ${flexHtml}
      </div>
    `;

    bindDayContentEvents();
  }

  function renderUsjMapCard(mapData) {
    const modeCfg = mapData.modes[usjMapMode] || mapData.modes.official;
    const stops = mapData.stops;
    const cur = stops[usjActiveStop] || stops[0];

    const phaseBtns = mapData.phases.map((p) => `
      <button type="button" class="usj-phase-btn ${usjActivePhase === p.id ? 'is-active' : ''}" data-usj-phase="${p.id}">
        ${esc(p.label)}
      </button>
    `).join('');

    const pathLines = stops.map((s, idx) => {
      const geo = s[usjMapMode] || s.official;
      if (!geo || !geo.pathFromPrev) return '';
      const phaseMatch = usjActivePhase === 'all' || s.phase === usjActivePhase;
      const isReached = idx <= usjActiveStop && !usjShowAltInfo;
      if (isReached && phaseMatch) {
        return `<polyline class="usj-path-active-bg" points="${geo.pathFromPrev}" /><polyline class="usj-path-active" points="${geo.pathFromPrev}" />`;
      }
      if (!phaseMatch) return '';
      return `<polyline class="usj-path-base" points="${geo.pathFromPrev}" /><polyline class="usj-path-ink" points="${geo.pathFromPrev}" />`;
    }).join('');

    const pinsHtml = stops.map((s, idx) => {
      const geo = s[usjMapMode] || s.official;
      const isAct = idx === usjActiveStop && !usjShowAltInfo;
      const isVisited = idx < usjActiveStop && !usjShowAltInfo;
      const isDim = usjActivePhase !== 'all' && s.phase !== usjActivePhase;
      const labelPosStyle = geo.x > 70 ? 'left:auto; right:-6px; transform:none;' : (geo.x < 28 ? 'left:-6px; transform:none;' : '');
      return `
        <button type="button"
          class="usj-pin ${isAct ? 'is-active' : ''} ${isVisited ? 'is-visited' : ''} ${isDim ? 'is-dim' : ''}"
          style="left:${geo.x}%; top:${geo.y}%;"
          data-usj-stop="${idx}"
          aria-label="關卡 ${s.code} ${esc(s.name)}">
          ${s.code}
          ${isAct ? `<span class="usj-pin-label" style="${labelPosStyle}">${esc(s.name.split('（')[0].split('：')[0])}</span>` : ''}
        </button>
      `;
    }).join('');

    const alt = modeCfg.altSpot;
    const altPin = alt ? `
      <button type="button"
        class="usj-pin-alt"
        style="left:${alt.x}%; top:${alt.y}%; ${usjShowAltInfo ? 'background:#C82E1E; border-color:#FFE46B; transform:translate(-50%,-50%) scale(1.2); z-index:6;' : ''}"
        data-usj-alt="1"
        aria-label="${esc(alt.label)}">
        B
        ${usjShowAltInfo ? `<span class="usj-pin-label" style="left:-6px; transform:none;">加州糖果換手環點</span>` : ''}
      </button>
    ` : '';

    const panelContent = usjShowAltInfo
      ? `
        <div class="usj-stage-meta">
          <span class="usj-stage-code">備選兌換點 B</span>
          <span class="tag tag--accent">好萊塢主街・開園即營業</span>
        </div>
        <h4 class="usj-stage-name">加州糖果餅乾店（California Confectionery）</h4>
        <p class="usj-stage-action">若 KKday 能量手環兌換券限定「園區外」兌換，請於此店（入園右前方）換領。建議早鳥先衝任天堂免排隊，待 12:15 吃完奇諾比奧出區後再順路回來 2 分鐘秒換；若開園當下經過完全無人排隊，也可順手 30 秒速換帶進任天堂。</p>
      `
      : `
        <div class="usj-stage-meta">
          <span class="usj-stage-code">STAGE ${esc(cur.code)} / 07</span>
          <span>${esc(cur.time)}</span>
          <span class="tag tag--accent">${esc(cur.tag)}</span>
        </div>
        <h4 class="usj-stage-name">${esc(cur.name)}</h4>
        <p class="usj-stage-action">${esc(cur.action)}</p>
      `;

    return `
      <section class="usj-map-card" id="usj-map-card" aria-label="USJ 互動路線地圖">
        <div class="usj-map-head">
          <div class="usj-map-title-row">
            <h3 class="usj-map-title">USJ 全日互動攻略地圖</h3>
            <div class="usj-mode-switch" role="group" aria-label="切換地圖樣式">
              <button type="button" class="usj-mode-btn ${usjMapMode === 'official' ? 'is-active' : ''}" data-usj-mode="official">官方真實地圖</button>
              <button type="button" class="usj-mode-btn ${usjMapMode === 'pixel' ? 'is-active' : ''}" data-usj-mode="pixel">16-bit 像素版</button>
            </div>
          </div>
          <div class="usj-phase-bar">${phaseBtns}</div>
        </div>
        <div class="usj-map-stage" style="aspect-ratio:${modeCfg.aspect}; background:${usjMapMode === 'official' ? '#3F6347' : '#4AA3DF'};">
          <img class="usj-map-bg" src="./${esc(modeCfg.image)}" alt="USJ ${esc(modeCfg.label)}" />
          <svg class="usj-path-svg" viewBox="0 0 100 100" preserveAspectRatio="none">${pathLines}</svg>
          ${pinsHtml}
          ${altPin}
        </div>
        <div class="usj-stage-panel">
          ${panelContent}
          <div class="usj-stage-controls">
            <button type="button" class="btn" data-usj-step="-1" ${!usjShowAltInfo && usjActiveStop === 0 ? 'disabled style="opacity:0.45;"' : ''}>上一站</button>
            <button type="button" class="btn btn--primary" data-usj-step="1">${!usjShowAltInfo && usjActiveStop === stops.length - 1 ? '回到起點 01' : '下一站'}</button>
            <button type="button" class="btn btn-zoom" data-single-photo="./${esc(mapData.nintendoZoomImg)}" data-single-cap="超級任天堂世界 ＋ 咚奇剛國度官方特寫圖">${iconSvg('photo')}<span>任天堂區內放大圖</span></button>
          </div>
        </div>
      </section>
    `;
  }

  function switchDay(newDayId) {
    if (newDayId === state.activeDay) return;
    const oldIdx = getDayIndex(state.activeDay);
    const newIdx = getDayIndex(newDayId);
    lastDir = newIdx >= oldIdx ? 1 : -1;
    state.activeDay = newDayId;
    saveState();

    document.querySelectorAll('.day-btn').forEach((b) => {
      const isAct = b.dataset.day === newDayId;
      b.classList.toggle('is-active', isAct);
      if (isAct && b.scrollIntoView) {
        b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    initSnowStage(newIdx, true);
    renderDayContent(true);
  }

  function renderPasses() {
    const flightsHtml = DATA.flights.map((f) => `
      <div class="flight-row">
        <div class="flight-top">
          <span class="flight-code">${esc(f.dir)}｜${esc(f.airline)} ${esc(f.code)}</span>
          <span class="tag">${esc(f.date)}</span>
        </div>
        <p class="flight-route">${esc(f.depTime)} ${esc(f.depAirport)} -> ${esc(f.arrTime)} ${esc(f.arrAirport)}</p>
        <p class="flight-note">${esc(f.note)}</p>
      </div>
    `).join('');

    const taxiBtns = DATA.taxiCards.map((c) => `
      <button type="button" class="btn" data-taxi="${c.id}">${iconSvg('taxi')}<span>司機字卡：${esc(c.label)}</span></button>
    `).join('');

    const joyCount = DATA.joyPass.items.filter((i) => state.joyUsed[i.id]).length;
    const joyItemsHtml = DATA.joyPass.items.map((item) => {
      const used = !!state.joyUsed[item.id];
      return `
        <label class="check-item ${used ? 'is-done' : ''}">
          <input type="checkbox" class="check-box" data-joy="${item.id}" ${used ? 'checked' : ''} />
          <div class="check-content">
            <div class="check-meta">${esc(item.order)} ｜ ${esc(item.date)} ｜ ${esc(item.price)}</div>
            <div class="check-title">${esc(item.name)}</div>
            <p class="check-desc">${esc(item.exchange)}</p>
            <a class="btn" href="${mapUrl(item.mapQuery)}" target="_blank" rel="noopener">${iconSvg('pin')}<span>兌換地點導航</span></a>
          </div>
        </label>
      `;
    }).join('');

    const bookingsHtml = DATA.bookings.map((b) => {
      const isHighlight = ['需留意', '建議改訂', '建議訂位', '已訂雙時段'].includes(b.status);
      return `
        <div class="booking-row">
          <div class="bk-date">${esc(b.date)}</div>
          <div>
            <div class="bk-title">${esc(b.title)}</div>
            <p class="bk-detail">${esc(b.detail)}</p>
          </div>
          <span class="tag ${isHighlight ? 'tag--accent' : ''}">${esc(b.status)}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="view-pad">
        <section class="block">
          <p class="kicker">ACCOMMODATION & TAXI</p>
          <h2 class="section-heading">${esc(DATA.stay.name)}</h2>
          <p class="section-sub">${esc(DATA.stay.jpAddress)}</p>
          <ul style="margin:0 0 14px; padding-left:18px; font-size:14px; color:var(--ink);">
            ${DATA.stay.stations.map((s) => `<li>${esc(s)}</li>`).join('')}
          </ul>
          <div class="btn-row" style="margin-bottom:10px;">
            <a class="btn btn--primary" href="${mapUrl(DATA.stay.mapQuery)}" target="_blank" rel="noopener">${iconSvg('pin')}<span>住宿導航</span></a>
            <button type="button" class="btn" data-copy="${esc(DATA.stay.jpAddress)}" data-copy-label="住宿日文地址">${iconSvg('copy')}<span>複製地址</span></button>
          </div>
          <div class="btn-row">${taxiBtns}</div>
        </section>

        <section class="block">
          <p class="kicker">HAVE FUN IN KANSAI PASS</p>
          <h2 class="section-heading">${esc(DATA.joyPass.name)}</h2>
          <p class="section-sub">${esc(DATA.joyPass.rule)}（目前核銷：${joyCount} / 3）</p>
          ${joyItemsHtml}
        </section>

        <section class="block">
          <p class="kicker">FLIGHTS</p>
          <h2 class="section-heading">去回程航班資訊</h2>
          ${flightsHtml}
        </section>

        <section class="block">
          <p class="kicker">RESERVATIONS</p>
          <h2 class="section-heading">預約與票券總表</h2>
          ${bookingsHtml}
        </section>
      </div>
    `;
  }

  function renderDining() {
    const meals = [];
    DATA.days.forEach((day) => {
      day.items.forEach((raw) => {
        if (raw.isMeal) {
          meals.push({ day, item: getResolvedItem(raw), isEdited: !!state.mealOverrides[raw.id] });
        }
      });
    });

    const cardsHtml = meals.map(({ item, isEdited }) => `
      <article class="meal-card" data-meal-card="${item.id}">
        <div class="meal-head">
          <span class="meal-slot">${esc(item.mealSlot)} ｜ ${esc(item.time)}</span>
          ${isEdited ? '<span class="tag tag--accent">已於手機自訂</span>' : ''}
        </div>
        <div class="meal-grid ${item.photo ? '' : 'no-photo'}">
          ${item.photo ? `<img class="meal-photo" src="${esc(item.photo)}" alt="${esc(item.title)}" data-single-photo="${esc(item.photo)}" data-single-cap="${esc(item.title)}" loading="lazy" />` : ''}
          <div>
            <h3 class="item-title">${esc(item.title)}</h3>
            <p class="item-brief">${esc(item.brief)}</p>
          </div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn" data-edit-meal="${item.id}">編輯／替換此餐</button>
          <a class="btn" href="${mapUrl(item.mapQuery)}" target="_blank" rel="noopener">${iconSvg('pin')}<span>地圖</span></a>
        </div>
        <div class="edit-slot" id="edit-slot-${item.id}"></div>
      </article>
    `).join('');

    return `
      <div class="view-pad">
        <section class="day-hero">
          <p class="kicker">DINING SCHEDULE</p>
          <h2>六日正餐清單與即時替換</h2>
          <p class="day-summary">若旅途中臨時更換餐廳（例如 12/12 梅田午餐路上新發現的好店），可直接點擊下方編輯，修改內容會自動儲存在手機本機並同步顯示於行程頁。</p>
        </section>
        ${cardsHtml}
        <div style="margin-top:24px;">
          <button type="button" class="btn btn--subtle" id="reset-meals-btn">還原所有餐飲為預設企劃內容</button>
        </div>
      </div>
    `;
  }

  function renderPrep() {
    const total = DATA.checklist.length;
    const done = DATA.checklist.filter((c) => state.checklistDone[c.id]).length;
    const pct = Math.round((done / total) * 100);

    const groups = [...new Set(DATA.checklist.map((c) => c.group))];
    const groupsHtml = groups.map((g) => {
      const rows = DATA.checklist.filter((c) => c.group === g).map((c) => {
        const checked = !!state.checklistDone[c.id];
        return `
          <label class="check-item ${checked ? 'is-done' : ''}">
            <input type="checkbox" class="check-box" data-check="${c.id}" ${checked ? 'checked' : ''} />
            <div class="check-content">
              <div class="check-title" style="font-size:15px; font-weight:500;">${esc(c.text)}</div>
            </div>
          </label>
        `;
      }).join('');
      return `
        <section class="block">
          <h3 class="section-heading" style="font-size:17px;">${esc(g)}</h3>
          ${rows}
        </section>
      `;
    }).join('');

    return `
      <div class="view-pad">
        <section class="day-hero">
          <p class="kicker">PRE-DEPARTURE CHECKLIST</p>
          <h2>行前檢核與氣候提醒</h2>
          <p class="day-summary">${esc(DATA.meta.seasonNote)}</p>
          <div class="progress-wrap">
            <div class="progress-label">完成進度：${done} / ${total}（${pct}%）</div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </section>
        ${groupsHtml}
      </div>
    `;
  }

  function openGallery(itemId) {
    let target = null;
    DATA.days.forEach((d) => d.items.forEach((i) => { if (i.id === itemId) target = i; }));
    if (!target || !target.gallery) return;
    galleryList = target.gallery;
    galleryIndex = 0;
    updateLightbox();
    document.getElementById('lightbox-modal').classList.add('is-open');
  }

  function openSinglePhoto(src, caption) {
    galleryList = [{ src, caption }];
    galleryIndex = 0;
    updateLightbox();
    document.getElementById('lightbox-modal').classList.add('is-open');
  }

  function updateLightbox() {
    const cur = galleryList[galleryIndex];
    if (!cur) return;
    document.getElementById('lightbox-img').src = cur.src;
    document.getElementById('lightbox-img').alt = cur.caption;
    document.getElementById('lightbox-cap').textContent = cur.caption;
    document.getElementById('lightbox-counter').textContent = galleryList.length > 1
      ? `${galleryIndex + 1} / ${galleryList.length}`
      : '高解析度實景檢視';
    document.getElementById('lightbox-nav').style.display = galleryList.length > 1 ? 'flex' : 'none';
  }

  function openTaxiCard(cardId) {
    const card = DATA.taxiCards.find((c) => c.id === cardId);
    if (!card) return;
    document.getElementById('taxi-title').textContent = card.jpTitle;
    document.getElementById('taxi-addr').textContent = card.jpAddress;
    document.getElementById('taxi-note').textContent = card.note;
    document.getElementById('taxi-modal').classList.add('is-open');
  }

  function bindDayContentEvents() {
    const mount = document.getElementById('day-content-mount');
    if (!mount) return;

    mount.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggle;
        state.openItems[id] = !state.openItems[id];
        saveState();
        const li = btn.closest('.timeline-item');
        li.classList.toggle('is-open', state.openItems[id]);
        btn.setAttribute('aria-expanded', String(!!state.openItems[id]));
      });
    });

    mount.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.copyLabel));
    });

    mount.querySelectorAll('[data-gallery]').forEach((btn) => {
      btn.addEventListener('click', () => openGallery(btn.dataset.gallery));
    });

    mount.querySelectorAll('[data-single-photo]').forEach((el) => {
      if (el.closest('#usj-map-card')) return;
      el.addEventListener('click', () => openSinglePhoto(el.dataset.singlePhoto, el.dataset.singleCap));
    });

    mount.querySelectorAll('[data-pin-flex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.pinFlex;
        state.flexPinned[id] = !state.flexPinned[id];
        saveState();
        renderDayContent(false);
        showToast(state.flexPinned[id] ? '已標記為今日優先備案' : '已取消標記');
      });
    });

    bindUsjMapEvents(mount.querySelector('#usj-map-card'));
  }

  function bindUsjMapEvents(cardEl) {
    if (!cardEl) return;

    cardEl.querySelectorAll('[data-usj-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        usjMapMode = btn.dataset.usjMode;
        updateUsjMapOnly();
      });
    });

    cardEl.querySelectorAll('[data-usj-stop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        usjShowAltInfo = false;
        usjActiveStop = Number(btn.dataset.usjStop);
        updateUsjMapOnly();
      });
    });

    const altBtn = cardEl.querySelector('[data-usj-alt]');
    if (altBtn) {
      altBtn.addEventListener('click', () => {
        usjShowAltInfo = !usjShowAltInfo;
        updateUsjMapOnly();
      });
    }

    cardEl.querySelectorAll('[data-usj-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        usjShowAltInfo = false;
        usjActivePhase = btn.dataset.usjPhase;
        const day = DATA.days.find((d) => d.id === state.activeDay);
        if (day && day.usjMap && usjActivePhase !== 'all') {
          const firstIdx = day.usjMap.stops.findIndex((s) => s.phase === usjActivePhase);
          if (firstIdx >= 0) usjActiveStop = firstIdx;
        }
        updateUsjMapOnly();
      });
    });

    cardEl.querySelectorAll('[data-usj-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const day = DATA.days.find((d) => d.id === state.activeDay);
        if (!day || !day.usjMap) return;
        const delta = Number(btn.dataset.usjStep);
        if (usjShowAltInfo) {
          usjShowAltInfo = false;
        } else {
          const total = day.usjMap.stops.length;
          usjActiveStop = (usjActiveStop + delta + total) % total;
        }
        updateUsjMapOnly();
      });
    });

    cardEl.querySelectorAll('[data-single-photo]').forEach((el) => {
      el.addEventListener('click', () => openSinglePhoto(el.dataset.singlePhoto, el.dataset.singleCap));
    });
  }

  function updateUsjMapOnly() {
    const day = DATA.days.find((d) => d.id === state.activeDay);
    const oldCard = document.getElementById('usj-map-card');
    if (!day || !day.usjMap || !oldCard) return;
    const temp = document.createElement('div');
    temp.innerHTML = renderUsjMapCard(day.usjMap).trim();
    const newCard = temp.firstElementChild;
    oldCard.replaceWith(newCard);
    bindUsjMapEvents(newCard);
  }

  function bindGlobalViewEvents() {
    document.querySelectorAll('.day-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchDay(btn.dataset.day));
    });

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      if (btn.closest('#day-content-mount')) return;
      btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.copyLabel));
    });

    document.querySelectorAll('[data-single-photo]').forEach((el) => {
      if (el.closest('#day-content-mount')) return;
      el.addEventListener('click', () => openSinglePhoto(el.dataset.singlePhoto, el.dataset.singleCap));
    });

    document.querySelectorAll('[data-taxi]').forEach((btn) => {
      btn.addEventListener('click', () => openTaxiCard(btn.dataset.taxi));
    });

    document.querySelectorAll('[data-joy]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.joyUsed[cb.dataset.joy] = cb.checked;
        saveState();
        renderFull();
      });
    });

    document.querySelectorAll('[data-check]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.checklistDone[cb.dataset.check] = cb.checked;
        saveState();
        renderFull();
      });
    });

    document.querySelectorAll('[data-edit-meal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.editMeal;
        const slot = document.getElementById('edit-slot-' + id);
        if (slot.innerHTML.trim()) {
          slot.innerHTML = '';
          return;
        }
        let rawItem = null;
        DATA.days.forEach((d) => d.items.forEach((i) => { if (i.id === id) rawItem = i; }));
        if (!rawItem) return;
        const cur = getResolvedItem(rawItem);
        slot.innerHTML = `
          <form class="edit-form" data-save-meal="${id}">
            <label>時段
              <input type="text" name="time" value="${esc(cur.time)}" required />
            </label>
            <label>餐廳名稱
              <input type="text" name="title" value="${esc(cur.title)}" required />
            </label>
            <label>摘要備註（會同步顯示於行程時間軸）
              <textarea name="brief">${esc(cur.brief)}</textarea>
            </label>
            <div class="btn-row">
              <button type="submit" class="btn btn--primary">儲存變更</button>
              <button type="button" class="btn" data-cancel-edit="${id}">取消</button>
            </div>
          </form>
        `;
        slot.querySelector('[data-cancel-edit]').addEventListener('click', () => { slot.innerHTML = ''; });
        slot.querySelector('form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.mealOverrides[id] = {
            time: String(fd.get('time') || '').trim(),
            title: String(fd.get('title') || '').trim(),
            brief: String(fd.get('brief') || '').trim()
          };
          saveState();
          renderFull();
          showToast('已更新並同步至行程表');
        });
      });
    });

    const resetBtn = document.getElementById('reset-meals-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (Object.keys(state.mealOverrides).length === 0) {
          showToast('目前皆為預設內容');
          return;
        }
        state.mealOverrides = {};
        saveState();
        renderFull();
        showToast('已還原所有餐飲為預設內容');
      });
    }
  }

  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      saveState();
      renderFull();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });

  document.getElementById('lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox-modal').classList.remove('is-open');
  });
  document.getElementById('lightbox-prev').addEventListener('click', () => {
    galleryIndex = (galleryIndex - 1 + galleryList.length) % galleryList.length;
    updateLightbox();
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    galleryIndex = (galleryIndex + 1) % galleryList.length;
    updateLightbox();
  });
  document.getElementById('taxi-close').addEventListener('click', () => {
    document.getElementById('taxi-modal').classList.remove('is-open');
  });

  // Mobile swipe left/right to switch days smoothly
  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeStartTime = 0;
  let swipeTracking = false;

  const appRootEl = document.getElementById('app-root');
  appRootEl.addEventListener('touchstart', (e) => {
    if (state.activeTab !== 'itinerary') return;
    if (e.touches.length !== 1) return;
    if (e.target.closest('.day-strip') || e.target.closest('.usj-map-card') || e.target.closest('input, textarea')) return;
    if (document.querySelector('.modal.is-open')) return;
    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;
    swipeStartTime = Date.now();
    swipeTracking = true;
  }, { passive: true });

  appRootEl.addEventListener('touchend', (e) => {
    if (!swipeTracking) return;
    swipeTracking = false;
    if (!e.changedTouches || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    const dy = e.changedTouches[0].clientY - swipeStartY;
    const dt = Date.now() - swipeStartTime;
    if (dt < 650 && Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      const curIdx = getDayIndex(state.activeDay);
      if (dx < 0 && curIdx < DATA.days.length - 1) {
        switchDay(DATA.days[curIdx + 1].id);
      } else if (dx > 0 && curIdx > 0) {
        switchDay(DATA.days[curIdx - 1].id);
      }
    }
  }, { passive: true });

  // Register Service Worker when served over http(s)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Optional deep-link via URL hash (#day2 etc.)
  const hashDay = location.hash.replace('#', '');
  if (hashDay && DATA.days.some((d) => d.id === hashDay)) {
    state.activeTab = 'itinerary';
    state.activeDay = hashDay;
  }

  renderFull();
})();
