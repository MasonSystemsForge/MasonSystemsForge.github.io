/* THE TAJI DECK — hero reel, deal, light, flip, lock, codes, schedule, viewer. */
(function () {
  const C = window.TAJI_DECK, T = window.TajiCards, esc = T.esc;
  const $ = s => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const today = params.get('today') ? new Date(params.get('today') + 'T12:00:00') : new Date();
  const previewAll = C.previewAll || params.get('preview') === 'all';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* remembered per visitor (this browser only) */
  const KEY = 'tajiDeck.v1';
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  state.flipped = state.flipped || []; state.unlocked = state.unlocked || [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  const released = c => previewAll || (c.drops && today >= new Date(c.drops + 'T00:00:00'));
  const dateOf = iso => new Date(iso + 'T12:00:00');
  const fmtDrop = iso => { const d = dateOf(iso); return { day: d.getDate(), mon: d.toLocaleString('en-GB', { month: 'short' }).toUpperCase(), yr: d.getFullYear() }; };
  const fmtLong = iso => dateOf(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  const LAY = [[-2.2, 0, 6], [1.4, 4, -4], [-0.8, -3, 10], [2.6, 2, -2], [1.1, -2, 4], [-2.8, 3, -6], [0.6, -4, 8], [-1.6, 2, 2]];

  T.injectSprite();
  $('#year').textContent = new Date().getFullYear();
  if (C.links && C.links.youtubeChannel) $('#foot').insertAdjacentHTML('beforeend', ` · <a href="${esc(C.links.youtubeChannel)}" rel="noopener" target="_blank">YouTube</a>`);

  const out = C.cards.filter(released);
  const next = C.cards.filter(c => !released(c)).sort((a, b) => a.drops < b.drops ? -1 : 1)[0];

  /* ---------- top bar goes solid once you leave the hero ---------- */
  const bar = $('#bar');
  const onScroll = () => bar.classList.toggle('solid', scrollY > innerHeight * .6);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- hero reel: real frames from the films ---------- */
  const reelCards = (C.heroOrder || C.cards.map(c => c.id)).map(id => C.cards.find(c => c.id === id)).filter(c => c && c.still);
  const reel = $('#reel'), ticks = $('#ticks');
  reelCards.forEach((c, i) => {
    reel.insertAdjacentHTML('beforeend', `<img src="${esc(c.still)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`);
    ticks.insertAdjacentHTML('beforeend', '<i></i>');
  });
  let ri = 0;
  function showReel(i) {
    const imgs = reel.querySelectorAll('img'), ts = ticks.querySelectorAll('i');
    imgs.forEach((im, k) => im.classList.toggle('on', k === i));
    ts.forEach((t, k) => t.classList.toggle('on', k === i));
    const c = reelCards[i];
    $('#nowLabel').textContent = released(c) ? `${c.number} · out now` : `${c.number} · drops ${fmtLong(c.drops)}`;
    $('#nowTitle').textContent = c.name;
    $('#nowSong').textContent = c.song;
  }
  if (reelCards.length) {
    showReel(0);
    if (!reduced) setInterval(() => { ri = (ri + 1) % reelCards.length; showReel(ri); }, 6000);
  }

  /* ---------- cards ---------- */
  function cardEl(card, i, opts = {}) {
    const isOpen = opts.sealed ? false : released(card);
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'card' + (opts.sealed ? ' sealed' : isOpen ? '' : ' locked');
    el.dataset.id = card.id;
    const [rot, dx, dy] = LAY[i % LAY.length];
    el.style.cssText = `--rot:${rot}deg;--dx:${dx}px;--dy:${dy}px;--ink:${card.ink || '#1d1714'}`;
    let stamp = '';
    if (opts.sealed) stamp = `<small>sealed</small><b>?</b><small>find the code</small>`;
    else if (!isOpen && card.drops) { const f = fmtDrop(card.drops); stamp = `<small>${esc(card.number)} · drops</small><b>${f.day} ${f.mon}</b><small>${f.yr}</small>`; }
    el.innerHTML = `
      <span class="shadow"></span>
      <span class="tilt"><span class="inner">
        <span class="face back">${T.backInner(stamp)}</span>
        <span class="face front">${T.frontInner(card)}</span>
      </span></span>`;
    if (card.name.length > 12) el.querySelector('.name').classList.add('long');
    if (opts.sealed) el.setAttribute('aria-label', 'Sealed card. Find a code in the videos to open it.');
    else if (!isOpen) el.setAttribute('aria-label', `${card.name}, ${card.song}. Drops ${fmtLong(card.drops)}.`);
    else el.setAttribute('aria-label', `${card.name}, ${card.song}. Play.`);
    if (isOpen && (state.flipped.includes(card.id) || params.get('faces') === 'up')) el.classList.add('flipped');
    el.addEventListener('click', () => onCard(el, card, opts));
    return el;
  }

  function flip(el, card, then) {
    el.classList.add('flipped', 'flipping');
    if (!state.flipped.includes(card.id)) { state.flipped.push(card.id); save(); }
    setTimeout(() => { el.classList.remove('flipping'); then && then(); }, 1150);
  }

  function onCard(el, card, opts) {
    if (opts.sealed) { shake(el); toast('Sealed. Its code is hidden in one of the films.'); return; }
    if (!released(card)) { shake(el); toast(`${card.name} drops ${fmtLong(card.drops)}.`); return; }
    if (el.classList.contains('flipped')) openViewer(card);
    else flip(el, card, () => openViewer(card));
  }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------- deal the hand ---------- */
  const spread = $('#spread');
  C.cards.forEach((c, i) => spread.appendChild(cardEl(c, i)));
  $('#deckMeta').innerHTML = `${out.length} of ${C.cards.length} out` + (next ? `<br>next: ${esc(next.number)} · ${fmtLong(next.drops)}` : '');

  /* released cards turn themselves over the first time the hand comes into view */
  const autoFlip = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return;
    autoFlip.disconnect();
    spread.querySelectorAll('.card:not(.locked):not(.flipped)').forEach((el, k) => {
      const card = C.cards.find(c => c.id === el.dataset.id);
      setTimeout(() => flip(el, card), 500 + k * 380);
    });
  }, { threshold: .35 });
  autoFlip.observe(spread);

  /* ---------- now showing: the newest released film ---------- */
  const latest = out.slice().sort((a, b) => a.drops < b.drops ? 1 : -1)[0];
  const feature = $('#feature');
  if (latest && latest.still) {
    feature.innerHTML = `
      <img src="${esc(latest.still)}" alt="" loading="lazy">
      <div class="fc rv">
        <div><span class="mono">Now showing · card ${esc(latest.number)}</span>
          <h3>${esc(latest.name.replace(/^THE /, 'The ').replace(/\B\w+/g, w => w.toLowerCase()))}</h3>
          <span class="fs">${esc(latest.song)}</span></div>
        <span class="play" aria-hidden="true"></span>
      </div>`;
    feature.setAttribute('role', 'button'); feature.tabIndex = 0;
    feature.setAttribute('aria-label', `Play ${latest.song}`);
    const go = () => openViewer(latest);
    feature.addEventListener('click', go);
    feature.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  } else feature.remove();

  /* ---------- schedule ---------- */
  $('#sched').innerHTML = C.cards.map(c => {
    const o = released(c);
    return `<div class="sched-row ${o ? 'out' : ''}" data-id="${esc(c.id)}" ${o ? 'role="button" tabindex="0"' : ''}>
      <span class="n">${esc(c.number)}</span><span class="nm">${esc(c.name)}</span><span class="sg">${esc(c.song)}</span>
      <span class="dt">${fmtLong(c.drops)}</span><span class="st">${o ? 'Play ▸' : 'Locked'}</span></div>`;
  }).join('');
  $('#sched').addEventListener('click', e => {
    const row = e.target.closest('.sched-row.out'); if (!row) return;
    openViewer(C.cards.find(c => c.id === row.dataset.id));
  });

  /* ---------- hidden cards ---------- */
  const hiddenSpread = $('#hiddenSpread');
  function renderHidden(justUnlocked) {
    hiddenSpread.innerHTML = '';
    C.hidden.forEach((c, i) => {
      const open = state.unlocked.includes(c.id);
      const el = cardEl(open ? Object.assign({}, c, { drops: '1970-01-01' }) : c, i + 3, { sealed: !open });
      if (open && c.id === justUnlocked) { el.classList.add('dealt'); el.classList.remove('flipped'); setTimeout(() => el.click(), 1000); }
      hiddenSpread.appendChild(el);
    });
    light();
  }

  const norm = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
  $('#codeForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#codeInput'), msg = $('#codeMsg');
    const word = norm(input.value);
    if (!word) return;
    const hit = C.codes.find(k => norm(k.code) === word);
    if (!hit) { msg.textContent = 'The deck doesn’t know that word. Watch again.'; return; }
    if (state.unlocked.includes(hit.unlocks)) { msg.textContent = 'Already drawn. It’s on the table.'; return; }
    state.unlocked.push(hit.unlocks); save();
    const card = C.hidden.find(h => h.id === hit.unlocks);
    msg.textContent = `The deck gives up a card: ${card ? card.name : 'a hidden card'}.`;
    input.value = '';
    renderHidden(hit.unlocks);
    hiddenSpread.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ---------- viewer ---------- */
  const viewer = $('#viewer');
  function openViewer(card) {
    $('#vCard').innerHTML = `<div class="face front" style="--ink:${card.ink}">${T.frontInner(card)}</div>`;
    if (card.name.length > 12) $('#vCard .name').classList.add('long');
    $('#vNum').textContent = `Card ${card.number}`;
    $('#vName').textContent = card.name;
    $('#vSong').textContent = card.song;
    const media = $('#vMedia');
    if (card.youtubeId) {
      const id = encodeURIComponent(card.youtubeId);
      media.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="${esc(card.song)} — music video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    } else if (card.still) {
      media.innerHTML = `<div class="v-poster"><img src="${esc(card.still)}" alt=""><div class="msg"><div><span class="mono">Premiere</span><strong>${esc(card.song)}</strong><span>The film plays here.</span></div></div></div>`;
    } else {
      media.innerHTML = `<div class="v-placeholder"><div>${T.crest(card)}<p>${esc(card.song)} plays here.</p></div></div>`;
    }
    const acts = $('#vActions');
    acts.innerHTML = '';
    if (card.mirrorCam) acts.insertAdjacentHTML('beforeend', `<a class="btn" href="mirror.html">Look into the mirror</a>`);
    acts.insertAdjacentHTML('beforeend', `<button class="btn plain" type="button" data-share>Copy link</button>`);
    acts.querySelector('[data-share]').onclick = () => {
      const url = location.origin + location.pathname + '?open=' + card.id;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('Link copied.'), () => toast(url));
    };
    if (!viewer.open) viewer.showModal();
  }
  viewer.addEventListener('close', () => { $('#vMedia').innerHTML = ''; });
  $('#vClose').onclick = () => viewer.close();
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });

  renderHidden();

  const deep = params.get('open');
  if (deep) {
    const c = C.cards.concat(C.hidden.filter(h => state.unlocked.includes(h.id))).find(x => x.id === deep);
    if (c && (released(c) || state.unlocked.includes(c.id))) {
      const el = document.querySelector(`.card[data-id="${c.id}"]`);
      if (el) el.classList.add('flipped');
      if (!state.flipped.includes(c.id)) { state.flipped.push(c.id); save(); }
      openViewer(c);
    }
  }

  /* ---------- reveal on scroll ---------- */
  let rvSeen = false;
  const rv = new IntersectionObserver(es => { rvSeen = true; es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }); }, { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => rv.observe(el));
  /* if the browser never reports visibility (print, some embeds), just show everything */
  setTimeout(() => { if (!rvSeen || /[?&]static=1/.test(location.search)) document.querySelectorAll('.rv').forEach(el => el.classList.add('in')); }, 1500);

  /* ---------- lamp light on the table ---------- */
  function light() {
    document.querySelectorAll('.card').forEach(el => {
      const r = el.getBoundingClientRect();
      const host = el.closest('.sec') || document.body;
      const h = host.getBoundingClientRect();
      const lx = h.left + h.width / 2, ly = h.top - 200;
      let dx = r.left + r.width / 2 - lx, dy = r.top + r.height / 2 - ly; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
      el.style.setProperty('--sx', (dx * 16).toFixed(1) + 'px');
      el.style.setProperty('--sy', (8 + dy * 14).toFixed(1) + 'px');
      el.style.setProperty('--lx', (50 - dx * 60).toFixed(0) + '%');
      el.style.setProperty('--ly', (50 - dy * 70).toFixed(0) + '%');
    });
  }
  light();
  addEventListener('resize', light);
  document.fonts && document.fonts.ready.then(light);

  /* ---------- hover tilt + sheen (mouse only) ---------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', e => {
      const el = e.target.closest && e.target.closest('.card:not(.locked):not(.sealed)');
      document.querySelectorAll('.card[data-tilting]').forEach(c => {
        if (c !== el) { c.removeAttribute('data-tilting'); c.style.setProperty('--tx', '0deg'); c.style.setProperty('--ty', '0deg'); c.style.setProperty('--sheen', 0); }
      });
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      el.setAttribute('data-tilting', '');
      el.style.setProperty('--tx', (-py * 10).toFixed(2) + 'deg');
      el.style.setProperty('--ty', (px * 12).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (100 - (px + .5) * 100).toFixed(0) + '%');
      el.style.setProperty('--sheen', .45);
    });
  }
})();
