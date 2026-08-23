/* ============================================================
   LUXY — pages.js — one engine for the lighter pages
   collection · journal · article · wishlist · account
   (body[data-page] decides what mounts)
   ============================================================ */
import { PRODUCTS, LOOKS, ARTICLES, MONEY, bySlug, K } from './data.js';
import { mountShell, productCard, initReveals, fadeImgs, getWish, addToBag, toast, img, $, $$ } from './shell.js';

const page = document.body.dataset.page;
const NAVKEY = { collection:'collection.html', journal:'journal.html', article:'journal.html' }[page] || '';
mountShell(NAVKEY);

const titleCase = s => s.split(' ').map(w => w.length <= 3 && w !== 'OF' && w !== 'THE' ? w : w.charAt(0) + w.slice(1).toLowerCase()).join(' ').replace(/\bOf\b|\bThe\b|\bFor\b|\bAnd\b|\bA\b|\bIn\b|\bOn\b/g, m => m.toLowerCase());

/* ---------------- COLLECTION ---------------- */
function initCollection(){
  $('[data-looks]').innerHTML = LOOKS.map(l => `
    <div class="look rv" id="look-${l.n}">
      <div class="imgbox"><img src="${img(l.img, 0)}" alt="Look ${l.n} — ${l.title}" loading="lazy" decoding="async"></div>
      <div>
        <span class="look-num" aria-hidden="true">${l.n}</span>
        <h3>${l.title}</h3>
        <p class="lede">${l.text}</p>
        <div class="look-prods">
          ${l.items.map(s => { const p = bySlug(PRODUCTS, s); return `<a href="product.html?p=${p.slug}">${p.name}<span>${MONEY(p.price)}</span></a>`; }).join('')}
        </div>
        <button class="btn" data-look-add="${l.n}" data-cursor="ADD ALL">ADD LOOK TO BAG <span class="arr">→</span></button>
      </div>
    </div>`).join('');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-look-add]'); if (!b) return;
    const look = LOOKS.find(l => l.n === b.dataset.lookAdd);
    look.items.forEach(s => { const p = bySlug(PRODUCTS, s); addToBag(s, p.sizes[0] === 'ONE SIZE' ? 'ONE SIZE' : undefined, undefined, 1); });
    toast(`LOOK ${look.n} ADDED — ${look.items.length} PIECES`);
  });
}

/* ---------------- JOURNAL ---------------- */
function initJournal(){
  const [feat, ...rest] = ARTICLES;
  $('[data-jfeat]').innerHTML = `
    <a class="imgbox rv" href="article.html?a=${feat.slug}" data-cursor="READ"><img src="${img(feat.img, 0)}" alt="${feat.title}"></a>
    <div class="rv">
      <span class="label" style="color:var(--taupe)">${feat.kicker} — FEATURED STORY</span>
      <h2>${feat.title}</h2>
      <p class="lede">${feat.lede}</p>
      <a class="lnk" href="article.html?a=${feat.slug}">READ THE STORY <span class="arr">→</span></a>
      <p class="label" style="margin-top:1.4rem;color:var(--ink-faint)">${feat.author} · ${feat.date} · ${feat.read} READ</p>
    </div>`;
  $('[data-jlist]').innerHTML = rest.map(a => `
    <a class="jcard rv" href="article.html?a=${a.slug}" data-cursor="READ">
      <div class="imgbox"><img src="${img(a.img, 1)}" alt="${a.title}" loading="lazy" decoding="async"></div>
      <div class="jcard-meta">
        <span class="label">${a.kicker} — ${a.read}</span>
        <h3>${titleCase(a.title)}</h3>
      </div>
    </a>`).join('');
}

/* ---------------- ARTICLE ---------------- */
function initArticle(){
  const a = bySlug(ARTICLES, new URLSearchParams(location.search).get('a')) || ARTICLES[0];
  document.title = `${titleCase(a.title)} — LUXY Journal`;
  const mid = Math.ceil(a.body.length / 2);
  const rel = ARTICLES.filter(x => x.slug !== a.slug).slice(0, 2);
  $('[data-article]').innerHTML = `
  <section class="art-hero">
    <div class="imgbox"><img src="${img(a.img, 0)}" alt="${a.title}" fetchpriority="high"></div>
    <div class="container art-hero-in">
      <span class="label rv" style="color:var(--cream-dim)"><span class="rule"></span>${a.kicker}</span>
      <h1 class="rv">${a.title}</h1>
      <div class="art-meta rv"><span>BY ${a.author}</span><span>${a.date}</span><span>${a.read} READ</span></div>
    </div>
  </section>
  <div class="container">
    <div class="art-body">
      ${a.body.slice(0, mid).map(p => `<p class="rv">${p}</p>`).join('')}
      <blockquote class="pull rv">“${a.pull}”</blockquote>
      ${a.body.slice(mid).map(p => `<p class="rv">${p}</p>`).join('')}
      <figure class="art-fig rv">
        <div class="imgbox"><img src="${img(ARTICLES[(ARTICLES.indexOf(a) + 1) % ARTICLES.length].img, 1)}" alt="Related editorial photograph" loading="lazy"></div>
        <figcaption>PHOTOGRAPHED FOR LUXY — 2026</figcaption>
      </figure>
    </div>
    <div class="rel sec" style="padding-top:0">
      <span class="label rv"><span class="rule"></span>READ NEXT</span>
      <div class="jlist" style="margin-top:1.6rem">
        ${rel.map(r => `
          <a class="jcard rv" href="article.html?a=${r.slug}" data-cursor="READ">
            <div class="imgbox"><img src="${img(r.img, 1)}" alt="${r.title}" loading="lazy"></div>
            <div class="jcard-meta"><span class="label">${r.kicker} — ${r.read}</span><h3>${titleCase(r.title)}</h3></div>
          </a>`).join('')}
      </div>
    </div>
  </div>`;
}

/* ---------------- WISHLIST ---------------- */
function wishGrid(host){
  const saved = getWish().map(s => bySlug(PRODUCTS, s)).filter(Boolean);
  host.innerHTML = saved.length
    ? `<div class="pgrid" style="padding-top:0">${saved.map(p => productCard(p)).join('')}</div>`
    : `<div class="empty">
        <span class="label" style="justify-self:center"><span class="rule"></span>YOUR SHORTLIST</span>
        <h2>NOTHING SAVED<br>YET<em class="h-serif" style="font-size:.6em">.</em></h2>
        <a class="btn solid" href="shop.html" data-cursor="SHOP" style="justify-self:center">EXPLORE COLLECTION <span class="arr">→</span></a>
      </div>`;
  fadeImgs(host); initReveals(host);
}
function initWishlist(){
  const host = $('[data-wishlist-host]');
  wishGrid(host);
  host.addEventListener('luxy:refresh', () => wishGrid(host));
}

/* ---------------- ACCOUNT ---------------- */
function initAccount(){
  const DEMO = [
    { num:'LXY-19855', date:'2026-07-30', status:'DELIVERED', total:1120, items:[{ slug:'oversized-wool-coat', qty:1, size:'S', color:'CHARCOAL' }, { slug:'minimal-belt', qty:1, size:'M', color:'BLACK' }] },
    { num:'LXY-19204', date:'2026-05-14', status:'DELIVERED', total:540, items:[{ slug:'minimal-leather-boots', qty:1, size:'40', color:'BLACK' }] },
    { num:'LXY-20712', date:'2026-08-20', status:'SHIPPED', total:380, items:[{ slug:'cashmere-knit', qty:1, size:'M', color:'CREAM' }] },
  ];
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem(K.orders)) || []; } catch {}
  const all = [...orders.map(o => ({ ...o, real:true })), ...DEMO];
  $('[data-orders]').innerHTML = all.length ? all.map(o => `
    <div class="order rv">
      <b>#${o.num}</b>
      <span>${o.date} · ${o.items.reduce((a, i) => a + i.qty, 0)} PIECE(S)</span>
      <span>${MONEY(o.total)}</span>
      <span class="ostat ${o.status.toLowerCase()}">${o.status}</span>
    </div>`).join('') : `<div class="empty"><h2>No orders yet.</h2></div>`;

  /* tabs */
  $('[data-acct-nav]').addEventListener('click', e => {
    const b = e.target.closest('[data-pane]'); if (!b) return;
    $$('[data-pane]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    $$('[data-pane-host]').forEach(h => h.classList.toggle('on', h.dataset.paneHost === b.dataset.pane));
    if (b.dataset.pane === 'wishlist'){
      const host = $('[data-acct-wish]');
      const saved = getWish().map(s => bySlug(PRODUCTS, s)).filter(Boolean);
      host.innerHTML = saved.length ? saved.map(p => productCard(p)).join('') : '<p class="no-res">Nothing saved yet — tap the ♡ on any piece.</p>';
      fadeImgs(host);
    }
  });
  document.addEventListener('click', e => {
    const d = e.target.closest('[data-demo]'); if (d){ e.preventDefault(); toast('SAVED — PROTOTYPE'); }
    const t = e.target.closest('[data-tgl]');
    if (t){ t.classList.toggle('on'); t.setAttribute('aria-checked', t.classList.contains('on')); }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  ({ collection:initCollection, journal:initJournal, article:initArticle, wishlist:initWishlist, account:initAccount })[page]?.();
  fadeImgs(); initReveals();
});
