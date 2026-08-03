# Aifa International — Website

A front-end luxury e-commerce website built for Aifa International, Pakistan's
custom clothing brand, showcasing "The Heritage Lawn Edit" — 25 premium
printed lawn 3-piece suits.

## How to view it
This is a static site — no build step, no server required.
1. Unzip everything.
2. Open `index.html` directly in a browser, OR
3. For the best experience (some browsers restrict local video/fetch), run a
   simple local server from this folder, e.g.:
   ```
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.

## Pages included
- `index.html` — Home
- `shop.html` — Full product grid with filters, sorting, quick view
- `product.html?id=N` — Product detail page (N = 1–25)
- `about.html` — Brand story, mission, process, team, timeline, achievements
- `collections.html` — Shop by colourway/collection
- `custom-order.html` — Multi-step custom clothing order / quotation request
- `services.html` — OEM, bulk, private label, export services
- `gallery.html` — Masonry photo/video gallery
- `contact.html` — Contact form, map, WhatsApp button, FAQ
- `checkout.html` — Cart review, coupon, tax/shipping calc, demo order placement
- `account.html` — Login/register UI + order tracking demo
- `wishlist.html` — Saved items page

## Structure
```
assets/
  css/       — style.css (global/design system) + one CSS file per page
  js/        — products.js (catalogue data) + cards.js (shared product card)
               + main.js (cart/wishlist/nav) + one JS file per page
  images/products/ — your 25 cropped product photos
  video/hero-loop.mp4 — your product video, used in the homepage hero
```

## Important — what's real and what's a demo
- **Cart, wishlist, filters, quick view, multi-step custom order form,
  checkout math (tax/shipping/coupon), and order tracking** all genuinely
  work in the browser, persisted via `localStorage`.
- **There is no backend.** No database, no real payment gateway, no email
  sending, no file upload to a server. The checkout, account, and custom
  order forms simulate what a real flow would look like so you can see and
  test the UX, but nothing is actually charged, stored remotely, or emailed.
- To go live for real sales you'd need to connect this front end (or rebuild
  it inside a platform) to a backend — options include Shopify, WooCommerce,
  or a custom API with a payment gateway (Stripe, or a Pakistani gateway
  like JazzCash/EasyPaisa/PayFast).
- Product data (names, prices, sizes) lives in `assets/js/products.js` — this
  is the single place to edit if you add real products, change prices, or
  add more categories later.

## Coupon code for testing checkout
`AIFA10` — applies a 10% discount, for demo purposes.
