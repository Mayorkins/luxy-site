/* ============================================================
   LUXY — checkout.js
   4-step flow · validation · order review · confirmation
   (prototype — shaped for a future Stripe Payment Element)
   ============================================================ */
import { PRODUCTS, MONEY, bySlug, K } from './data.js';
import { mountShell, bagTotals, fadeImgs, getBag, syncCounts, toast, $, $$ } from './shell.js';

mountShell();

let step = 1;
let payMethod = 'card';
const F = {};

function showStep(n){
  step = n;
  $$('.co-pane').forEach(pn => pn.classList.toggle('on', +pn.dataset.pane === n));
  renderSteps();
  if (n === 4) renderReview();
  window.scrollTo({ top:0, behavior:'smooth' });
}
function renderSteps(){
  $('[data-steps]').innerHTML = ['01 CONTACT','02 DELIVERY','03 PAYMENT','04 REVIEW']
    .map((t, i) => `<span class="co-step ${i + 1 <= step && step < 5 ? 'on' : ''}">${t}</span>`).join('');
}

function renderSummary(){
  const { items, sub, total } = bagTotals();
  const host = $('[data-co-sum]');
  if (!items.length){
    host.innerHTML = `<h3>ORDER SUMMARY</h3><p class="lede" style="font-size:.85rem">Your bag is empty.</p>
      <a class="btn" href="shop.html" style="margin-top:1.2rem">SHOP NEW SEASON <span class="arr">→</span></a>`;
    return;
  }
  const express = state.ship === 'express';
  const shipCost = express ? 24 : 0;
  host.innerHTML = `
    <h3>ORDER SUMMARY</h3>
    ${items.map(i => `
      <div class="co-item">
        <div class="imgbox"><img src="assets/img/${i.p.img}@800.webp" alt="${i.p.name}"></div>
        <div><h4>${i.p.name}</h4><p>${i.color} · SIZE ${i.size} · QTY ${i.qty}</p></div>
        <span class="pr">${MONEY(i.p.price * i.qty)}</span>
      </div>`).join('')}
    <div style="display:flex;gap:.6rem;margin-block:1rem">
      <button class="pay ${!express ? 'on' : ''}" data-ship="std" style="padding:.8rem 1rem">STANDARD — FREE<small style="display:block;font-weight:400;letter-spacing:.1em;color:var(--ink-faint);margin-top:.2rem">3–5 DAYS</small></button>
      <button class="pay ${express ? 'on' : ''}" data-ship="express" style="padding:.8rem 1rem">EXPRESS — $24<small style="display:block;font-weight:400;letter-spacing:.1em;color:var(--ink-faint);margin-top:.2rem">1–2 DAYS</small></button>
    </div>
    <div class="bf-row"><span>SUBTOTAL</span><b>${MONEY(sub)}</b></div>
    <div class="bf-row"><span>SHIPPING</span><b>${express ? MONEY(24) : 'FREE'}</b></div>
    <div class="bf-row total"><span>TOTAL</span><b>${MONEY(sub + shipCost)}</b></div>`;
  fadeImgs(host);
}
const state = { ship:'std' };

/* validation */
const V = {
  email:  v => /^\S+@\S+\.\S+$/.test(v),
  first:  v => v.trim().length > 0,  last: v => v.trim().length > 0,
  addr:   v => v.trim().length > 3,  city: v => v.trim().length > 0,
  zip:    v => v.trim().length > 2,  country: v => v.trim().length > 0,
  phone:  v => v.trim().length > 5,
  cardnum:v => /^\d[\d\s]{14,18}$/.test(v.trim()),
  exp:    v => /^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(v.trim()),
  cvc:    v => /^\d{3,4}$/.test(v.trim()),
};
const FIELD_IDS = { email:'co-email', first:'co-first', last:'co-last', addr:'co-addr', city:'co-city',
                    zip:'co-zip', country:'co-country', phone:'co-phone', cardnum:'co-card', exp:'co-exp', cvc:'co-cvc' };
function validate(keys){
  let ok = true;
  keys.forEach(k => {
    const el = document.getElementById(FIELD_IDS[k]);
    const field = el.closest('.field');
    const val = el.value;
    F[k] = val.trim();
    const pass = V[k](val);
    field.classList.toggle('err', !pass);
    if (!pass) ok = false;
  });
  if (!ok){ const firstErr = $('.field.err'); firstErr?.scrollIntoView({ behavior:'smooth', block:'center' }); firstErr?.querySelector('input,select')?.focus(); }
  return ok;
}

function gate(n){
  if (n === 2) return validate(['email']);
  if (n === 3) return validate(['first','last','addr','city','zip','country','phone']);
  if (n === 4) return payMethod === 'card' ? validate(['cardnum','exp','cvc']) : true;
  return true;
}

function renderReview(){
  const { items, sub } = bagTotals();
  const shipCost = state.ship === 'express' ? 24 : 0;
  const rows = [
    ['CONTACT', F.email || '—'],
    ['DELIVER TO', `${F.first} ${F.last} · ${F.addr}, ${F.city} ${F.zip}, ${F.country}`],
    ['PHONE', F.phone || '—'],
    ['PAYMENT', { card:`CARD ···· ${(F.cardnum || '').replace(/\s/g, '').slice(-4)}`, apple:'APPLE PAY', google:'GOOGLE PAY' }[payMethod]],
    ['SHIPPING', state.ship === 'express' ? 'EXPRESS — 1–2 DAYS ($24)' : 'STANDARD — 3–5 DAYS (FREE)'],
    ['ITEMS', `${items.reduce((a, i) => a + i.qty, 0)} piece(s) — ${items.map(i => i.p.name).join(', ')}`],
    ['TOTAL', MONEY(sub + shipCost)],
  ];
  $('[data-review]').innerHTML = rows.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('');
}

function placeOrder(){
  const { items, sub } = bagTotals();
  if (!items.length){ toast('YOUR BAG IS EMPTY'); return; }
  const shipCost = state.ship === 'express' ? 24 : 0;
  const num = 'LXY-' + (20481 + Math.floor(Math.random() * 900));
  const now = new Date();
  const f = d => d.toLocaleDateString('en-US', { month:'long', day:'numeric' });
  const span = `${f(new Date(now.getTime() + (state.ship === 'express' ? 3 : 7) * 864e5))} – ${new Date(now.getTime() + (state.ship === 'express' ? 5 : 10) * 864e5).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' })}`;
  const orders = (() => { try { return JSON.parse(localStorage.getItem(K.orders)) || []; } catch { return []; } })();
  orders.unshift({ num, date: now.toISOString().slice(0, 10), status:'PROCESSING',
    total: sub + shipCost, items: items.map(i => ({ slug:i.slug, size:i.size, color:i.color, qty:i.qty })) });
  localStorage.setItem(K.orders, JSON.stringify(orders));
  localStorage.setItem(K.bag, '[]');
  syncCounts();
  $('[data-order-num]').textContent = `ORDER #${num}`;
  $('[data-order-dates]').textContent = span;
  renderSummary();
  showStep(5);
  toast('ORDER PLACED — TAKKE!');
}

document.addEventListener('DOMContentLoaded', () => {
  renderSteps(); renderSummary();
  document.addEventListener('click', e => {
    const nx = e.target.closest('[data-next]');
    if (nx){ const to = +nx.dataset.next; if (to < step || gate(to)) showStep(to); return; }
    const pay = e.target.closest('[data-pay]');
    if (pay){
      payMethod = pay.dataset.pay;
      $$('.pay[data-pay]').forEach(b => { b.classList.toggle('on', b === pay); b.setAttribute('aria-checked', b === pay); });
      $('[data-card-fields]').style.display = payMethod === 'card' ? '' : 'none';
      return;
    }
    const ship = e.target.closest('[data-ship]');
    if (ship){ state.ship = ship.dataset.ship; renderSummary(); return; }
    if (e.target.closest('[data-place]')) placeOrder();
  });
  document.addEventListener('input', e => {
    const f = e.target.closest('.field.err');
    if (!f) return;
    const key = Object.keys(FIELD_IDS).find(k => FIELD_IDS[k] === e.target.id);
    if (key && V[key](e.target.value)) f.classList.remove('err');
  });
});
