/* ============================================================
   LUXY — product.js
   gallery + crossfades · zoom lightbox · sticky info · options ·
   accordions · complete the look
   ============================================================ */
import { PRODUCTS, LOOKS, MONEY, bySlug } from './data.js';
import { mountShell, productCard, initReveals, fadeImgs, addToBag, inWish, img, $, $$ } from './shell.js';

const slug = new URLSearchParams(location.search).get('p');
const p = bySlug(PRODUCTS, slug) || PRODUCTS[0];
document.title = `${p.name.charAt(0) + p.name.slice(1).toLowerCase()} — LUXY`;

const sel = { color:p.colors[0].n, size:null };

/* gallery views: studio / detail / alternate / on-model
   thumbs use files that actually exist in assets/img */
const VIEWS = [
  { src:img(p.img, 0),   th:img(p.img, 1),   alt:`${p.name} — studio view` },
  { src:`assets/img/${p.img}-d.webp`,  th:`assets/img/${p.img}-d.webp`,  alt:`${p.name} — detail` },
  { src:`assets/img/${p.img}-d2.webp`, th:`assets/img/${p.img}-d2.webp`, alt:`${p.name} — fabric close-up` },
  { src:img(p.model, 0), th:img(p.model, 1), alt:`${p.name} — worn` },
];

function mount(){
  $('[data-pdp]').innerHTML = `
    <div class="pdp-gal rv">
      <nav class="crumbs" aria-label="Breadcrumb">
        <a href="index.html">LUXY</a><span>/</span><a href="shop.html">SHOP</a><span>/</span><a href="shop.html?cat=${p.cat}">${p.cat.toUpperCase()}</a><span>/</span><span>${p.name}</span>
      </nav>
      <div class="gal-main imgbox" data-cursor="ZOOM" data-zoom title="Click to open fullscreen">
        <img data-gal-img src="${VIEWS[0].src}" alt="${VIEWS[0].alt}" fetchpriority="high">
      </div>
      <div class="gal-thumbs" role="tablist" aria-label="Product views">
        ${VIEWS.map((v, i) => `<button role="tab" class="${i ? '' : 'on'}" data-view="${i}" aria-label="View ${i + 1}: ${v.alt.split('—')[1].trim()}" aria-selected="${!i}"><img src="${v.th}" alt=""></button>`).join('')}
      </div>
    </div>

    <div class="pdp-info rv">
      <span class="label"><span class="rule"></span>${p.collection} · ${p.cat.toUpperCase()}</span>
      <h1>${p.name}</h1>
      <div class="pdp-price">${MONEY(p.price)}${p.compareAt ? `<s>${MONEY(p.compareAt)}</s>` : ''}</div>
      <p class="pdp-desc">“${p.desc}”</p>

      <div class="opt-label">COLOR <span data-color-name>${sel.color}</span></div>
      <div class="swatches" role="radiogroup" aria-label="Color">
        ${p.colors.map((c, i) => `<button class="sw ${i ? '' : 'on'}" role="radio" aria-checked="${!i}" data-color="${c.n}" style="background:${c.h}" aria-label="${c.n}"></button>`).join('')}
      </div>

      <div class="opt-label">SIZE <button class="size-guide" data-size-guide>SIZE GUIDE →</button></div>
      <div class="sizes" role="radiogroup" aria-label="Size">
        ${p.sizes.map(s => `<button class="sz ${p.soldOut.includes(s) ? 'out' : ''}" role="radio" aria-checked="false" data-size="${s}" ${p.soldOut.includes(s) ? 'aria-disabled="true"' : ''}>${s}</button>`).join('')}
      </div>

      <div class="pdp-cta">
        <button class="btn solid" data-add-bag style="width:100%" data-cursor="ADD">ADD TO BAG <span class="arr">→</span></button>
        <span class="wishrow"><button class="lnk wish ${inWish(p.slug) ? 'on' : ''}" data-wish="${p.slug}" aria-pressed="${inWish(p.slug)}">
          <svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:${inWish(p.slug) ? 'currentColor' : 'none'};stroke:currentColor;stroke-width:1.5"><path d="M12 20.3 4.7 13a5 5 0 1 1 7.1-7l.2.3.2-.3a5 5 0 1 1 7.1 7Z"/></svg>
          <span data-wish-txt>${inWish(p.slug) ? 'SAVED TO WISHLIST' : 'SAVE TO WISHLIST'}</span>
        </button></span>
      </div>
      <p class="model-note">MODEL IS 178CM AND WEARS SIZE S</p>

      <div class="acc" style="margin-top:1.8rem" id="shipping">
        ${[
          ['DESCRIPTION', `${p.desc} ${p.fit}`],
          ['MATERIAL & CARE', `${p.material} ${p.care}`],
          ['SHIPPING & RETURNS', 'Complimentary carbon-balanced shipping on all orders, dispatched within 48 hours from our Copenhagen atelier. 30-day returns — unworn, tags attached. Duties included for EU, UK and US.'],
          ['SIZE & FIT', `${p.fit} If you sit between sizes, the atelier recommends the smaller of the two. Model is 178cm and wears size S.`],
        ].map(([t, b]) => `
          <div class="acc-item">
            <button class="acc-q" aria-expanded="false">${t}<span class="pm" aria-hidden="true">+</span></button>
            <div class="acc-a"><div><p>${b}</p></div></div>
          </div>`).join('')}
      </div>
    </div>`;

  /* gallery switching — crossfade */
  const main = $('[data-gal-img]');
  $$('.gal-thumbs button').forEach(b => b.addEventListener('click', () => {
    const v = VIEWS[+b.dataset.view];
    $$('.gal-thumbs button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      gsap.to(main, { opacity:0, duration:.18, onComplete(){
        main.src = v.src; main.alt = v.alt;
        gsap.to(main, { opacity:1, duration:.45 });
      }});
    } else { main.src = v.src; main.alt = v.alt; main.classList.add('ld'); }
  }));

  /* zoom lightbox */
  $('[data-zoom]').addEventListener('click', () => {
    const z = document.createElement('div');
    z.className = 'zoom on'; z.setAttribute('role','dialog'); z.setAttribute('aria-label','Image zoom');
    z.innerHTML = `<img src="${main.src}" alt="${main.alt}"><button class="s-close" aria-label="Close">CLOSE ✕</button><span class="zoom-hint">HOVER TO ZOOM · CLICK ANYWHERE TO CLOSE</span>`;
    document.body.append(z);
    const zi = $('img', z);
    z.addEventListener('pointermove', e => {
      zi.style.transformOrigin = `${(e.clientX / innerWidth) * 100}% ${(e.clientY / innerHeight) * 100}%`;
      zi.style.transform = 'scale(1.7)';
    });
    z.addEventListener('click', () => z.remove());
    document.addEventListener('keydown', function esc(ev){ if (ev.key === 'Escape'){ z.remove(); document.removeEventListener('keydown', esc); } });
  });

  /* options */
  $$('.sw').forEach(b => b.addEventListener('click', () => {
    $$('.sw').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    sel.color = b.dataset.color; $('[data-color-name]').textContent = sel.color;
  }));
  $$('.sz:not(.out)').forEach(b => b.addEventListener('click', () => {
    $$('.sz').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    sel.size = b.dataset.size;
  }));
  $('[data-size-guide]').addEventListener('click', () => {
    const item = $$('.acc-item')[3];
    openAcc(item); item.scrollIntoView({ behavior:'smooth', block:'center' });
  });

  /* add to bag — morph to ADDED ✓ */
  const add = $('[data-add-bag]');
  add.addEventListener('click', () => {
    const size = sel.size || p.sizes.find(s => !p.soldOut.includes(s));
    addToBag(p.slug, size, sel.color);
    add.classList.add('added'); const orig = add.innerHTML;
    add.innerHTML = 'ADDED ✓';
    setTimeout(() => { add.classList.remove('added'); add.innerHTML = orig; }, 1500);
  });

  /* wishlist copy sync (shell handles the toggle) */
  $('[data-wish]').addEventListener('click', () => setTimeout(() => {
    const on = inWish(p.slug);
    $('[data-wish-txt]').textContent = on ? 'SAVED TO WISHLIST' : 'SAVE TO WISHLIST';
  }, 0));

  /* accordions */
  const openAcc = item => {
    const open = item.classList.toggle('open');
    $('.acc-q', item).setAttribute('aria-expanded', open);
  };
  $$('.acc-item').forEach(item => $('.acc-q', item).addEventListener('click', () => openAcc(item)));
}

/* complete the look — pieces from the same archive look, else featured */
function mountCtl(){
  const look = LOOKS.find(l => l.items.includes(p.slug));
  let pool = look ? look.items.filter(s => s !== p.slug) : [];
  PRODUCTS.filter(x => x.slug !== p.slug && !pool.includes(x.slug))
    .sort((a, b) => (b.featured - a.featured))
    .forEach(x => pool.push(x.slug));
  $('[data-ctl]').innerHTML = pool.slice(0, 4).map(s => productCard(bySlug(PRODUCTS, s))).join('');
  fadeImgs($('[data-ctl]')); initReveals($('[data-ctl]'));
}

document.addEventListener('DOMContentLoaded', () => {
  mountShell('shop.html');
  mount(); mountCtl();
  fadeImgs(); initReveals();
});
