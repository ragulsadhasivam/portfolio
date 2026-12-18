(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flat = matchMedia('(max-width: 860px)');          // phones: scenes do not pin
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- WORKS: every card on the project wall comes from this list ----------
     To add a video edit: put the file in assets/video/ (and a poster frame in assets/img/),
     then replace one of the `soon: true` entries below with
       { kind: 'Video editing', title: 'Your title', year: '2026', client: '...', tools: '...',
         brief: '...', made: '...', video: 'assets/video/your-file.mp4', poster: 'assets/img/your-poster.jpg' }
     `row: 0` is the top tier of the wall, `row: 1` the middle tier and `row: 2` the lowest tier. */
  const WORKS = [
    { row: 0, kind: 'App splash screen', title: 'Nuclyo Splash Screen', year: '2026', client: 'Nuclyo CleanTech', time: '4 weeks', tools: 'After Effects, Lottie, Figma',
      brief: 'A launch animation for a smart clean-tech mobile app, the first moment a user has with the product.',
      made: 'Organic vector motion that hands off directly into biometric authentication, so the launch and the sign-in step read as one continuous flow.',
      video: 'assets/video/nuclyo-splash-screen.mp4', poster: 'assets/img/poster-nuclyo-splash-screen.jpg' },
    { row: 0, kind: 'Loader animation', title: 'Nuclyo Logo Loader', year: '2026', client: 'Nuclyo CleanTech', time: '3 weeks', tools: 'After Effects, Lottie, Figma',
      brief: 'A branded loader to replace the generic circular spinner.',
      made: 'A rhythmic vector animation whose motion reflects sensor connection and air-health data, exported as Lottie JSON for use across mobile and web.',
      video: 'assets/video/nuclyo-loader-anim.mp4', poster: 'assets/img/poster-nuclyo-loader-anim.jpg' },
    { row: 0, kind: 'Device pairing feedback', title: 'Nuclyo Bluetooth Pairing', year: '2025', client: 'Nuclyo CleanTech', time: '3 weeks', tools: 'After Effects, Lottie, Figma',
      brief: 'Feedback that reassures users while an IoT device is discovered and connected.',
      made: 'A radar-wave pulse with radial easing that walks the user through detection, handshake and confirmed connection.',
      video: 'assets/video/nuclyo-bluetooth-anim.mp4', poster: 'assets/img/poster-nuclyo-bluetooth-anim.jpg' },
    { row: 0, kind: 'Loading micro-interaction', title: 'RYDYT Outline Loader', year: '2025', client: 'RYDYT Mobility', time: '2 weeks', tools: 'After Effects, Lottie, SVG, Figma',
      brief: 'A loading state for telemetry loading, GPS lock and bike Bluetooth pairing.',
      made: 'An outline that traces the RYDYT badge on continuous stroke trim paths, so the loop repeats without a visible jump.',
      video: 'assets/video/rydyt-outline-loader.mp4', poster: 'assets/img/poster-rydyt-outline-loader.jpg' },
    { row: 0, kind: 'Navigation display motion', title: 'RYDYT Compass HUD', year: '2025', client: 'RYDYT Mobility', time: '4 weeks', tools: 'After Effects, Figma',
      brief: 'A directional compass for a motorcycle handlebar display, meant to be read in a quick glance at speed.',
      made: 'Smooth rotation and a waypoint pulse that keep the rider oriented without distraction, with a high-contrast night mode.',
      video: 'assets/video/rydyt-compass-anim.mp4', poster: 'assets/img/poster-rydyt-compass-anim.jpg' },
    { row: 0, kind: 'Brand motion identity', title: 'RYDYT Brand Motion', year: '2025', client: 'RYDYT Mobility', time: '4 weeks', tools: 'After Effects, Illustrator, Premiere Pro',
      brief: 'A kinetic brand identity for a smart electric two-wheeler ecosystem.',
      made: 'Bold dimensional typography combined with brand reveals, logo morphing and motion guidelines for campaign launches, app openers and showroom displays.',
      video: 'assets/video/rydyt-branding.mp4', poster: 'assets/img/poster-rydyt-branding.jpg' },
    // ----- video editing -----
    { row: 1, kind: 'Video editing · Product reel', title: 'RYDYT Create Ride', year: '2026', client: 'RYDYT Mobility',
      brief: 'A vertical product reel for the RYDYT app showing how a group ride is planned and started.',
      made: 'An edit that moves from a group-chat problem to the app\'s ride-creation screen and closes on the RYDYT brand and call to action.',
      video: 'assets/video/edits/rydyt-create-ride.mp4', poster: 'assets/img/edits/rydyt-create-ride.jpg' },
    { row: 1, kind: 'Video editing · Promo reel', title: 'RYDYT Promo Reel', year: '2026', client: 'RYDYT Mobility',
      brief: 'A vertical promo reel for the RYDYT app.',
      made: 'A dark, kinetic edit that walks through inviting riders, planning a route and the "Invite. Ride. Talk. Track." promise.',
      video: 'assets/video/edits/rydyt-promo.mp4', poster: 'assets/img/edits/rydyt-promo.jpg' },
    { row: 1, kind: 'Video editing · Event promo', title: 'TORF MX Cup 2026 · R17', year: '2026', client: 'The Off-Road Factory',
      brief: 'A vertical promo for the TORF MX Cup 2026 motocross event in Shankarpally, Hyderabad.',
      made: 'A race-day edit of riding footage with the event badge, a "Don\'t miss the race" call to action and a sponsor end card.',
      video: 'assets/video/edits/torf-mx-cup-r17.mp4', poster: 'assets/img/edits/torf-mx-cup-r17.jpg' },
    { row: 1, kind: 'Video editing · Event film', title: 'TORF MX Cup 2026 · R18', year: '2026', client: 'The Off-Road Factory',
      brief: 'A landscape film for the TORF MX Cup 2026 with riders and organisers.',
      made: 'Interviews cut together with track footage under the event badge.',
      video: 'assets/video/edits/torf-mx-cup-r18.mp4', poster: 'assets/img/edits/torf-mx-cup-r18.jpg' },
    { row: 2, kind: 'Video editing · Event promo', title: 'TORF MX Cup 2026 · R19', year: '2026', client: 'The Off-Road Factory',
      brief: 'A vertical promo for the TORF MX Cup 2026, in association with RYDYT.',
      made: 'Riding footage from the track ending on the event title card with date and venue.',
      video: 'assets/video/edits/torf-mx-cup-r19.mp4', poster: 'assets/img/edits/torf-mx-cup-r19.jpg' },
    { row: 2, kind: 'Video editing · Workshop reel', title: 'Moto40 · YZ250', year: '2026', client: 'Moto40',
      brief: 'A narrated workshop reel about servicing a Yamaha YZ250.',
      made: 'Walk-around footage with word-by-word captions and animated service-step graphics.',
      video: 'assets/video/edits/moto40-yz250.mp4', poster: 'assets/img/edits/moto40-yz250.jpg' },
    { row: 2, kind: 'Video editing · Workshop reel', title: 'Moto40 · Tiger 800', year: '2026', client: 'Moto40',
      brief: 'A narrated workshop reel about repairing the starter motor on a Triumph Tiger 800.',
      made: 'First-person workshop footage with word-by-word captions and on-screen callouts.',
      video: 'assets/video/edits/moto40-tiger-800.mp4', poster: 'assets/img/edits/moto40-tiger-800.jpg' },
  ];

  /* ---------- loader: wait for fonts and the hero picture, then start the intro ---------- */
  const num = $('#loader-num'), hero = $('.person');
  let shown = 0, target = 30, done = false;
  const finish = () => { target = 100; };
  const waits = [document.fonts ? document.fonts.ready : Promise.resolve(),
    hero && !hero.complete ? new Promise((r) => { hero.addEventListener('load', r); hero.addEventListener('error', r); }) : Promise.resolve()];
  Promise.all(waits).then(finish); setTimeout(finish, 3500);                 // never hang on a slow network
  const count = () => {
    shown += Math.max(1, (target - shown) * 0.12); if (shown > target) shown = target;
    if (num) num.textContent = String(Math.round(shown)).padStart(3, '0');
    root.style.setProperty('--load', (shown / 100).toFixed(3));
    if (shown >= 100 && !done) { done = true; root.classList.add('ready'); return; }
    requestAnimationFrame(count);
  };
  if (reduce) root.classList.add('ready'); else requestAnimationFrame(count);
  setTimeout(() => { done = true; root.classList.add('ready'); }, 6000);      // background tabs pause the counter

  /* ---------- project wall: 13 slots (x, y, width, height in % of the set) ---------- */
  //   top tier: three large cards; middle: a large card each side and a curved row of small cards behind the figure;
  //   bottom: a large card each side. ry/rz turn each card so the wall wraps round the viewer.
  const SLOTS = [
    { x: 36.5, y: 8, w: 25, h: 27, ry: 0, rz: 0 },       // top centre
    { x: 16.5, y: 13, w: 17, h: 24, ry: 26, rz: -6 },    // top left
    { x: 64, y: 12, w: 18, h: 24, ry: -26, rz: 6 },      // top right
    { x: 6, y: 33, w: 18, h: 24, ry: 34, rz: -4 },       // middle far left
    { x: 76, y: 32, w: 18, h: 25, ry: -34, rz: 4 },      // middle far right
    { x: 10, y: 59, w: 18, h: 23, ry: 28, rz: 2 },       // bottom left
    { x: 26, y: 42, w: 9.5, h: 16, ry: 22, rz: 0 },      // small row, left to right
    { x: 36, y: 45, w: 7.5, h: 12.5, ry: 12, rz: 0 },
    { x: 44, y: 46, w: 5.8, h: 10.5, ry: 5, rz: 0 },
    { x: 50.2, y: 46, w: 5.8, h: 10.5, ry: -5, rz: 0 },
    { x: 56.5, y: 45, w: 7.5, h: 12.5, ry: -12, rz: 0 },
    { x: 64.5, y: 42, w: 9.5, h: 16, ry: -22, rz: 0 },
    { x: 72, y: 59, w: 18, h: 23, ry: -28, rz: -2 },     // bottom right
  ];
  const wall = $('#wall');
  WORKS.forEach((w, i) => {
    const s = SLOTS[i % SLOTS.length], b = document.createElement('button');
    b.type = 'button'; b.className = 'card' + (w.soon ? ' soon' : '');
    b.style.cssText = `--x:${s.x};--y:${s.y};--cw:${s.w};--ch:${s.h};--ry:${s.ry};--rz:${s.rz}`;
    b.innerHTML = (w.poster ? `<img src="${w.poster}" alt="" loading="lazy" decoding="async">` : '') +
      `<span class="card-t"><b>${w.title}</b><span>${w.kind}${w.year ? ' · ' + w.year : ''}</span></span>` +
      `<span class="card-n">${w.soon ? 'Coming soon' : 'Open'}</span>`;
    b.setAttribute('aria-label', `${w.title}, ${w.kind}${w.soon ? ', coming soon' : ''}`);
    b.addEventListener('click', () => openWork(w, b));
    wall.appendChild(b);
  });

  /* ---------- project viewer ---------- */
  const viewer = $('#viewer'), vMedia = $('#v-media'), vKind = $('#v-kind'), vTitle = $('#v-title'), vFacts = $('#v-facts'), vBody = $('#v-body');
  let lastFocus = null;
  const text = (tag, t) => { const e = document.createElement(tag); e.textContent = t; return e; };
  function openWork(w, from) {
    lastFocus = from; vMedia.textContent = ''; vFacts.textContent = ''; vBody.textContent = '';
    vKind.textContent = w.kind; vTitle.textContent = w.title;
    if (w.video) {
      const v = document.createElement('video');
      v.src = w.video; if (w.poster) v.poster = w.poster;
      v.controls = true; v.loop = true; v.muted = true; v.playsInline = true; v.autoplay = !reduce;
      v.setAttribute('aria-label', w.title);
      v.preload = 'auto';
      // a spinner until the first frame is ready, and a message if the video cannot load
      vMedia.classList.add('loading');
      const ready = () => vMedia.classList.remove('loading');
      v.addEventListener('canplay', ready, { once: true });
      v.addEventListener('playing', ready, { once: true });
      v.addEventListener('error', () => {
        ready(); vMedia.textContent = '';
        const d = document.createElement('div'); d.className = 'v-empty';
        d.append(text('span', 'This video could not load.'), text('span', 'Please check your connection and try again.'));
        vMedia.appendChild(d);
      }, { once: true });
      vMedia.appendChild(v);
    } else {
      const d = document.createElement('div'); d.className = 'v-empty';
      d.append(text('span', 'Coming soon'), text('span', 'This video edit is on its way.'));
      vMedia.appendChild(d);
    }
    [['For', w.client], ['Year', w.year], ['Timeline', w.time], ['Tools', w.tools]].forEach(([k, v]) => {
      if (!v) return; const d = document.createElement('div'); d.append(text('dt', k), text('dd', v)); vFacts.appendChild(d);
    });
    if (w.brief) vBody.append(text('h4', 'The brief'), text('p', w.brief));
    if (w.made) vBody.append(text('h4', 'What I made'), text('p', w.made));
    if (w.soon) vBody.append(text('p', 'New video editing work will appear here soon.'));
    if (viewer.showModal) viewer.showModal(); else viewer.setAttribute('open', '');
  }
  const closeWork = () => { if (viewer.close) viewer.close(); else viewer.removeAttribute('open'); };
  $('#v-close').addEventListener('click', closeWork);
  viewer.addEventListener('click', (e) => { if (e.target === viewer) closeWork(); });       // click on the backdrop
  viewer.addEventListener('close', () => { vMedia.textContent = ''; if (lastFocus) lastFocus.focus(); });

  /* ---------- tools: 3D cubes (five plain faces behind each front face), loose cubes, sparks ---------- */
  const debris = $('#debris');
  [[40, 29, 2.4], [30, 47, 1.8], [57, 35, 2], [45, 63, 2.6], [61, 64, 1.8], [89, 68, 2.6], [92, 28, 1.8], [8, 61, 2.4], [42, 84, 2.2], [72, 90, 2], [50, 24, 1.6]]
    .forEach(([x, y, sz], i) => {
      const t = document.createElement('span'); t.className = 'tile';
      t.style.cssText = `--x:${x};--y:${y};--s:${sz};--rx:${(i * 37) % 50 - 25};--ry:${(i * 53) % 70 - 35};--rz:${(i * 29) % 40 - 20};--d:${2 + (i % 5)}`;
      t.innerHTML = '<span class="fc f"></span>'; debris.appendChild(t);
    });
  $$('.universe .tile').forEach((t) => ['bk', 'l', 'r', 't', 'b'].forEach((k) => { const f = document.createElement('i'); f.className = 'fc ' + k; t.appendChild(f); }));
  const sparks = $('#sparks');
  if (sparks && !reduce) {
    for (let i = 0; i < 80; i++) {
      const d = document.createElement('i'), r = Math.random;
      const x = r() < .5 ? r() * 38 : 62 + r() * 38;            // mostly either side of the figure
      d.style.cssText = `--sx:${x.toFixed(1)};--sy:${(r() * 34).toFixed(1)};--sz:${(1.5 + r() * 3.5).toFixed(1)}px;--sd:${(2.8 + r() * 3).toFixed(2)}s;--sdl:${(-r() * 5).toFixed(2)}s`;
      sparks.appendChild(d);
    }
  }

  /* ---------- journey: years on a curved rail, a clock hand that points at the active year ---------- */
  // positions are worked out from however many years are in the HTML, so adding a year never breaks the scene:
  // x, y (% of the set), year size and card width (cqw); the rail sags from top left and flattens out to the right
  const items = $$('.tl-item'), hand = $('#hand'), flare = $('#flare');
  const n = items.length;
  const JP = items.map((_, i) => {
    const t = n > 1 ? i / (n - 1) : 1;
    return [22 + 48 * t, 27 + 18.5 * (1 - (1 - t) ** 2), 1.4 + 1.7 * t ** 1.4, 10 + 5.5 * t];
  });
  const PIV = [64, 11];
  items.forEach((el, i) => { const [x, y, ys, w] = JP[i]; el.style.cssText += `;--x:${x};--y:${y};--ys:${ys};--w:${w}`; });
  (() => {                                          // rail through the year dots, extended past both ends
    const pts = JP.map(([x, y]) => [x * 16, y * 9]);
    const f = pts[0], g = pts[1], l = pts[pts.length - 1], m = pts[pts.length - 2];
    pts.unshift([f[0] - (g[0] - f[0]) * .9, f[1] - (g[1] - f[1]) * 1.3]);
    pts.push([l[0] + (l[0] - m[0]) * 1.4, l[1] + (l[1] - m[1]) * .4]);
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
    }
    const L = pts[pts.length - 1]; d += ` L${L[0].toFixed(1)},${L[1].toFixed(1)}`;
    $('#rail').setAttribute('d', d); $('#rail-core').setAttribute('d', d);
  })();
  let active = -1, held = -1, hot = false;
  const setActive = (i) => {
    if (i === active) return; active = i;
    items.forEach((el, k) => { el.classList.toggle('on', k === i && hot); $('.tl-btn', el).setAttribute('aria-pressed', String(k === i)); });
    const [x, y] = JP[i], dx = x - PIV[0], dy = (y - PIV[1]) * .5625;           // in cqw: the set is 16:9
    hand.style.setProperty('--ang', (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(2));
    hand.style.setProperty('--len', Math.hypot(dx, dy).toFixed(2));
    flare.style.setProperty('--fx', x); flare.style.setProperty('--fy', y);
    if (hot) { flare.classList.toggle('pop', false); void flare.offsetWidth; flare.classList.add('pop'); }
  };
  const setHot = (h) => { if (h === hot) return; hot = h; hand.classList.toggle('hot', h); const a = active; active = -1; setActive(a < 0 ? items.length - 1 : a); };
  items.forEach((el, i) => {
    const b = $('.tl-btn', el);
    const on = () => { held = i; setHot(true); setActive(i); };
    b.addEventListener('pointerenter', on); b.addEventListener('focus', on); b.addEventListener('click', on);
    b.addEventListener('pointerleave', () => { held = -1; }); b.addEventListener('blur', () => { held = -1; });
  });
  setActive(items.length - 1);
  // the order the hand visits the years as you scroll, after it first rests on the newest one
  const SWEEP = n === 6 ? [4, 3, 0, 1, 2, 5] : items.map((_, i) => i);

  /* ---------- scroll: each pinned scene gets --p, --in and --out ---------- */
  const scenes = $$('.scene'), journey = $('#journey');
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight, pin = !flat.matches && !reduce;
    // the closing scene arrives like the others: see-through at the top while it slides in over the projects
    const fin = document.querySelector('.finale');
    if (fin) fin.style.setProperty('--in', pin ? clamp((vh - fin.getBoundingClientRect().top) / vh).toFixed(3) : '1');
    scenes.forEach((s, idx) => {
      if (!pin) { s.style.setProperty('--p', idx === 0 ? '0' : '1'); s.style.setProperty('--in', '1'); s.style.setProperty('--out', '0'); return; }   // phones: final state
      const r = s.getBoundingClientRect(), span = Math.max(1, r.height - vh), p = clamp(-r.top / span);
      s.style.setProperty('--p', p.toFixed(4));
      // a scene fades in while it slides up over the one before, so there is never an empty screen between two scenes
      s.style.setProperty('--in', idx === 0 ? '1' : clamp((vh - r.top) / vh).toFixed(3));
      s.style.setProperty('--out', '0');
      // the hand rests on the newest year, then sweeps back to the first one
      if (s === journey && held < 0) {
        setHot(p > 0.38);
        setActive(p < 0.4 ? items.length - 1 : SWEEP[Math.min(SWEEP.length - 1, Math.floor(clamp((p - 0.4) / 0.55) * SWEEP.length))]);
      }
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', update);
  /* nav links: land each pinned scene where its content is already on screen, not on its empty first frame */
  const LAND = { universe: 0.64, journey: 0.62, work: 0.55 };
  const landOn = (id, smooth) => {
    const s = document.getElementById(id);
    if (!s || !(id in LAND) || flat.matches || reduce) return false;
    scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * LAND[id], behavior: smooth ? 'smooth' : 'auto' });
    return true;
  };
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    if (landOn(id, true)) { e.preventDefault(); history.replaceState(null, '', '#' + id); }
  }));
  if (location.hash) addEventListener('load', () => landOn(location.hash.slice(1), false));
  if (flat.addEventListener) flat.addEventListener('change', update);
  update();

  /* ---------- pointer: the scenes lean a little towards the cursor ---------- */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let tx = 0, ty = 0, x = 0, y = 0, run = false;
    const step = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      root.style.setProperty('--mx', x.toFixed(3)); root.style.setProperty('--my', y.toFixed(3));
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.002) requestAnimationFrame(step); else run = false;
    };
    addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; if (!run) { run = true; requestAnimationFrame(step); } }, { passive: true });
  }

  /* ---------- images: start loading a scene's card images well before it reaches the screen ---------- */
  if ('IntersectionObserver' in window) {
    const early = new IntersectionObserver((entries, o) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
      o.unobserve(e.target);
    }), { rootMargin: '150% 0px' });
    ['universe', 'journey', 'work'].forEach((id) => { const s = document.getElementById(id); if (s) early.observe(s); });
  }

  /* ---------- nav: current section; closing scene: glitch transition on arrival ---------- */
  if ('IntersectionObserver' in window) {
    const links = $$('.nav nav a');
    const so = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'universe', 'journey', 'work', 'about', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) so.observe(s); });
    const fin = $('.finale'), nav = $('.nav');
    new IntersectionObserver(([e]) => nav.classList.toggle('solid', e.isIntersecting), { rootMargin: '0px 0px -92% 0px' }).observe(fin);   // dark bar over the cream scene
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { fin.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -88% 0px' }).observe(fin);   // once it has nearly reached the top
  } else $('.finale').classList.add('in');
})();
