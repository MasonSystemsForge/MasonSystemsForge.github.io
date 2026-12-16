/* THE TAJI DECK — card artwork. Every crest is engraved line-work drawn for its song.
   Shared by the deck, the services page and the mirror page. */
(function () {
  const S = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const FILL = 'style="fill:var(--stock,#e7dec9)"', STROKE = 'style="stroke:var(--stock,#e7dec9)"';

  function hatch(x0, y0, x1, y1, step, angle) {
    // parallel hatch lines across a box, used inside clip paths
    let d = '';
    const w = x1 - x0, h = y1 - y0, L = Math.hypot(w, h);
    const a = angle * Math.PI / 180, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux;
    for (let s = -L / 2; s <= L / 2; s += step) {
      const ax = cx + px * s - ux * L / 2, ay = cy + py * s - uy * L / 2;
      const bx = cx + px * s + ux * L / 2, by = cy + py * s + uy * L / 2;
      d += `M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}`;
    }
    return d;
  }

  const tube = (d, w = 3.2) => // outlined "tube": thick ink line with paper core
    `<path d="${d}" ${S} stroke-width="${w}"/><path d="${d}" fill="none" ${STROKE} stroke-width="${w - 1.6}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const sparkle = (x, y, r) =>
    `<path d="M${x} ${y - r}L${x + r * .28} ${y - r * .28}L${x + r} ${y}L${x + r * .28} ${y + r * .28}L${x} ${y + r}L${x - r * .28} ${y + r * .28}L${x - r} ${y}L${x - r * .28} ${y - r * .28}Z" fill="currentColor" stroke="none"/>`;

  const CRESTS = {
    killer: () => `
      <g transform="rotate(-9 50 50)" ${S}>
        <rect x="19" y="31" width="62" height="36" rx="1.2" ${FILL} stroke-width="1.3"/>
        <rect x="21.6" y="33.6" width="56.8" height="30.8" rx=".6" stroke-width=".45"/>
        <path d="M28 42.5h27" stroke-width="1.5"/>
        <path d="M28 47.5h17M28 57h11M56 57h16M56 60.4h11" stroke-width=".7"/>
      </g>
      <path d="M24.5 76.8L80 19Q66 46 29.5 81.2Z" ${FILL} ${S} stroke-width="1.2"/>
      <path d="M27 79L79.5 19.6" ${S} stroke-width=".5"/>
      <path d="M31 73.5L74 28M34 72L71 33.5" ${S} stroke-width=".35"/>
      <path d="M21.5 74.6L32.5 84.2" ${S} stroke-width="2.4"/>
      <path d="M24.1 78.3L27.9 81.7L18.9 91.7L15.1 88.3Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>
      <path d="M74 71C74 71 68.6 77.6 68.6 81A5.4 5.4 0 0 0 79.4 81C79.4 77.6 74 71 74 71Z" fill="currentColor"/>
      <circle cx="72.2" cy="80" r="1.1" ${FILL}/>`,

    mirror: () => `
      <g ${S}>
        <ellipse cx="50" cy="43" rx="23.5" ry="30" stroke-width="1.5"/>
        <ellipse cx="50" cy="43" rx="20" ry="26.4" stroke-width=".55"/>
        <path d="M41 13.6Q50 5 59 13.6" stroke-width="1"/><circle cx="50" cy="7.4" r="1.7" fill="currentColor"/>
        <path d="M57 34L45 21M57 34L66.5 27M57 34L68.5 46M57 34L49 51L40.5 58M57 34L60.5 62M49 51L33.5 46.5M57 34L52 18.5" stroke-width=".55"/>
        <path d="M54.2 32.4L58.4 30.6L60.6 35.4L56.2 37.8Z" stroke-width=".6"/>
        <path d="M50 73V82M39 89Q50 82.5 61 89" stroke-width="1.1"/>
      </g>
      ${tube('M27 79C33 70 44 71 46 79C48 88 58 91 64 85C68 81 71 77 76 78', 3.6)}
      <ellipse cx="78.4" cy="78.4" rx="3.1" ry="2.2" fill="currentColor" transform="rotate(12 78.4 78.4)"/>
      <path d="M81.4 79.2l3.2-.6M81.4 79.2l3 1.4" ${S} stroke-width=".55"/>
      <path d="M31 75.5l1.4 1.6M35 73.2l1 1.9M39.5 72.6l.5 2M58 88.6l.6-2M62 86.6l.2-2" ${S} stroke-width=".5"/>`,

    flame: () => `
      <g ${S}>
        <path d="M34 87h32" stroke-width="1.6"/>
        <path d="M38 87l3-8h18l3 8" stroke-width="1"/>
        <rect x="40.5" y="72" width="19" height="7" rx="1" stroke-width="1"/>
        <path d="M43 72C30 60 32 41 44 34.5V25h12v9.5C68 41 70 60 57 72" stroke-width="1.15" ${FILL}/>
        <path d="M46 70C38 60 39 46 46 39" stroke-width=".4"/>
        <path d="M41.5 25h17M44 21h12l-2-4h-8Z" stroke-width="1"/>
        <path d="M26 51h-7M74 51h7M29.5 33.5l-5-4M70.5 33.5l5-4M29.5 68.5l-5 4M70.5 68.5l5 4M50 11V6" stroke-width=".6"/>
        <circle cx="67" cy="82.5" r="2.6" stroke-width=".9"/><path d="M62 82.5h2.4" stroke-width=".9"/>
      </g>
      <path d="M50 67C41.5 61 43.5 52 50 39.5C56.5 52 58.5 61 50 67Z" fill="currentColor" fill-opacity=".14" ${S} stroke-width=".9"/>
      <path d="M50 64C46.8 61 47 56.5 50 50.5C53 56.5 53.2 61 50 64Z" fill="currentColor"/>`,

    code: () => {
      const ch = [0, 60, 120, 180, 240, 300].map(a => {
        const r = a * Math.PI / 180;
        return `<circle cx="${(50 + 11.4 * Math.cos(r)).toFixed(2)}" cy="${(64 + 11.4 * Math.sin(r)).toFixed(2)}" r="4.4" stroke-width=".9"/>`;
      }).join('');
      const flutes = [30, 90, 150, 210, 270, 330].map(a => {
        const r = a * Math.PI / 180;
        const x = 50 + 19.2 * Math.cos(r), y = 64 + 19.2 * Math.sin(r);
        return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.3" ${FILL} stroke-width=".7"/>`;
      }).join('');
      return `
      <g ${S}>
        <circle cx="50" cy="64" r="20.5" stroke-width="1.4" ${FILL}/>
        ${flutes}
        <circle cx="50" cy="64" r="16.6" stroke-width=".4"/>
        ${ch}
        <circle cx="50" cy="64" r="3" stroke-width=".9"/><circle cx="50" cy="64" r=".9" fill="currentColor"/>
        <circle cx="61.4" cy="64" r="2.2" fill="currentColor" stroke="none"/>
      </g>
      <g ${S} stroke-width="1">
        <path d="M37 30C43 26 52 27 58 31C62 30 66 28 70.5 29L66.5 33C60 37 50 38 42 35Z" ${FILL}/>
        <path d="M47.5 30C45.5 20 50 13 58.5 9C57.5 17 56 24 54 29.5" ${FILL}/>
        <path d="M50 19.5L56.5 13M49 24L55.6 18.5" stroke-width=".45"/>
        <path d="M53 29.4C57 22 64.5 17.8 73 18C69 24 63 28.6 57.6 31" ${FILL}/>
        <path d="M60 24L68 20.4M59 27.4L66 24.6" stroke-width=".45"/>
        <path d="M37.5 30.5L29 27.5L32.4 32.2L28.4 35.6L39 34.2"/>
        <circle cx="66" cy="30.4" r=".7" fill="currentColor"/>
        <path d="M78 43c2.4 2.4 2.2 6 0 8.2c-2.2-2.2-2.4-5.8 0-8.2ZM78 43v10" stroke-width=".6"/>
      </g>`;
    },

    face: () => `
      <g ${S}>
        <path d="M17 31V17H31M69 17H83V31M83 69V83H69M31 83H17V69" stroke-width="1.8"/>
        <ellipse cx="50" cy="51" rx="16.5" ry="22" stroke-width="1.1"/>
        <path d="M38.2 43.4q4.8-3.2 9.2-.4M52.6 43q4.4-2.8 9.2.4" stroke-width="1"/>
        <path d="M39.4 48q4-2.6 7.8 0q-4 2.6-7.8 0ZM52.8 48q4-2.6 7.8 0q-4 2.6-7.8 0Z" stroke-width=".8"/>
        <circle cx="43.3" cy="48" r="1" fill="currentColor"/><circle cx="56.7" cy="48" r="1" fill="currentColor"/>
        <path d="M50 49.5v9.2l-2.6 1.8M44.4 65q5.6 3 11.2 0" stroke-width=".85"/>
        <path d="M10 48H90" stroke-width=".7" stroke-dasharray="1.4 2"/>
        <path d="M26 30v6M26 64v6M74 30v6M74 64v6" stroke-width=".35"/>
      </g>
      <g ${S} stroke-width="1.5"><path d="M71 73l8 8M79 73l-8 8"/></g>`,

    signal: () => `
      <g ${S}>
        <rect x="29" y="79" width="6.5" height="8" rx=".6" fill="currentColor" stroke-width=".8"/>
        <rect x="39" y="73" width="6.5" height="14" rx=".6" fill="currentColor" stroke-width=".8"/>
        <rect x="49" y="67" width="6.5" height="20" rx=".6" stroke-width=".8"/>
        <rect x="59" y="61" width="6.5" height="26" rx=".6" stroke-width=".8"/>
        <path d="M24 91L74 57" stroke-width="2.6" ${STROKE}/>
        <path d="M24 91L74 57" stroke-width="1.1"/>
        <path d="M14 58l4-2.4M20.6 54l4-2.4M27.2 50l4-2.4" stroke-width=".7"/>
      </g>
      <g transform="rotate(38 50 34)">
        <path d="M50 10C52 10 53 12 53 15L53 28L75 38.5L75 43L53 37.5L53 50L60.5 55.5L60.5 58.6L50 55.6L39.5 58.6L39.5 55.5L47 50L47 37.5L25 43L25 38.5L47 28L47 15C47 12 48 10 50 10Z" ${FILL} ${S} stroke-width="1.1"/>
        <path d="M50 14V52M31 40.6L47 36M69 40.6L53 36" ${S} stroke-width=".35"/>
      </g>`,

    lover: () => {
      const heart = 'M50 84C20 64 15.5 44 26 33.5C34 25.6 46 27.5 50 38C54 27.5 66 25.6 74 33.5C84.5 44 80 64 50 84Z';
      const uid = 'lv' + Math.random().toString(36).slice(2, 7);
      return `
      <defs><clipPath id="${uid}"><path d="${heart}"/></clipPath></defs>
      <g clip-path="url(#${uid})"><path d="${hatch(14, 24, 50, 86, 2.3, 45)}" ${S} stroke-width=".45"/></g>
      <rect x="49.6" y="24" width="40" height="64" ${FILL} clip-path="url(#${uid})"/>
      ${tube(heart, 3.6)}
      <path d="M50 38L46 48.5L53 56.5L46.6 66.5L50.6 78" ${S} stroke-width="1"/>
      <path d="M22 22l3.2 3.2M78 22l-3.2 3.2M50 15v4.6M15 50h4M81 50h4" ${S} stroke-width=".7"/>`;
    },

    noah: () => {
      const hawk = `
        <path d="M50 90V20" ${S} stroke-width="2.4"/>
        <path d="M50 90V20" ${STROKE} stroke-width=".7" fill="none"/>
        <path d="M47.6 80l4.8-2.4M47.6 76l4.8-2.4M47.6 72l4.8-2.4" ${S} stroke-width=".8"/>
        <path d="M50 22.5L62.5 17C67.5 21.5 67.5 32.5 62.5 37L50 31Z" ${FILL} ${S} stroke-width="1.1"/>
        <path d="M60.5 19.6C63.6 23.5 63.6 31 60.5 34.5" ${S} stroke-width=".45"/>
        <path d="M50 23.5L44 24.5V29L50 29.6" ${FILL} ${S} stroke-width="1"/>
        <path d="M51 40q3 5 1.4 11q2.6-4.4 0-11" ${S} stroke-width=".6"/>`;
      return `
      <g transform="rotate(-28 50 62) translate(100 0) scale(-1 1)">${hawk}</g>
      <g transform="rotate(28 50 62)">${hawk}</g>
      ${sparkle(20, 30, 2.2)}${sparkle(80, 27, 1.7)}${sparkle(84, 38, 1.2)}${sparkle(16, 41, 1.1)}
      <path d="M50 4.6l2.2 6.6h6.9l-5.6 4.1 2.1 6.6-5.6-4.1-5.6 4.1 2.1-6.6-5.6-4.1h6.9Z" fill="currentColor"/>`;
    },

    hidden: () => {
      let ticks = '';
      for (let i = 0; i < 48; i++) {
        const a = i / 48 * Math.PI * 2, r1 = 30, r2 = i % 4 ? 32 : 34.5;
        ticks += `M${(50 + r1 * Math.cos(a)).toFixed(1)} ${(50 + r1 * Math.sin(a)).toFixed(1)}L${(50 + r2 * Math.cos(a)).toFixed(1)} ${(50 + r2 * Math.sin(a)).toFixed(1)}`;
      }
      return `
      <path d="${ticks}" ${S} stroke-width=".55"/>
      <circle cx="50" cy="50" r="27" ${S} stroke-width=".5"/>
      <path d="M50 30a10 10 0 0 1 5.4 18.4L59.5 71H40.5L44.6 48.4A10 10 0 0 1 50 30Z" fill="currentColor"/>
      <path d="M43.4 40q6.6-5 13.2 0q-6.6 5-13.2 0Z" ${FILL}/>
      <circle cx="50" cy="40" r="2.2" fill="currentColor"/>`;
    },

    backroom: () => `
      <g ${S}>
        <path d="M30 86V22H70V86" stroke-width="1.5"/>
        <path d="M33 86V25H67V86" stroke-width=".45"/>
        <path d="M67 25L80 19V92L67 86Z" ${FILL} stroke-width="1.1"/>
        <circle cx="70.5" cy="57" r="1.4" fill="currentColor"/>
        <path d="M70 28L77 24.6M70 84L77 87.4" stroke-width=".4"/>
        <path d="M14 94L33 86M86 94L67 86M24 98L40 86M76 98L60 86M50 98V86" stroke-width=".5"/>
      </g>
      <path d="${hatch(33, 25, 67, 86, 1.9, 90)}" ${S} stroke-width=".4" opacity=".75"/>
      <path d="M40 86L44 60L56 60L60 86Z" ${FILL}/>
      <path d="M44 60L56 60M47 86L48 60M53 86L52 60" ${S} stroke-width=".5"/>`
  };

  /* ---------- guilloche rosette for the card back ---------- */
  function spiro(R, r, d, scale, rot) {
    const g = (a, b) => b ? g(b, a % b) : a;
    const turns = r / g(R, r), steps = Math.round(260 * turns);
    let pts = [], max = 0;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps * Math.PI * 2 * turns;
      const x = (R - r) * Math.cos(t) + d * Math.cos((R - r) / r * t);
      const y = (R - r) * Math.sin(t) - d * Math.sin((R - r) / r * t);
      pts.push([x, y]); max = Math.max(max, Math.hypot(x, y));
    }
    const k = scale / max, c = Math.cos(rot), s = Math.sin(rot);
    return 'M' + pts.map(([x, y]) => `${(35 + (x * c - y * s) * k).toFixed(2)} ${(60 + (x * s + y * c) * k).toFixed(2)}`).join('L');
  }

  function backSprite() {
    const rosette = [
      spiro(96, 36, 52, 23.5, 0), spiro(96, 36, 52, 23.5, Math.PI / 32),
      spiro(80, 22, 34, 17, 0), spiro(60, 26, 14, 11, 0)
    ];
    return `
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <pattern id="tdLattice" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0H3M0 0V3" stroke="currentColor" stroke-width=".22"/>
    </pattern>
    <symbol id="tdBack" viewBox="0 0 70 120">
      <rect x="3.2" y="3.2" width="63.6" height="113.6" rx="1.4" fill="none" stroke="currentColor" stroke-width=".7"/>
      <rect x="5.4" y="5.4" width="59.2" height="109.2" rx=".8" fill="url(#tdLattice)" stroke="currentColor" stroke-width=".3"/>
      <path d="M5.4 14H64.6M5.4 106H64.6" stroke="currentColor" stroke-width=".3"/>
      <rect x="5.4" y="5.6" width="59.2" height="8.2" style="fill:var(--stock)"/>
      <rect x="5.4" y="106.2" width="59.2" height="8.2" style="fill:var(--stock)"/>
      <circle cx="35" cy="60" r="25.6" style="fill:var(--stock)" stroke="currentColor" stroke-width=".5"/>
      <circle cx="35" cy="60" r="24.6" fill="none" stroke="currentColor" stroke-width=".2"/>
      ${rosette.map((d, i) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${[.16, .16, .2, .22][i]}"/>`).join('')}
      <circle cx="35" cy="60" r="8.6" style="fill:var(--stock)" stroke="currentColor" stroke-width=".45"/>
      <path d="M30.6 55.2l1.5 2.4 1.5-3 1.4 3 1.4-3 1.5 3 1.5-2.4-.6 3.3h-6.6Z" fill="currentColor"/>
      <text x="35" y="66.4" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-weight="600" font-size="8.2" fill="currentColor">T</text>
      <path d="M8 8.6l1.6 1.6M62 8.6l-1.6 1.6M8 111.4l1.6-1.6M62 111.4l-1.6-1.6" stroke="currentColor" stroke-width=".4"/>
      <circle cx="35" cy="9.7" r=".8" fill="currentColor"/><circle cx="35" cy="110.3" r=".8" fill="currentColor"/>
      <path d="M27 9.7h5.6M37.4 9.7H43M27 110.3h5.6M37.4 110.3H43" stroke="currentColor" stroke-width=".3"/>
    </symbol>
  </defs>
</svg>`;
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function crest(card) {
    const f = CRESTS[card.crest || card.id] || CRESTS.hidden;
    return `<svg class="crest-svg" viewBox="0 0 100 100" aria-hidden="true">${f()}</svg>`;
  }

  function frontInner(card) {
    return `
      <div class="paper"></div>
      <div class="rule"></div>
      <div class="num">${esc(card.number)}</div>
      ${card.still
        ? `<div class="plate"><img src="${esc(card.still)}" alt="" loading="lazy" style="object-position:${esc(card.focus || '50% 35%')}"></div>`
        : `<div class="crest">${crest(card)}</div>`}
      <div class="name">${esc(card.name).replace(', ', ',<br>')}</div>
      <div class="sub">${card.guest ? 'guest card · ' : ''}${esc(card.song)}</div>
      <div class="line">${esc(card.line || '')}</div>
      <div class="imprint">taji · the deck</div>
      <div class="light"></div>`;
  }

  function backInner(stamp) {
    return `
      <div class="paper"></div>
      <svg class="back-art" viewBox="0 0 70 120" aria-hidden="true"><use href="#tdBack"/></svg>
      ${stamp ? `<div class="stamp">${stamp}</div>` : ''}
      <div class="light"></div>`;
  }

  window.TajiCards = {
    crest, frontInner, backInner, esc,
    injectSprite() { document.body.insertAdjacentHTML('afterbegin', backSprite()); }
  };
})();
