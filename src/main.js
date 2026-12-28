const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)]
const root = document.documentElement, still = matchMedia('(prefers-reduced-motion:reduce)').matches

// theme: follows the device until the visitor chooses
$('#theme').onclick = () => {
  const swap = () => {
    const dark = root.classList.toggle('dark')
    try { localStorage.theme = dark ? 'dark' : 'light' } catch {}
  }
  if (still || !document.startViewTransition) return swap()
  const b = $('#theme').getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  root.classList.add('flip')
  const v = document.startViewTransition(swap)
  v.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {})
  v.finished.finally(() => root.classList.remove('flip'))
}

const onScroll = () => root.classList.toggle('scrolled', scrollY > 60)
addEventListener('scroll', onScroll, { passive: true }); onScroll()

// reveal once, a little before the element is in view
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) }
}), { rootMargin: '0px 0px -8% 0px' })
$$('.r').forEach(e => seen.observe(e))

// points spread evenly on a sphere, and turning in 3D (m is a 3 by 3 matrix, row by row)
const spread = n => Array.from({ length: n }, (_, i) => {
  const y = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * 2.399963
  return [Math.cos(a) * q, y, Math.sin(a) * q]
})
const mul = (a, b) => a.map((_, i) => { const r = i - i % 3, c = i % 3; return a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6] })
const turnBy = (y, x) => { const c = Math.cos(y), s = Math.sin(y), C = Math.cos(x), S = Math.sin(x); return mul([1, 0, 0, 0, C, -S, 0, S, C], [c, 0, s, 0, 1, 0, -s, 0, c]) }
const at3 = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z]

// the glowing ball: used on the hero ring, and as the heart of the tools globe
const dust = spread(120), near = dust.flatMap((p, i) => dust.map((o, j) => [i, j, Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2])]).filter(e => e[1] > i && e[2] < .36))
const ball = (g, size, R, m, time, heat, night) => {
  const h = size / 2, k = size / 248, pts = dust.map(p => { const [x, y, z] = at3(m, p); return [h + x * R, h + y * R, z, Math.max(0, Math.sin(p[1] * 3 + p[0] * 2 - time * 5)) ** 4] })
  g.clearRect(0, 0, size, size); g.lineWidth = 1.4 * k; g.strokeStyle = night ? '#ff9db64d' : '#8c17394d'; g.beginPath()
  for (const [i, j] of near) if (pts[i][2] + pts[j][2] > -.2) { g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[j][0], pts[j][1]) }
  g.stroke()
  for (const [x, y, z, w] of pts) {
    g.globalAlpha = .3 + .35 * (z + 1); g.fillStyle = w + heat > .35 ? (night ? '#ffc46b' : '#e8792b') : (night ? '#ff8fab' : '#a81f49')
    g.beginPath(); g.arc(x, y, (1.9 + z * 1.1 + (w + heat * .5) * 3.4) * k, 0, 7); g.fill()
  }
  g.globalAlpha = 1
}

// hero: the cards travel round one ring, and small signals run between them like messages between agents
const hero = $('.hero')
if (hero) {
  const cards = $$('.orb', hero), oval = $('ellipse', hero), dots = $$('circle', hero), text = $('.hero-c')
  let W, H, cx, cy, rx, ry, size, turn = 0, last = 0, live = false, intro = still ? 1 : 0, sy = scrollY
  const measure = () => {
    W = hero.clientWidth; H = hero.clientHeight
    const phone = W < 720
    cx = W / 2; cy = text.offsetTop + text.offsetHeight / 2 + (phone ? -10 : 14)
    const tall = Math.max(...cards.map(c => c.offsetHeight)) / 2
    rx = phone ? Math.max(350, W * .86) : Math.max(Math.min(W * .48, 440), Math.min(670, W / 2 - Math.max(...cards.map(c => c.offsetWidth)) / 2 - 14))
    ry = phone ? Math.min(cy - 74, H - cy - 96, 300) : Math.min(cy - 76 - tall, H - cy - 10 - tall, 330)
    ry = Math.max(120, ry); size = cards.map(c => [c.offsetWidth / 2, c.offsetHeight / 2])
    oval.setAttribute('cx', cx); oval.setAttribute('cy', cy); oval.setAttribute('rx', rx); oval.setAttribute('ry', ry)
  }
  const g = $('canvas', hero).getContext('2d')
  let frame = 0
  const draw = () => {
    const ease = 1 - (1 - intro) ** 4, grow = .82 + .18 * ease, spin = turn + sy * .0011 - (1 - ease) * .5
    cards.forEach((c, i) => {
      const a = spin + i / cards.length * Math.PI * 2 - Math.PI / 2
      const x = cx + Math.cos(a) * rx * grow, y = cy + Math.sin(a) * ry * grow
      c.style.transform = `translate3d(${(x - size[i][0]).toFixed(1)}px,${(y - size[i][1]).toFixed(1)}px,0) rotate(${(Math.cos(a) * 7).toFixed(2)}deg)`
      c.style.opacity = Math.min(1, ease * 1.6)
      // a card lights up when a signal reaches it
      c.classList.toggle('hit', intro === 1 && !still && dots.some((_, k) => Math.cos(turn * 7 + k * 2.1 - a) > .985))
    })
    if (frame++ % 2 === 0) ball(g, 248, 94, turnBy(turn * 9 + .6, .35), turn * 9, 0, true)
    dots.forEach((d, i) => {
      const a = turn * 7 + i * 2.1
      d.setAttribute('cx', cx + Math.cos(a) * rx); d.setAttribute('cy', cy + Math.sin(a) * ry)
    })
  }
  const tick = t => {
    if (!live) return
    const dt = Math.min(50, t - last); last = t
    intro = Math.min(1, intro + dt / 1500); turn += dt * .000052; sy += (scrollY - sy) * Math.min(1, dt / 130)
    draw(); requestAnimationFrame(tick)
  }
  measure(); draw()
  addEventListener('resize', () => { measure(); frame = 0; draw() })
  document.fonts?.ready.then(() => { measure(); frame = 0; draw() })
  if (!still) new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !live) { live = true; hero.classList.remove('asleep'); last = performance.now(); requestAnimationFrame(tick) }
    else if (!e.isIntersecting) { live = false; hero.classList.add('asleep') }
  }).observe(hero)
}

// portrait drifts a little as the page moves
const pic = $('.por img')
if (pic && !still) {
  let queued = false
  const move = () => { queued = false; const b = pic.parentElement.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) pic.style.setProperty('--py', (((b.top + b.height / 2) / innerHeight - .5) * 20).toFixed(1) + 'px') }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(move) } }, { passive: true }); move()
}

// the replay stops at the approval step until the visitor decides
const run = $('.run')
if (run) {
  const steps = $$('li', run), ask = $('.ask', run), note = $('footer span', run), again = $('footer > button', run), last = steps[4]
  let timers = []
  const later = (f, ms) => timers.push(setTimeout(f, still ? 0 : ms))
  const on = i => { steps[i].classList.add('on'); if (i) steps[i - 1].classList.add('done') }
  const start = () => {
    timers.forEach(clearTimeout); timers = []
    steps.forEach(s => s.classList.remove('on', 'done', 'no')); ask.hidden = again.hidden = true
    note.textContent = 'Agents are working'
    on(0); later(() => on(1), 1300); later(() => on(2), 2700)
    later(() => { on(3); ask.hidden = false; note.textContent = 'Waiting for you' }, 4500)
  }
  const decide = yes => {
    ask.hidden = true; again.hidden = false
    if (yes) { steps[3].classList.add('done'); note.textContent = 'Fix applied and checked'; later(() => { on(4); later(() => last.classList.add('done'), 700) }, 500) }
    else { steps[3].classList.add('no'); note.textContent = 'Fix rejected. Nothing was changed.' }
    again.focus({ preventScroll: true })
  }
  $('.yes', run).onclick = () => decide(true); $('.nope', run).onclick = () => decide(false); again.onclick = start
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); start() } }, { threshold: .4 }).observe(run)
}

// project tabs
const tabs = $$('[role=tab]')
const pick = b => {
  tabs.forEach(t => { const me = t === b; t.setAttribute('aria-selected', me); t.tabIndex = me ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !me })
  const bar = b.parentElement; bar.scrollTo({ left: b.offsetLeft - bar.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' })
}
tabs.forEach((t, i) => {
  t.onclick = () => pick(t)
  t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus() } }
})

// tools globe: turns by itself, follows the hand, keeps the speed of a throw, and jumps open on a tap
const globe = $('.globe')
if (globe) {
  const tiles = $$('li', globe), spots = spread(tiles.length), g = $('canvas', globe).getContext('2d'), now = $('.now', globe), depth = []
  const calm = still ? [0, 0] : [.00026, .00005]          // how fast it turns when nobody touches it
  let m = turnBy(.4, .3), vx = still ? 0 : .0075, vy = still ? 0 : -.002, rx, ry, big
  let open = still ? 1 : 0, push = 0, time = 0, last = 0, live = false, held = false, over = false, px, py, pt, moved, front = -1, frame = 0
  const measure = () => {
    const w = globe.clientWidth, h = globe.clientHeight; big = w > 720
    rx = big ? Math.min(w / 2 - 90, 500) : w / 2 - 38; ry = big ? h / 2 - 78 : h / 2 - 66
  }
  const draw = () => {
    const speed = Math.hypot(vx, vy), wide = open * (1 + Math.min(.16, speed * 14))
    let best = -2, who = 0
    spots.forEach((p, i) => {
      const [x, y, z] = at3(m, p), s = (.74 + .36 * z) * Math.min(1, .3 + open * .7), f = (z + 1) / 2
      tiles[i].style.transform = `translate3d(${(x * rx * wide).toFixed(1)}px,${(y * ry * wide - (big ? 0 : 14)).toFixed(1)}px,0) scale(${s.toFixed(3)})`
      tiles[i].style.opacity = (Math.min(1, open * 2) * (.1 + .9 * f ** 1.25)).toFixed(3)
      const d = Math.round(f * 20) * 5; if (depth[i] !== d) tiles[i].style.zIndex = depth[i] = d
      const score = z - Math.abs(x) * .4 - Math.abs(y) * .4; if (score > best) { best = score; who = i }
    })
    if (who !== front) { tiles[front]?.classList.remove('near'); front = who; tiles[who].classList.add('near'); now.textContent = tiles[who].textContent }
    if (frame++ % 2 === 0) ball(g, 440, 176 * Math.min(1.1, .4 + open * .6), m, time, Math.min(.5, speed * 45), root.classList.contains('dark'))
  }
  const tick = t => {
    if (!live) return
    const dt = Math.min(40, t - last); last = t; time += dt * .00045
    if (!held) {
      const k = 1 - Math.exp(-dt / 750), slow = over ? .25 : 1
      vx += (calm[0] * slow - vx) * k; vy += (calm[1] * slow - vy) * k
      m = mul(turnBy(vx * dt, vy * dt), m)
    } else if (t - pt > 60) vx = vy = 0
    push += ((1 - open) * .00009 - push * .0075) * dt; open = Math.max(0, open + push * dt)   // a spring that settles at 1
    draw(); requestAnimationFrame(tick)
  }
  globe.onpointerdown = e => { if (e.button) return; held = true; moved = 0; px = e.clientX; py = e.clientY; pt = performance.now(); vx = vy = 0; globe.setPointerCapture(e.pointerId); globe.classList.add('held') }
  globe.onpointermove = e => {
    over = e.pointerType === 'mouse'
    if (!held) return
    const t = performance.now(), dt = Math.max(8, t - pt), dx = (e.clientX - px) / rx, dy = e.pointerType === 'mouse' ? (e.clientY - py) / ry : 0
    moved += Math.abs(e.clientX - px) + Math.abs(e.clientY - py); px = e.clientX; py = e.clientY; pt = t
    m = mul(turnBy(dx, -dy), m); const cap = v => Math.max(-.014, Math.min(.014, v))
    vx = cap(vx * .4 + dx / dt * .6); vy = cap(vy * .4 - dy / dt * .6); if (still) draw()
  }
  const drop = tap => { if (!held) return; held = false; globe.classList.remove('held'); if (still) vx = vy = 0; else if (tap && moved < 6) { push = .0042; vx = .009 } }
  globe.onpointerup = () => drop(true); globe.onpointercancel = () => drop(false); globe.onpointerleave = () => { over = false }
  globe.onkeydown = e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]
    if (!d) return
    e.preventDefault()
    if (still) { m = mul(turnBy(d[0] * .3, d[1] * .3), m); draw() } else { vx = d[0] * .004; vy = d[1] * .004 }
  }
  addEventListener('resize', () => { measure(); draw() })
  measure(); draw()
  if (!still) new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !live) { live = true; last = performance.now(); requestAnimationFrame(tick) } else if (!e.isIntersecting) live = false
  }, { threshold: .15 }).observe(globe)
}

// numbers count up the first time they are seen
if (!still) {
  const count = new IntersectionObserver(es => es.forEach(({ isIntersecting, target: e }) => {
    if (!isIntersecting) return
    count.unobserve(e)
    const full = e.textContent, to = parseInt(full), rest = full.slice(String(to).length), t0 = performance.now()
    const go = t => { const p = Math.min(1, Math.max(0, t - t0) / 1100); e.textContent = Math.round(to * (1 - (1 - p) ** 3)) + rest; if (p < 1) requestAnimationFrame(go); else e.textContent = full }
    requestAnimationFrame(go)
  }), { threshold: 1 })
  $$('.facts dt, .loop dt').filter(e => /^\d{2,}(\D|$)/.test(e.textContent)).forEach(e => count.observe(e))
}

// the light in the contact panel follows the pointer
const panel = $('.panel')
if (panel && !still) panel.onpointermove = e => {
  const b = panel.getBoundingClientRect()
  panel.style.setProperty('--gx', ((e.clientX - b.left) / b.width - .5) * 60 + '%'); panel.style.setProperty('--gy', ((e.clientY - b.top) / b.height - 1) * 45 + '%')
}
