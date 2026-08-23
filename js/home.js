/* ============================================================
   LUXY — home.js
   cinematic hero · drag carousel · categories · pinned archive ·
   hotspots · journal teaser
   ============================================================ */
import { PRODUCTS, CATEGORIES, LOOKS, HOTSPOTS, ARTICLES, MONEY, bySlug } from './data.js';
import { mountShell, productCard, initReveals, initMagnetic, fadeImgs, img, reduced, hasGSAP, $, $$ } from './shell.js';

mountShell('index.html');

/* ---------------- hero cinema ---------------- */
function initHero(){
  const imgEl = $('[data-hero-img]');
  const lines = $$('.hero-title .hl > i');
  const fades = $$('[data-hero-fade]');
  if (!hasGSAP || reduced){
    imgEl.style.opacity = 1; imgEl.style.transform = 'none';
    lines.forEach(i => i.style.transform = 'none');
    fades.forEach(f => f.style.opacity = 1);
    return;
  }
  gsap.set(imgEl, { opacity:0, scale:1.06 });
  gsap.timeline({ defaults:{ ease:'power4.out' } })
    .to(imgEl, { opacity:1, scale:1, duration:2.2, ease:'power2.out' }, 0)
    .from('.nav', { y:-24, opacity:0, duration:.8 }, .3)
    .to(lines, { y:0, duration:1.25, stagger:.12 }, .55)
    .from(fades, { opacity:0, y:18, duration:.9, stagger:.1 }, 1.05);

  /* scroll parallax — image drifts, headline lifts */
  gsap.to(imgEl, {
    yPercent:12, ease:'none',
    scrollTrigger:{ trigger:'[data-hero]', start:'top top', end:'bottom top', scrub:true },
  });
  gsap.to('.hero-title', {
    yPercent:-30, opacity:.25, ease:'none',
    scrollTrigger:{ trigger:'[data-hero]', start:'top top', end:'bottom 40%', scrub:true },
  });
}

/* ---------------- new arrivals drag carousel ---------------- */
const NEW_SLUGS = ['oversized-wool-coat','structured-leather-bag','wide-leg-trousers','silk-evening-shirt','minimal-leather-boots','cashmere-knit'];
function initCarousel(){
  const view = $('[data-car-view]'); if (!view) return;
  const track = $('[data-car-track]');
  track.innerHTML = NEW_SLUGS.map(s => productCard(bySlug(PRODUCTS, s))).join('');
  const bar = $('[data-car-bar]');

  let x = 0, target = 0, max = 0, dragging = false, startX = 0, startT = 0, vel = 0, lastX = 0, raf;
  const measure = () => max = Math.max(0, track.scrollWidth - view.clientWidth);
  const render = () => {
    track.style.transform = `translate3d(${-x}px,0,0)`;
    if (bar) bar.style.width = max ? `${20 + (x / max) * 80}%` : '100%';
  };
  const clamp = () => target = Math.min(Math.max(target, 0), max);

  const step = () => {
    if (!dragging){ target += vel; vel *= .94; clamp(); }
    x += (target - x) * (dragging ? .35 : .085);
    render();
    if (!dragging && (Math.abs(target - x) > .05 || Math.abs(vel) > .05)) raf = requestAnimationFrame(step);
    else if (dragging) raf = requestAnimationFrame(step);
    else raf = null;
  };
  const wake = () => { measure(); if (!raf) raf = requestAnimationFrame(step); };

  view.addEventListener('pointerdown', e => {
    dragging = true; startX = e.clientX; startT = x; vel = 0; lastX = e.clientX;
    view.classList.add('dragging'); view.setPointerCapture(e.pointerId); wake();
  });
  view.addEventListener('pointermove', e => {
    if (!dragging) return;
    vel = (lastX - e.clientX) * 1.15; lastX = e.clientX;
    target = startT + (startX - e.clientX); clamp(); wake();
  });
  const drop = () => { dragging = false; view.classList.remove('dragging'); wake(); };
  view.addEventListener('pointerup', drop);
  view.addEventListener('pointercancel', drop);

  /* trackpad / wheel horizontal */
  view.addEventListener('wheel', e => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!d) return;
    e.preventDefault();
    target += d; vel = 0; clamp(); wake();
  }, { passive:false });

  /* arrows */
  const page = () => view.clientWidth * .72;
  $('[data-car-prev]').addEventListener('click', () => { target -= page(); vel = 0; clamp(); wake(); });
  $('[data-car-next]').addEventListener('click', () => { target += page(); vel = 0; clamp(); wake(); });
  window.addEventListener('resize', () => { measure(); clamp(); render(); });
  measure();
  /* suppress click after a real drag */
  view.addEventListener('click', e => { if (Math.abs(x - startT) > 8 && e.target.closest('a')) e.preventDefault(); }, true);
}

/* ---------------- categories ---------------- */
function initCats(){
  const hrefs = { women:'shop.html?for=women', men:'shop.html?for=men',
    accessories:'shop.html?cat=Accessories', footwear:'shop.html?cat=Footwear' };
  $('[data-cats]').innerHTML = CATEGORIES.map(c => `
    <a class="cat rv" href="${hrefs[c.slug]}" data-cursor="SHOP" aria-label="Shop ${c.name}">
      <img src="${img(c.img, 1)}" alt="${c.name} category — LUXY" loading="lazy" decoding="async">
      <span class="cat-arr"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
      <div class="cat-cap"><h3><span>${c.cap}</span>${c.name}</h3></div>
    </a>`).join('');
}

/* ---------------- archive pinned horizontal ---------------- */
function initArchive(){
  const host = $('[data-arc]'); if (!host) return;
  const track = $('[data-arc-track]');
  track.innerHTML = LOOKS.map(l => `
    <div class="arc-look" id="look-${l.n}">
      <div class="imgbox"><img src="${img(l.img, 0)}" alt="Look ${l.n} — ${l.title}" loading="lazy" decoding="async"></div>
      <span class="arc-num" aria-hidden="true">${l.n}</span>
      <div class="arc-meta">
        <span class="label">LOOK ${l.n} — THE AUTUMN ARCHIVE</span>
        <h3>${l.title}</h3>
        <ul>${l.items.map(s => `<li>${bySlug(PRODUCTS, s).name}</li>`).join('')}</ul>
        <a class="lnk" href="collection.html#look-${l.n}" data-cursor="VIEW">SHOP THE LOOK <span class="arr">→</span></a>
      </div>
    </div>`).join('');
  $('[data-arc-progress]').innerHTML = LOOKS.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  const dots = $$('[data-arc-progress] i');

  const wide = window.matchMedia('(min-width:1025px)');
  if (hasGSAP && window.ScrollTrigger && !reduced && wide.matches){
    const dist = () => track.scrollWidth - host.clientWidth + 40;
    gsap.to(track, {
      x: () => -dist(), ease:'none',
      scrollTrigger:{
        trigger:host, pin:true, scrub:1, end:() => '+=' + dist(),
        invalidateOnRefresh:true,
        onUpdate(self){
          const i = Math.min(LOOKS.length - 1, Math.round(self.progress * (LOOKS.length - 1)));
          dots.forEach((d, j) => d.classList.toggle('on', j === i));
        },
      },
    });
  } else {
    track.style.overflowX = 'auto';
  }
}

/* ---------------- hotspots ---------------- */
function initHotspots(){
  const host = $('[data-stl]'); if (!host) return;
  host.insertAdjacentHTML('beforeend', HOTSPOTS.map(h => {
    const p = bySlug(PRODUCTS, h.slug);
    return `<div class="hot" style="left:${h.x}%;top:${h.y}%">
      <button aria-label="Show ${p.name}" data-hot style="position:absolute;inset:0;border-radius:50%"></button>
      <div class="hot-card" role="dialog" aria-label="${p.name}">
        <span class="label" style="color:var(--taupe);font-size:.56rem">● ${h.tag}</span>
        <h4 style="margin-top:.3rem">${p.name}</h4>
        <p>${MONEY(p.price)}</p>
        <a class="lnk" href="product.html?p=${p.slug}">VIEW PIECE <span class="arr">→</span></a>
      </div>
    </div>`;
  }).join(''));
  host.addEventListener('click', e => {
    const b = e.target.closest('[data-hot]');
    if (b){
      const hot = b.parentElement, was = hot.classList.contains('open');
      $$('.hot.open', host).forEach(o => o.classList.remove('open'));
      if (!was) hot.classList.add('open');
    } else if (!e.target.closest('.hot-card')) $$('.hot.open', host).forEach(o => o.classList.remove('open'));
  });
}

/* ---------------- journal teaser ---------------- */
function initJournal(){
  const picks = [ARTICLES[0], ARTICLES[1], ARTICLES[4]];
  $('[data-jgrid]').innerHTML = picks.map(a => `
    <a class="jcard rv" href="article.html?a=${a.slug}" data-cursor="READ">
      <div class="imgbox"><img src="${img(a.img, 1)}" alt="${a.title}" loading="lazy" decoding="async"></div>
      <div class="jcard-meta">
        <span class="label">${a.kicker} — ${a.read}</span>
        <h3>${a.title.charAt(0)}${a.title.slice(1).toLowerCase()}</h3>
      </div>
    </a>`).join('');
}

/* ---------------- boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  initCarousel(); initCats(); initArchive(); initHotspots(); initJournal();
  fadeImgs(); initReveals(); initMagnetic(); initHero();
});
