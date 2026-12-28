// Makes the website in the "site" folder. Needs only Node.js, no packages. Run: node build.mjs
import fs from 'node:fs'
import crypto from 'node:crypto'
import { site, hackathon, hero, about, jobs, awards, projects, homeTabs, college, tools, skills } from './src/content.mjs'

const out = 'site'
const read = f => fs.readFileSync(f, 'utf8')
const write = (f, s) => { fs.mkdirSync(`${out}/${f}`.replace(/\/[^/]*$/, ''), { recursive: true }); fs.writeFileSync(`${out}/${f}`, s) }
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

fs.copyFileSync('src/stax-logo.svg', `${out}/img/stax-logo.svg`)
const css = read('src/style.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n+/g, '')
const js = read('src/main.js')
const ver = crypto.createHash('md5').update(js).digest('hex').slice(0, 8)
const pic = crypto.createHash('md5').update(fs.readFileSync(`${out}/favicon.png`)).digest('hex').slice(0, 6)
write('main.js', js)

// width and height of every image, so nothing jumps while the page loads
const dim = f => {
  const b = fs.readFileSync(`${out}/img/${f}.webp`), t = b.toString('latin1', 12, 16)
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1] }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
}
const img = (f, alt, extra = 'loading="lazy" decoding="async"') => {
  const [w, h] = dim(f)
  const set = fs.existsSync(`${out}/img/${f}-m.webp`) ? ` srcset="/img/${f}-m.webp 900w, /img/${f}.webp ${w}w" sizes="(max-width:720px) 160vw, 1000px"` : ''
  return `<img src="/img/${f}.webp"${set} width="${w}" height="${h}" alt="${esc(alt)}" ${extra}>`
}

const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 5 8-5"/>',
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4 4-6 8-6s7.400 2 8 6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 4v4.500h4.500"/>', out: '<path d="M7 17 17 7M8 7h9v9"/>',
}
const ic = (n, c = '') => `<svg class="ic ${n} ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`
const brand = n => `<svg class="br" viewBox="0 0 24 24" aria-hidden="true">${read(`src/icons/${n}.svg`).match(/<path[^>]*>/)[0].replace(/\/?>$/, '/>')}</svg>`
const go = ic('arrow', 'go')
// all tool icons in one file, so the page itself stays small
const sheet = `<svg xmlns="http://www.w3.org/2000/svg">${tools.map(([i]) => `<symbol id="${i}" viewBox="0 0 24 24">${brand(i).match(/<path.*\/>/)[0]}</symbol>`).join('')}</svg>`
const icons = crypto.createHash('md5').update(sheet).digest('hex').slice(0, 6)
write('icons.svg', sheet)
const ext = 'target="_blank" rel="noopener"'
const ico = p => p.img
  ? `<span class="ico"><img src="/img/${p.img}.${p.img === 'stax-logo' ? 'svg' : 'webp'}" alt="" width="46" height="46" loading="lazy"></span>`
  : `<span class="ico" style="background:${p.icon}" aria-hidden="true">${p.letter}</span>`
const tags = a => `<ul class="tags">${a.map(t => `<li>${t}</li>`).join('')}</ul>`
const media = (p, eager) => p.phones
  ? `<div class="stage" style="--tint:${p.tint}">${p.phones.map(([f, a]) => `<div class="ph">${img(f, a)}</div>`).join('')}</div>`
  : `<div class="win">${img(p.shot, p.alt)}</div>`
const mark = j => `<span class="mk"><img src="/img/${j.logo[0]}" width="${j.logo[1]}" height="${j.logo[2]}" alt=""></span>`
const by = id => projects.find(p => p.id === id)
const social = [['github', 'GitHub', site.links.github], ['linkedin', 'LinkedIn', site.links.linkedin], ['leetcode', 'LeetCode', site.links.leetcode]]

const page = (path, title, desc, body) => {
  const here = '/' + path
  const nav = [['/', 'Home', 'home'], ['/about/', 'About', 'user'], ['/projects/', 'Projects', 'grid']]
  const abs = site.url
    ? `<link rel="canonical" href="${site.url}${here}"><meta property="og:url" content="${site.url}${here}"><meta property="og:image" content="${site.url}/og.jpg"><meta name="twitter:card" content="summary_large_image">` : ''
  const who = { '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: site.role, worksFor: { '@type': 'Organization', name: 'Kyndryl' }, alumniOf: 'Kalasalingam Academy of Research and Education', sameAs: Object.values(site.links), ...(site.url && { url: site.url }) }
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${title}</title><meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${esc(desc)}">${abs}<link rel="icon" href="/favicon.ico?v=${pic}" sizes="16x16 32x32 48x48"><link rel="icon" href="/favicon.png?v=${pic}" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=${pic}"><meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#0f0d11" media="(prefers-color-scheme:dark)">
<script>{let t;try{t=localStorage.theme}catch{}t||=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';document.documentElement.className='js'+(t=='dark'?' dark':'')}</script>
<link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/sans.woff2" as="font" type="font/woff2" crossorigin><style>${css}</style><script type="application/ld+json">${JSON.stringify(who)}</script></head>
<body><a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="me" href="/" aria-label="${site.name}, home"><img src="/img/avatar.webp?v=${pic}" width="52" height="52" alt=""><span>${site.name}</span></a>
<nav class="nav" aria-label="Main">${nav.map(([h, t, i]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${ic(i)}${t}</a>`).join('')}<button id="theme" type="button" aria-label="Switch between light and dark">${ic('moon')}${ic('sun')}</button></nav>
<a class="btn hey" href="mailto:${site.email}">${ic('mail')}<b>Say hello</b></a></header>
<main id="main">${body}
<section class="end"><div class="panel r"><h2>Let's build something</h2><p>Have an idea about AI agents, a project, or a role? I would like to hear about it.</p><a class="btn" href="mailto:${site.email}">${ic('mail')}${site.email}</a></div>
<footer class="foot"><span>© ${new Date().getFullYear()} ${site.name}</span><ul>${social.map(([i, t, h]) => `<li><a href="${h}" ${ext} aria-label="${t}">${brand(i)}</a></li>`).join('')}</ul></footer></section></main>
<script src="/main.js?v=${ver}" type="module"></script></body></html>`
}

// ---------- home
// The cards on the ring. Each one is a small live drawing, not a picture.
const card = (cls, inner, href, label) => href
  ? `<a class="orb" href="${href}" aria-label="${label}"${href.startsWith('http') ? ' ' + ext : ''}><span class="${cls}">${inner}</span></a>`
  : `<div class="orb" aria-hidden="true"><span class="${cls}">${inner}</span></div>`
const tile = (n, c) => card('t-icon', `<span style="color:${c}">${brand(n)}</span>`)

// an orchestrator sends work to its agents
const agents = [[24, 26], [84, 16], [146, 30], [150, 82], [92, 100], [28, 84]]
const net = `<svg viewBox="0 0 172 116">${agents.map(([x, y]) => `<path d="M86 58 ${x} ${y}"/>`).join('')}</svg><b class="hub"></b>${agents.map(([x, y], i) => `<i style="left:${x}px;top:${y}px;--d:${i * .45}s"></i><u style="--x:${x - 86}px;--y:${y - 58}px;--d:${i * .45}s"></u>`).join('')}`
// one square for each LeetCode problem: 36 easy, 121 medium, 29 hard
const solved = [36, 121, 29], total = solved.reduce((a, b) => a + b)
const squares = `<svg viewBox="0 0 154 29">${Array.from({ length: total }, (_, i) => `<rect class="${i < solved[0] ? 'e' : i < solved[0] + solved[1] ? 'm' : 'h'}" x="${Math.floor(i / 6) * 5}" y="${i % 6 * 5}" width="4" height="4" rx="1"/>`).join('')}</svg>`
const wave = Array.from({ length: 19 }, (_, i) => `<i style="--h:${(.25 + .75 * Math.abs(Math.sin(i * .9) * Math.cos(i * .37))).toFixed(2)};--d:${(-i * .17).toFixed(2)}s"></i>`).join('')
const tick = '<svg class="ic" viewBox="0 0 24 24"><path d="m5 13 4.500 4.500L19 7.500"/></svg>'
const ring = [
  card('t-stat hot', `<b>${hackathon.rank}</b><small>in the world, ${hackathon.name}</small>`, '#work', `${hackathon.rank} in the world, ${hackathon.name}`),
  card('t-net', net, '/projects/#behave', 'Behave, a team of AI agents'),
  tile('python', '#3b82c4'),
  card('t-term', `<i style="--n:0">read_logs()${tick}</i><i style="--n:1">find_cause()${tick}</i><i style="--n:2">ask_human()<em></em></i>`, '/projects/#behave', 'How the agents in Behave work'),
  card('t-stat t-apps', '<span><i></i><i></i><i></i><u>+</u></span><small><b>3+ apps</b>on Play Store and Amazon</small>', '/projects/#ecocrops', '3+ apps on Play Store and Amazon'),
  card('t-wave', wave, '/projects/#voicex', 'VoiceX, a voice AI'),
  tile('flutter', '#0b8fd6'),
  card('t-orb', '<canvas width="248" height="248"></canvas>', '/projects/#scanmybody', 'My published research in deep learning'),
  card('t-stat t-code', `<b>${total}</b>${squares}<small>LeetCode problems solved</small>`, site.links.leetcode, `${total} LeetCode problems solved`),
  card('t-ok', `<b>Run this fix?</b><span><i>Approve</i><i>${tick}Approved</i></span><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6.500 1.500L9.500 19z"/></svg>`, '#work', 'Try approving a fix yourself'),
  tile('microsoftazure', '#0f82d8'),
].join('')

const steps = [
  ['Incident', 'The payment API starts to return errors.'],
  ['Orchestrator agent', 'Reads the incident and picks the specialists it needs.'],
  ['Specialist agents', 'Follow the logs and code to the cause: the database ran out of connections.'],
  ['Your approval', 'The agents propose a fix. Nothing changes until a person says yes.'],
  ['Fixed and checked', 'Error rate went from 10% to 0% with 50 requests at the same time.'],
]
const behave = by('behave')
const home = `
<section class="hero" aria-label="Introduction"><div class="ring"><svg aria-hidden="true"><ellipse/><circle r="3.500"/><circle r="3.500"/><circle r="3.500"/></svg>${ring}</div>
<div class="hero-c"><h1>${hero.lines.map((l, i) => `<span class="hi" style="--i:${i}">${l}</span>`).join(' ')}</h1><p class="hi" style="--i:2">${hero.sub}</p><div class="btns hi" style="--i:3"><a class="btn" href="#work">See my work ${go}</a></div></div></section>

<section><div class="trio"><div class="r"><h2>A little about me</h2><p>${about.short}</p><a class="btn line" href="/about/">More about me ${go}</a></div>
<figure class="por r" style="--i:1">${img('rakul-suit', 'Portrait of K S Rakul in a black suit')}<figcaption>${site.name}<span>${site.place}</span></figcaption></figure>
<div class="say r" style="--i:2"><h2>Say hello</h2><ul><li><a class="chip" href="mailto:${site.email}"><i>${ic('mail')}</i>${site.email}</a></li>${social.map(([i, t, h]) => `<li><a class="chip" href="${h}" ${ext}><i>${brand(i)}</i>${t}</a></li>`).join('')}</ul></div></div></section>

<section class="alt" id="work"><div class="loop"><div class="r"><p class="badge"><b>${hackathon.rank}</b>${hackathon.line}</p><h2>Behave: agents that ask before they act</h2><p class="lead">AI agents find why an application broke and prepare the fix. A person makes the decision. Try it: you are the one who approves.</p>
<dl>${behave.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><a class="btn" href="/projects/#behave">See Behave ${go}</a></div>
<div class="run r" style="--i:1"><header>Payment incident<small>Replay of a real test</small></header><ol>${steps.map(([a, b], i) => `<li><div><b>${a}</b><p>${b}</p></div><i></i></li>`).join('')}</ol><footer><span role="status">Agents are working</span><div class="ask" hidden><button class="btn yes" type="button">Approve fix</button><button class="btn line nope" type="button">Reject</button></div><button type="button" hidden>${ic('again')}Replay</button></footer></div></div></section>

<section class="center"><div class="r"><h2>Things I've built</h2><p class="lead">Real screens from working projects</p></div>
<div class="tabs r" style="--i:1"><div role="tablist" aria-label="Projects">${homeTabs.map((id, i) => `<button role="tab" type="button" id="t-${id}" aria-controls="p-${id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${ico(by(id))}${by(id).name}</button>`).join('')}</div></div>
<div class="r" style="--i:2">${homeTabs.map(by).map((p, i) => `<article class="pane" role="tabpanel" id="p-${p.id}" aria-labelledby="t-${p.id}"${i ? ' hidden' : ''}><header><h3>${p.name}</h3><p>${p.line}</p><a class="more" href="/projects/#${p.id}"><span>Details</span>${go}</a></header>${media(p)}</article>`).join('')}</div>
<p class="r" style="margin-top:28px"><a class="more" href="/projects/"><span>All projects</span>${go}</a></p></section>

<section class="alt"><div class="head r"><div><h2>Where I've worked</h2><p class="lead">From mobile apps to AI agents</p></div><a class="more" href="/about/#experience"><span>Full story</span>${go}</a></div>
<div>${jobs.map(j => `<a class="row r" href="/about/#${j.id}">${mark(j)}<div><h3>${j.company}</h3><small>${j.when}</small></div><p>${j.role}</p>${tags(j.tags)}</a>`).join('')}</div></section>

<section><div class="head r"><div><h2>Recognition</h2></div></div><ul class="aw">${awards.map(a => `<li class="r"><b>${a.big}</b><div><h3>${a.title}</h3><p>${a.note}</p></div></li>`).join('')}</ul></section>

<section class="center alt"><div class="r"><h2>Tools I use</h2><p class="lead">The stack behind my agents, apps and research, and it keeps growing</p></div>
<div class="globe r" tabindex="0" role="group" aria-label="Tools I use, shown on a turning globe. The arrow keys turn it"><span class="glow" aria-hidden="true"></span><canvas width="440" height="440" aria-hidden="true"></canvas><ul>${tools.map(([i, t, c]) => `<li style="--c:${c}"><span><svg class="br" viewBox="0 0 24 24" aria-hidden="true"><use href="/icons.svg?v=${icons}#${i}"/></svg><b>${t}</b></span></li>`).join('')}</ul><p class="now" aria-hidden="true"></p></div></section>`
write('index.html', page('', `${site.name}, ${site.role}`, site.description, home))

// ---------- about
write('about/index.html', page('about/', `About ${site.name}`, `The story of ${site.name}: agentic AI at Kyndryl, published apps, IEEE research and hackathons.`, `
<section class="page"><h1 class="r">I like AI that<br>earns your trust</h1></section>
<section class="bio"><div class="r">${img('rakul-sofa', 'K S Rakul sitting on a grey sofa in a burgundy shirt, next to a shelf of plants', 'fetchpriority="high"')}</div><div class="r" style="--i:1">${about.long.map(p => `<p>${p}</p>`).join('')}<div class="btns"><a class="btn" href="/projects/">See my projects ${go}</a><a class="btn line" href="${site.links.linkedin}" ${ext}>${brand('linkedin')}LinkedIn</a></div></div></section>
<section class="alt" id="experience"><h2 class="r" style="margin-bottom:40px">Experience and education</h2>${jobs.map(j => `<article class="job r" id="${j.id}"><div>${mark(j)}<h3>${j.company}</h3><p>${j.role}</p><small>${j.when}</small></div><div><ul class="pts">${j.points.map(x => `<li>${x}</li>`).join('')}</ul>${tags(j.tags)}</div></article>`).join('')}</section>
<section><h2 class="r" style="margin-bottom:36px">Recognition</h2><ul class="aw">${awards.map(a => `<li class="r"><b>${a.big}</b><div><h3>${a.title}</h3><p>${a.note}</p></div></li>`).join('')}</ul></section>
<section class="alt"><h2 class="r" style="margin-bottom:36px">What I work with</h2><dl class="sk r">${skills.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`))

// ---------- projects
write('projects/index.html', page('projects/', `Projects by ${site.name}`, 'AI agents, mobile apps and websites built by K S Rakul, with real screens from each one.', `
<div class="pjs"><div class="page" style="padding-inline:var(--gut)"><h1 class="r">Projects</h1><p class="lead r" style="--i:1">AI agents, mobile apps and websites. I have published 3+ apps on the Play Store and Amazon Appstore, and deployed several websites.</p><nav class="jump r" style="--i:2" aria-label="Projects on this page">${projects.map(p => `<a href="#${p.id}">${ico(p)}${p.name}</a>`).join('')}</nav></div>
${projects.map(p => `<section class="pj" id="${p.id}"><div class="pj-h r"><div><h2>${ico(p)}${p.name}</h2><p class="what">${p.line}</p>${tags(p.stack)}${p.links.length ? `<div class="acts">${p.links.map(([t, h], i) => `<a class="btn ${i ? 'line' : ''}" href="${h}" ${ext}>${/GitHub/.test(t) ? brand('github') : /Amazon/.test(t) ? brand('amazon') : ''}${t}</a>`).join('')}</div>` : ''}</div>
<div>${p.text.map(t => `<p>${t}</p>`).join('')}${p.facts.length ? `<dl class="facts">${p.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}</div></div>
<div class="r">${p.more ? `<div class="two"><div class="win keep">${img(p.shot, p.alt)}</div><div class="win keep">${img(p.more.shot, p.more.alt)}</div></div>` : media(p)}</div></section>`).join('')}</div>
<section id="college"><div class="r"><h2>Built in college</h2><p class="lead" style="margin-bottom:34px">Smaller projects where I learned most of this</p></div><ul class="col">${college.map(([a, b, c]) => `<li class="r"><b>${a}</b><p>${b}</p><small>${c}</small></li>`).join('')}</ul></section>`))

write('404.html', page('404', `Page not found, ${site.name}`, 'This page does not exist.', `<section class="page center"><h1>Nothing here</h1><p class="lead">This page does not exist, or it has moved.</p><p style="margin-top:28px"><a class="btn" href="/">Go home ${go}</a></p></section>`))
write('robots.txt', `User-agent: *\nAllow: /\n${site.url ? `Sitemap: ${site.url}/sitemap.xml\n` : ''}`)
if (site.url) write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'about/', 'projects/'].map(p => `<url><loc>${site.url}/${p}</loc></url>`).join('')}</urlset>`)
write('_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/img/*\n  Cache-Control: public, max-age=604800\n`)
console.log('Built. Domain:', site.url || 'not set yet (edit src/content.mjs)')
