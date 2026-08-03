/* Shared product-card markup used by home, shop, and related-products */
function aifaProductCard(p){
  const wished = AIFA.getWishlist().includes(p.id);
  return `
  <div class="product-card">
    <div class="thumb">
      <a href="product.html?id=${p.id}" class="thumb-link">
        <img src="${p.img}" alt="${p.name} — ${p.colorway} lawn suit" loading="lazy">
      </a>
      <div class="quick-actions">
        <button class="qa-btn ${wished ? 'active' : ''}" data-wish-btn="${p.id}" aria-label="Add to wishlist" onclick="AIFA.toggleWishlist(${p.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7-4.6-9.6-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.6 6c-2.6 4.4-9.6 9-9.6 9z"/></svg>
        </button>
        <a class="qa-btn" href="product.html?id=${p.id}" aria-label="Quick view">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="3"/><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/></svg>
        </a>
      </div>
      <div class="add-cart-flyout">
        <button onclick="AIFA.addToCart(${p.id}, '${p.sizes[1]}', 1)">Quick Add — ${AIFA.money(p.price)}</button>
      </div>
    </div>
    <a href="product.html?id=${p.id}" class="info">
      <span>
        <span class="name">${p.name}</span><br>
        <span class="colorway">${p.colorway}</span>
      </span>
      <span class="price">${AIFA.money(p.price)}</span>
    </a>
  </div>`;
}
