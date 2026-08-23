/* ============================================================
   LUXY — shell.js — shared runtime mounted on every page
   lenis · nav variant · mobile menu · circular cursor · toast ·
   reveals · magnetic · image fade · page fade transitions ·
   state (bag/wishlist/recents) · global card delegation ·
   search overlay · bag drawer
   ============================================================ */
import { PRODUCTS, ARTICLES, SUGGESTED, MONEY, bySlug, K } from './data.js';

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const hasGSAP = typeof window.gsap !== 'undefined';
export const isFine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];

export const img = (name, w) => `assets/img/${name}${w ? '@800' : ''}.webp`;

/* ---------------- state ---------------- */
const read = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
export const getBag = () => read(K.bag);
export const getWish = () => read(K.wish);
export const getRecent = () => read(K.recent);
const write = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); syncCounts(); };
export function addToBag(slug, size, color, qty = 1){
  const p = bySlug(PRODUCTS, slug); if (!p) return;
  size = size || p.sizes.find(s => !p.soldOut.includes(s)) || p.sizes[0];
  color = color || p.colors[0].n;
  const bag = getBag();
  const hit = bag.find(i => i.slug === slug && i.size === size && i.color === color);
  hit ? hit.qty = Math.min(9, hit.qty + qty) : bag.push({ slug, size, color, qty });
  write(K.bag, bag);
  pulse('.bag-count');
  renderBag();
}
export function toggleWish(slug){
  const w = getWish(); const i = w.indexOf(slug);
  i > -1 ? w.splice(i, 1) : w.push(slug);
  write(K.wish, w);
  pulse('.wish-count');
  return i === -1;   /* true = now saved */
}
export const inWish = slug => getWish().includes(slug);
export function syncCounts(){
  const n = getBag().reduce((a, i) => a + i.qty, 0);
  $$('.bag-count').forEach(el => el.textContent = n);
  $$('.wish-count').forEach(el => el.textContent = getWish().length || '');
}
function pulse(sel){
  $$(sel).forEach(el => { el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); });
}
export function pushRecent(q){
  const r = getRecent().filter(x => x.toLowerCase() !== q.toLowerCase());
  r.unshift(q); localStorage.setItem(K.recent, JSON.stringify(r.slice(0, 5)));
}

/* ---------------- toast ---------------- */
let toastT;
export function toast(msg){
  let t = $('.toast');
  if (!t){ t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ---------------- product card ---------------- */
export function productCard(p, { eager = false } = {}){
  const href = `product.html?p=${p.slug}`;
  return `
  <article class="pcard rv" data-slug="${p.slug}">
    <a class="pc-media" href="${href}" data-cursor="VIEW" aria-label="View ${p.name}">
      <div class="imgbox"><img src="${img(p.img, 1)}" alt="${p.name} — ${p.cat}" ${eager ? '' : 'loading="lazy"'} decoding="async"></div>
      <div class="imgbox alt" aria-hidden="true"><img src="assets/img/${p.img}-d.webp" alt="" loading="lazy" decoding="async"></div>
    </a>
    <button class="pc-wish wish ${inWish(p.slug) ? 'on' : ''}" data-wish="${p.slug}" aria-pressed="${inWish(p.slug)}" aria-label="Save ${p.name} to wishlist">
      <svg viewBox="0 0 24 24"><path d="M12 20.3 4.7 13a5 5 0 1 1 7.1-7l.2.3.2-.3a5 5 0 1 1 7.1 7Z"/></svg>
    </button>
    <div class="pc-quick">
      <button class="btn tight" data-add="${p.slug}">QUICK ADD</button>
      <a class="pc-view" href="${href}" aria-label="Open ${p.name}"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></a>
    </div>
    <a class="pc-info" href="${href}">
      <span class="pc-name">${p.name}</span>
      <span class="pc-cat">${p.cat} · ${p.collection}</span>
      <span class="pc-row">
        <span class="pc-price">${MONEY(p.price)}${p.compareAt ? ` <s>${MONEY(p.compareAt)}</s>` : ''}</span>
        <span class="pc-dots">${p.colors.slice(0, 4).map(c => `<i style="background:${c.h}" title="${c.n}"></i>`).join('')}</span>
      </span>
    </a>
  </article>`;
}

/* ---------------- shell markup ---------------- */
const NAVLINKS = [
  ['shop.html?sort=new', 'NEW IN'], ['shop.html?for=women', 'WOMEN'], ['shop.html?for=men', 'MEN'],
  ['shop.html?cat=Accessories', 'ACCESSORIES'], ['collection.html', 'COLLECTIONS'], ['journal.html', 'JOURNAL'],
];
const ICONS = {
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  user:   '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5"/></svg>',
  heart:  '<svg viewBox="0 0 24 24"><path d="M12 20.3 4.7 13a5 5 0 1 1 7.1-7l.2.3.2-.3a5 5 0 1 1 7.1 7Z"/></svg>',
  bag:    '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12.2a1.6 1.6 0 0 1-1.6 1.3H7.8a1.6 1.6 0 0 1-1.6-1.3Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
  x:      '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>',
};

export function mountShell(active = ''){
  const home = document.body.classList.contains('over-dark');
  document.body.insertAdjacentHTML('afterbegin', `
  <header class="nav ${home ? '' : 'brand-col'}">
    <a class="brand" href="index.html" data-cursor="HOME">LUXY</a>
    <nav class="nav-links" aria-label="Primary">
      ${NAVLINKS.map(([h, l]) => `<a href="${h}" ${h.startsWith(active) ? 'aria-current="page"' : ''}>${l}</a>`).join('')}
    </nav>
    <div class="nav-acts">
      <button class="na" data-open-search data-cursor="TYPE" aria-label="Search">${ICONS.search}<span class="na-txt">SEARCH</span></button>
      <a class="na" href="account.html" aria-label="Account">${ICONS.user}<span class="na-txt">ACCOUNT</span></a>
      <a class="na" href="wishlist.html" aria-label="Wishlist">${ICONS.heart}<span class="wish-count"></span></a>
      <button class="na nbag" data-open-bag aria-label="Open bag">${ICONS.bag}<span class="na-txt">BAG&nbsp;(<b class="bag-count">0</b>)</span></button>
      <button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>
  <nav class="mmenu" aria-label="Mobile">
    ${NAVLINKS.map(([h, l], i) => `<a href="${h}">${l}<small>0${i + 1}</small></a>`).join('')}
    <a href="shop.html">SHOP ALL<small>ALL 11</small></a>
    <div class="mmeta"><span>WEAR YOUR PRESENCE</span><span>FW26</span></div>
  </nav>

  <div class="veil" data-veil></div>

  <div class="search" data-search role="dialog" aria-modal="true" aria-label="Search">
    <div class="search-top">
      <span class="label"><span class="rule"></span>SEARCH LUXY</span>
      <button class="s-close" data-close-all>${ICONS.x}&nbsp;CLOSE</button>
    </div>
    <div class="search-in">
      <div class="s-field">
        ${ICONS.search}
        <input type="search" data-s-input placeholder="WHAT ARE YOU LOOKING FOR?" aria-label="What are you looking for?" autocomplete="off">
      </div>
      <div class="s-suggests" data-s-suggests></div>
    </div>
    <div class="s-block" data-s-block></div>
  </div>

  <aside class="bag" data-bag role="dialog" aria-modal="true" aria-label="Your bag">
    <div class="bag-head">
      <h3>YOUR BAG (<span class="bag-count">0</span>)</h3>
      <button class="bag-close" data-close-all aria-label="Close bag">${ICONS.x}</button>
    </div>
    <div class="bag-items" data-bag-items></div>
    <div class="bag-foot" data-bag-foot hidden>
      <div class="bf-row"><span>SUBTOTAL</span><b data-bag-sub>$0</b></div>
      <div class="bf-row"><span>SHIPPING</span><span>COMPLIMENTARY</span></div>
      <p class="bf-note">Duties included · 30-day returns · Carbon-balanced delivery</p>
      <div class="bf-row total"><span>TOTAL</span><b data-bag-total>$0</b></div>
      <a class="btn solid" href="checkout.html" data-cursor="GO">CHECKOUT <span class="arr">→</span></a>
      <a class="bag-cont" href="shop.html" data-close-all>CONTINUE SHOPPING</a>
    </div>
  </aside>`);

  const yr = 2026;
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="footer">
    <div class="container">
      <div class="foot-top">
        <div>
          <div class="foot-brand">LUXY</div>
          <p>Contemporary silhouettes designed for a life in motion. Wear your presence.</p>
          <form class="foot-news" data-news>
            <input type="email" placeholder="Email for the occasional letter" aria-label="Email address" required>
            <button type="submit" data-cursor="JOIN">JOIN</button>
          </form>
        </div>
        <div class="foot-col">
          <h4>SHOP</h4>
          <a href="shop.html?sort=new">NEW IN</a>
          <a href="shop.html?for=women">WOMEN</a>
          <a href="shop.html?for=men">MEN</a>
          <a href="shop.html?cat=Footwear">FOOTWEAR</a>
          <a href="shop.html">SHOP ALL</a>
        </div>
        <div class="foot-col">
          <h4>HOUSE</h4>
          <a href="collection.html">SS26 COLLECTION</a>
          <a href="journal.html">JOURNAL</a>
          <a href="about.html">ABOUT</a>
          <a href="about.html#sustainability">SUSTAINABILITY</a>
        </div>
        <div class="foot-col">
          <h4>CARE</h4>
          <a href="product.html?p=oversized-wool-coat#shipping">SHIPPING &amp; RETURNS</a>
          <a href="account.html">MY ACCOUNT</a>
          <a href="wishlist.html">SAVED FOR LATER</a>
        </div>
      </div>
      <div class="foot-bar">
        <span>© ${yr} LUXY · DESIGNED IN COPENHAGEN</span>
        <span>MILAN — PARIS — COPENHAGEN</span>
        <span>HTML · CSS · VANILLA JS · GSAP</span>
      </div>
    </div>
  </footer>`);
  syncCounts();
  initShellBehavior();
}

/* ---------------- overlays ---------------- */
const lockScroll = on => window.__lenis ? (on ? window.__lenis.stop() : window.__lenis.start())
                                       : document.documentElement.style.overflow = on ? 'hidden' : '';
function anyOpen(){ return $('.bag.on') || $('.search.on') || document.body.classList.contains('menu-open'); }
export function closeAll(){
  $('.bag.on')?.classList.remove('on');
  $('.search.on')?.classList.remove('on');
  document.body.classList.remove('menu-open');
  $('[data-veil]')?.classList.remove('on');
  lockScroll(false);
}
function openSearch(){
  closeAll();
  const s = $('[data-search]'); s.classList.add('on'); lockScroll(true);
  renderSearchHome();
  setTimeout(() => $('[data-s-input]', s)?.focus(), 120);
}
function openBag(){ closeAll(); renderBag(); $('.bag').classList.add('on'); $('[data-veil]').classList.add('on'); lockScroll(true); }

/* ---------------- search ---------------- */
function renderSearchHome(){
  $('[data-s-suggests]').innerHTML = SUGGESTED.map(s => `<button class="s-chip" data-s-chip="${s}">${s}</button>`).join('');
  const rec = getRecent();
  $('[data-s-block]').innerHTML = `
    ${rec.length ? `<p class="label"><span class="rule"></span>RECENT SEARCHES</p>
      <div class="s-suggests" style="margin-bottom:2rem">${rec.map(r => `<button class="s-chip" data-s-chip="${r}">${r.toUpperCase()}</button>`).join('')}</div>` : ''}
    <p class="label"><span class="rule"></span>POPULAR NOW</p>
    <div class="s-results">${PRODUCTS.filter(p => p.featured).slice(0, 4).map(sHit).join('')}</div>`;
}
const sHit = p => `
  <a class="s-hit" href="product.html?p=${p.slug}" data-close-all>
    <div class="imgbox"><img src="${img(p.img, 1)}" alt="${p.name}" loading="lazy"></div>
    <h4>${p.name}</h4><p>${p.cat} · ${MONEY(p.price)}</p>
  </a>`;
function runSearch(q){
  const host = $('[data-s-block]');
  q = q.trim();
  if (!q){ renderSearchHome(); return; }
  const t = q.toLowerCase();
  const hits = PRODUCTS.filter(p => (p.name + ' ' + p.cat + ' ' + p.collection).toLowerCase().includes(t));
  const arts = ARTICLES.filter(a => (a.title + ' ' + a.kicker).toLowerCase().includes(t));
  host.innerHTML = `
    <p class="label"><span class="rule"></span>${hits.length + arts.length} RESULT${hits.length + arts.length === 1 ? '' : 'S'} FOR “${q.toUpperCase()}”</p>
    ${hits.length ? `<div class="s-results" style="margin-bottom:2rem">${hits.map(sHit).join('')}</div>` : ''}
    ${arts.map(a => `<a class="s-hit" href="article.html?a=${a.slug}" data-close-all style="display:block;border-top:1px solid var(--line);padding-block:.9rem">
        <span class="label" style="color:var(--taupe)">${a.kicker}</span>
        <h4 style="font-family:var(--serif);font-size:1.3rem;text-transform:uppercase;letter-spacing:.02em;margin-top:.3rem;font-weight:400">${a.title}</h4></a>`).join('')}
    ${!hits.length && !arts.length ? `<p class="s-empty">Nothing found — try “coat”, “silk” or “boots”.</p>` : ''}`;
  fadeImgs(host);
}

/* ---------------- bag ---------------- */
export function bagTotals(){
  const items = getBag().map(i => ({ ...i, p: bySlug(PRODUCTS, i.slug) })).filter(i => i.p);
  const sub = items.reduce((a, i) => a + i.p.price * i.qty, 0);
  return { items, sub, total: sub };
}
export function renderBag(){
  const { items, sub, total } = bagTotals();
  const host = $('[data-bag-items]'); if (!host) return;
  $('[data-bag-foot]').hidden = !items.length;
  if (!items.length){
    host.innerHTML = `<div class="bag-empty"><p>Your bag is empty.</p>
      <span class="label" style="color:var(--ink-faint)">NOTHING CHOSEN YET</span>
      <a class="btn" href="shop.html" data-close-all style="justify-self:center">SHOP NEW SEASON <span class="arr">→</span></a></div>`;
  } else {
    host.innerHTML = items.map(i => `
      <div class="bitem" data-key="${i.slug}|${i.size}|${i.color}">
        <a class="imgbox" href="product.html?p=${i.slug}" data-close-all><img src="${img(i.p.img, 1)}" alt="${i.p.name}"></a>
        <div>
          <div class="bi-name">${i.p.name}</div>
          <div class="bi-meta">${i.color} · SIZE ${i.size}</div>
          <div class="bi-row">
            <span class="qty"><button data-qty="-1" aria-label="Decrease quantity">−</button><b>${i.qty}</b><button data-qty="1" aria-label="Increase quantity">+</button></span>
            <span class="bi-price">${MONEY(i.p.price * i.qty)}</span>
          </div>
          <div class="bi-links">
            <button data-save-later>SAVE FOR LATER</button>
            <button data-remove>REMOVE</button>
          </div>
        </div>
      </div>`).join('');
  }
  $('[data-bag-sub]').textContent = MONEY(sub);
  $('[data-bag-total]').textContent = MONEY(total);
  fadeImgs(host);
}
function bagAction(btn){
  const row = btn.closest('[data-key]'); if (!row) return;
  const [slug, size, color] = row.dataset.key.split('|');
  const bag = getBag();
  const i = bag.findIndex(x => x.slug === slug && x.size === size && x.color === color);
  if (i < 0) return;
  if (btn.dataset.qty){ bag[i].qty = Math.min(9, Math.max(1, bag[i].qty + (+btn.dataset.qty))); }
  else if (btn.hasAttribute('data-remove')){ bag.splice(i, 1); toast('REMOVED FROM BAG'); }
  else if (btn.hasAttribute('data-save-later')){ bag.splice(i, 1); if (!inWish(slug)) toggleWish(slug); toast('SAVED FOR LATER'); }
  write(K.bag, bag); renderBag();
}

/* ---------------- image fade (blur-up lite) ---------------- */
export function fadeImgs(scope = document){
  $$('img', scope).forEach(im => {
    if (im.dataset.fi) return; im.dataset.fi = '1';
    if (im.complete && im.naturalWidth) im.classList.add('ld');
    else im.addEventListener('load', () => im.classList.add('ld'), { once:true });
  });
}

/* ---------------- shell behavior ---------------- */
function initShellBehavior(){
  /* nav scrolled */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive:true }); onScroll();

  /* openers / closers */
  document.addEventListener('click', e => {
    const openS = e.target.closest('[data-open-search]');
    const openB = e.target.closest('[data-open-bag]');
    const close = e.target.closest('[data-close-all]');
    const burger = e.target.closest('.burger');
    if (openS){ openSearch(); return; }
    if (openB){ openBag(); return; }
    if (burger){ document.body.classList.toggle('menu-open'); $('[data-veil]').classList.toggle('on', document.body.classList.contains('menu-open')); lockScroll(document.body.classList.contains('menu-open')); burger.setAttribute('aria-expanded', document.body.classList.contains('menu-open')); return; }
    if (close){ if (close.tagName === 'A') return; closeAll(); return; }   /* links marked data-close-all: let them navigate */
    if (e.target === $('[data-veil]')) closeAll();

    /* wishlist hearts — global */
    const w = e.target.closest('[data-wish]');
    if (w){
      e.preventDefault();
      const on = toggleWish(w.dataset.wish);
      $$(`[data-wish="${w.dataset.wish}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop');
      toast(on ? 'SAVED TO WISHLIST' : 'REMOVED FROM WISHLIST');
      $$(`[data-wishlist-host]`).forEach(h => h.dispatchEvent(new CustomEvent('luxy:refresh')));
      return;
    }
    /* quick add — global */
    const a = e.target.closest('[data-add]');
    if (a){
      e.preventDefault();
      addToBag(a.dataset.add, a.dataset.size, a.dataset.color);
      const p = bySlug(PRODUCTS, a.dataset.add);
      toast(`ADDED — ${p.name}`);
      a.classList.add('added'); const orig = a.textContent; a.textContent = 'ADDED ✓';
      setTimeout(() => { a.classList.remove('added'); a.textContent = orig; }, 1400);
      return;
    }
    /* bag item actions */
    if (e.target.closest('[data-qty],[data-remove],[data-save-later]')) bagAction(e.target.closest('button'));
    /* newsletter */
    const nf = e.target.closest('[data-news] button');
    if (nf){ e.preventDefault(); const inp = nf.closest('form').querySelector('input'); if (inp.reportValidity()){ toast('WELCOME TO THE LETTERS'); inp.value = ''; } }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && anyOpen()) closeAll(); });

  /* search input */
  const si = $('[data-s-input]');
  si?.addEventListener('input', () => runSearch(si.value));
  si?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && si.value.trim()){ pushRecent(si.value.trim()); runSearch(si.value); }
  });
  document.addEventListener('click', e => {
    const chip = e.target.closest('[data-s-chip]');
    if (chip){ pushRecent(chip.dataset.sChip); si.value = chip.dataset.sChip; runSearch(si.value); }
  });

  fadeImgs();
}

/* ---------------- cursor ---------------- */
export const CURSOR_SEL = 'a, button, input, select, textarea, summary, label, [role="button"], [data-cursor]';
function initCursor(){
  if (reduced || !isFine || !hasGSAP) return;
  document.body.insertAdjacentHTML('afterbegin', '<div class="cursor" aria-hidden="true"><span class="cur-label"></span></div>');
  const dot = $('.cursor'), label = $('.cur-label');
  document.documentElement.classList.add('has-cursor');
  const xTo = gsap.quickTo(dot, 'x', { duration:.25, ease:'power3' });
  const yTo = gsap.quickTo(dot, 'y', { duration:.25, ease:'power3' });
  window.addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); }, { passive:true });
  document.addEventListener('mouseleave', () => gsap.to(dot, { opacity:0, duration:.2 }));
  document.addEventListener('mouseenter', () => gsap.to(dot, { opacity:1, duration:.2 }));
  document.addEventListener('pointerover', e => {
    const hit = e.target.closest(CURSOR_SEL); if (!hit) return;
    const word = hit.dataset?.cursor;
    if (word && word !== 'true'){ label.textContent = word; dot.classList.add('is-labelled'); dot.classList.remove('is-hover'); }
    else dot.classList.add('is-hover');
  });
  document.addEventListener('pointerout', e => {
    const hit = e.target.closest(CURSOR_SEL); if (!hit) return;
    if (e.relatedTarget && hit.contains(e.relatedTarget)) return;
    dot.classList.remove('is-hover', 'is-labelled');
  });
  window.addEventListener('pointerdown', () => dot.classList.add('is-down'));
  window.addEventListener('pointerup', () => dot.classList.remove('is-down'));
}

/* ---------------- reveals / magnetic / lenis / transitions ---------------- */
export function initReveals(scope = document){
  const els = $$('.rv', scope).filter(el => !el.dataset.rvd);
  if (!els.length) return;
  if (reduced || !('IntersectionObserver' in window)){ els.forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
  els.forEach(el => el.dataset.rvd = '1');
  const io = new IntersectionObserver(entries => entries.forEach((en, i) => {
    if (!en.isIntersecting) return;
    const el = en.target; io.unobserve(el);
    if (hasGSAP) gsap.to(el, { opacity:1, y:0, duration:1, ease:'power3.out', delay:(i % 6) * .05 });
    else { el.style.opacity = 1; el.style.transform = 'none'; }
  }), { threshold:.12, rootMargin:'0px 0px -4% 0px' });
  els.forEach(el => io.observe(el));
}
export function initMagnetic(scope = document){
  if (reduced || !isFine || !hasGSAP) return;
  scope.querySelectorAll('[data-magnetic]:not([data-magd])').forEach(el => {
    el.dataset.magd = '1';
    const xTo = gsap.quickTo(el, 'x', { duration:.35, ease:'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration:.35, ease:'power3' });
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * .2);
      yTo((e.clientY - r.top - r.height / 2) * .28);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}
function initLenis(){
  if (reduced || typeof window.Lenis === 'undefined'){ document.documentElement.classList.add('no-motion'); return; }
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp:.11, smoothWheel:true });
  window.__lenis = lenis;
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
function initTransitions(){
  if (reduced) return;
  document.body.style.opacity = 0;
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity .5s var(--ease)';
    document.body.style.opacity = 1;
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href$=".html"], a[href*=".html?"], a[href*=".html#"]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (a.hasAttribute('data-close-all')) closeAll();
    e.preventDefault();
    document.body.style.transition = 'opacity .28s ease';
    document.body.style.opacity = 0;
    setTimeout(() => location.href = a.href, 260);
  });
}

initLenis();
initCursor();
initTransitions();
