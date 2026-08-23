# LUXY — Wear Your Presence

Premium contemporary-fashion ecommerce concept. Fashion campaign +
digital magazine + online store in one static site.

## Pages

| Page | What's inside |
|---|---|
| `index.html` | Cinematic hero (parallax + line reveals), JUST IN drag carousel, asymmetric category grid, campaign w/ overlapping detail, pinned-horizontal AUTUMN ARCHIVE, interactive SHOP THE LOOK hotspots, journal teaser |
| `shop.html` | SHOP ALL — filters (category / size / color / price / collection), 4 sort orders, 4→3→2 col grid; `?cat=`, `?for=women|men`, `?sort=new` deep links |
| `product.html?p=<slug>` | Gallery (studio / detail / fabric / worn) w/ crossfades, click-zoom lightbox, swatches + sizes w/ sold-out states, ADD TO BAG → `ADDED ✓`, accordions, COMPLETE THE LOOK |
| `collection.html` | SS26 hero + five editorial looks, priced product links, ADD LOOK TO BAG |
| `journal.html` / `article.html?a=<slug>` | Featured story, staggered grid; article hero, drop caps, pull quotes, related stories |
| `about.html` | Philosophy / atelier / materials / approach + plainly-written sustainability |
| `wishlist.html` | SAVED FOR LATER grid + empty state |
| `account.html` | Orders (real localStorage orders + demo) with PROCESSING / SHIPPED / DELIVERED, wishlist mirror, addresses, profile, preferences |
| `checkout.html` | 4 steps — contact / delivery / payment / review — with live validation, shipping options, order confirmation + tracking link |

Global: fullscreen search (recents + popular + live results), slide-out
bag, page fades, circular cursor, magnetic buttons, reduced-motion fallbacks.

## Stack

Static HTML / CSS / ES-module JS. Vendored GSAP + ScrollTrigger + Lenis.
Fonts: Cormorant Garamond + Inter. Imagery: AI-generated, pipelined to
WebP (`full` + `@800` + `-d`/`-d2` detail crops) by `pipeline.py`; cards
lazy-load small variants, PDP/hero load full.

State lives in `localStorage` under `luxy-*` keys (bag / wishlist /
recent searches / orders) — isolated from sibling sites on the same
GitHub Pages origin.

## Backend-ready

`js/data.js` mirrors a Supabase schema (products → variants, categories,
collections, journal_articles). Swap the arrays for table reads; UI
unchanged. Checkout step 3 is a stand-in for Stripe Payment Element;
orders persist locally so the account page shows real history.
