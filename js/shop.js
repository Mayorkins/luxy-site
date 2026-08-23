/* ============================================================
   LUXY — shop.js
   filters (category/size/color/price/collection) · sort · grid
   ============================================================ */
import { PRODUCTS, FOR, bySlug } from './data.js';
import { mountShell, productCard, initReveals, fadeImgs, $, $$ } from './shell.js';

mountShell('shop.html');

const params = new URLSearchParams(location.search);
const state = {
  cats:new Set(), sizes:new Set(), colors:new Set(), prices:new Set(), cols:new Set(),
  audience: params.get('for') || null,
  sort: params.get('sort') === 'new' ? 'new' : 'featured',
  catParam: params.get('cat'),
};
if (state.catParam) state.cats.add(state.catParam);

const ALL_CATS = [...new Set(PRODUCTS.map(p => p.cat))];
const ALL_SIZES = [...new Set(PRODUCTS.flatMap(p => p.sizes))].filter(s => s !== 'ONE SIZE');
const ALL_COLORS = new Map(); PRODUCTS.forEach(p => p.colors.forEach(c => ALL_COLORS.set(c.n, c.h)));
const PRICE_BANDS = [['UNDER $200', 0, 200], ['$200 — $500', 200, 500], ['$500 +', 501, 1e5]];
const ALL_COLS = [...new Set(PRODUCTS.map(p => p.collection))];

const GROUPS = [
  ['cats', 'CATEGORY', ALL_CATS.map(c => [c, c])],
  ['sizes', 'SIZE', ALL_SIZES.map(s => [s, s])],
  ['colors', 'COLOR', [...ALL_COLORS.keys()].map(n => [n, n])],
  ['prices', 'PRICE', PRICE_BANDS.map(b => [b[0], b[0]])],
  ['cols', 'COLLECTION', ALL_COLS.map(c => [c, c])],
];

let openGroup = null;

function renderBar(){
  $('[data-filters]').innerHTML = GROUPS.map(([key, label]) => `
    <button class="fbtn ${openGroup === key ? 'on' : ''}" data-group="${key}" aria-expanded="${openGroup === key}">
      ${label}${state[key].size ? ` <span class="cnt">(${state[key].size})</span>` : ''}
    </button>`).join('');
  const panel = $('[data-fpanel]');
  const body = $('[data-fpanel-body]');
  if (!openGroup){ panel.classList.remove('open'); return; }
  const g = GROUPS.find(([k]) => k === openGroup);
  body.innerHTML = g[2].map(([val, lab]) => {
    const on = state[openGroup].has(val);
    const hex = openGroup === 'colors' ? ALL_COLORS.get(val) : null;
    return `<button class="fopt ${on ? 'on' : ''}" data-opt="${val}">${hex ? `<i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${hex};margin-right:.5rem;border:1px solid rgba(0,0,0,.2)"></i>` : ''}${lab}</button>`;
  }).join('');
  panel.classList.add('open');
}

function apply(){
  let list = [...PRODUCTS];
  if (state.audience){ const allow = FOR[state.audience] || []; list = list.filter(p => allow.includes(p.slug)); }
  if (state.cats.size)   list = list.filter(p => state.cats.has(p.cat));
  if (state.cols.size)   list = list.filter(p => state.cols.has(p.collection));
  if (state.sizes.size)  list = list.filter(p => p.sizes.some(s => state.sizes.has(s) && !p.soldOut.includes(s)));
  if (state.colors.size) list = list.filter(p => p.colors.some(c => state.colors.has(c.n)));
  if (state.prices.size) list = list.filter(p => PRICE_BANDS.some(([lab, lo, hi]) => state.prices.has(lab) && p.price >= lo && p.price <= hi));
  if (state.sort === 'new') list = list.filter(Boolean).sort((a, b) => (b.isNew - a.isNew));
  if (state.sort === 'asc')  list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);

  const grid = $('[data-grid]');
  grid.innerHTML = list.length
    ? list.map(p => productCard(p)).join('')
    : `<p class="no-res">Nothing matches that edit — loosen a filter or two.</p>`;
  $('[data-shop-count]').textContent = `${list.length} PIECE${list.length === 1 ? '' : 'S'}`;
  const used = state.cats.size + state.sizes.size + state.colors.size + state.prices.size + state.cols.size + (state.audience ? 1 : 0);
  $('[data-clear]').hidden = !used;

  /* audience banner */
  const forLabel = { women:'WOMEN', men:'MEN' }[state.audience];
  $('[data-shop-title]').innerHTML = forLabel ? `${forLabel}<em class="h-serif" style="font-size:.5em">.</em>` : 'SHOP ALL<em class="h-serif" style="font-size:.5em">.</em>';

  fadeImgs(grid); initReveals(grid);
}

document.addEventListener('DOMContentLoaded', () => {
  const sel = $('[data-sort]'); sel.value = state.sort;
  sel.addEventListener('change', () => { state.sort = sel.value; apply(); });

  $('[data-filters]').addEventListener('click', e => {
    const b = e.target.closest('[data-group]'); if (!b) return;
    openGroup = openGroup === b.dataset.group ? null : b.dataset.group;
    renderBar();
  });
  $('[data-fpanel-body]').addEventListener('click', e => {
    const o = e.target.closest('[data-opt]'); if (!o) return;
    const set = state[openGroup];
    set.has(o.dataset.opt) ? set.delete(o.dataset.opt) : set.add(o.dataset.opt);
    renderBar(); apply();
  });
  $('[data-clear]').addEventListener('click', () => {
    ['cats','sizes','colors','prices','cols'].forEach(k => state[k].clear());
    state.audience = null; renderBar(); apply();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && openGroup){ openGroup = null; renderBar(); } });

  renderBar(); apply();
});
