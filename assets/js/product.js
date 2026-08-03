document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("productGrid");
  if(!grid) return;

  const id = Number(new URLSearchParams(location.search).get("id")) || 1;
  const p = aifaFindProduct(id) || AIFA_PRODUCTS[0];

  document.title = `${p.name} — ${p.colorway} | Aifa International`;
  document.getElementById("breadcrumb").innerHTML =
    `<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <span style="color:var(--ivory-dim)">${p.name}</span>`;

  // gallery: reuse same image at a couple of "views" since only one photo per product exists
  const galleryImages = [p.img, p.img];

  grid.innerHTML = `
    <div class="product-gallery">
      <div class="gallery-main" id="galleryMain"><img src="${p.img}" alt="${p.name} — ${p.colorway}" id="galleryMainImg"></div>
      <div class="gallery-thumbs">
        ${galleryImages.map((src,i)=>`<button class="${i===0?'active':''}" data-src="${src}"><img src="${src}" alt="${p.name} thumbnail ${i+1}"></button>`).join("")}
      </div>
    </div>
    <div class="product-info">
      <span class="eyebrow">${p.collection}</span>
      <h1>${p.name}</h1>
      <p class="colorway-label">${p.colorway} · ${p.category}</p>
      <div class="price-row">
        <span class="price">${AIFA.money(p.price)}</span>
        <span class="sku">SKU ${p.sku}</span>
      </div>
      <p class="desc">${p.desc}</p>

      <div class="selector-row">
        <h5><span>Size</span><a href="#tab-shipping" class="size-guide-link">Size Guide</a></h5>
        <div class="size-options" id="sizeOptions">
          ${p.sizes.map(s=>`<button data-size="${s}">${s}</button>`).join("")}
        </div>
      </div>

      <div class="selector-row">
        <h5>Quantity</h5>
        <div class="qty-stepper-lg" id="pdpQty">
          <button id="qtyMinus">−</button><span id="qtyVal">1</span><button id="qtyPlus">+</button>
        </div>
      </div>

      <div class="action-row">
        <button class="btn btn-solid btn-block" id="addToCartBtn">Add to Bag</button>
        <button class="btn-wish ${AIFA.getWishlist().includes(p.id)?'active':''}" id="wishBtn" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7-4.6-9.6-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.6 6c-2.6 4.4-9.6 9-9.6 9z"/></svg>
        </button>
      </div>

      <div class="trust-row">
        <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/></svg> Made in Pakistan</div>
        <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="1" y="6" width="16" height="12" rx="1"/><path d="M17 10h4l2 3v5h-6z"/><circle cx="6" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg> Nationwide Delivery</div>
        <div class="trust-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0z"/><path d="M9 12l2 2 4-4"/></svg> 7-Day Returns</div>
      </div>
    </div>`;

  // gallery thumb switching
  document.querySelectorAll(".gallery-thumbs button").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      document.querySelectorAll(".gallery-thumbs button").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("galleryMainImg").src = btn.dataset.src;
    });
  });
  const galleryMain = document.getElementById("galleryMain");
  galleryMain.addEventListener("click", ()=> galleryMain.classList.toggle("zoomed"));

  // size selection
  let selectedSize = p.sizes[1] || p.sizes[0];
  const sizeOptions = document.getElementById("sizeOptions");
  sizeOptions.querySelectorAll("button").forEach(btn=>{
    if(btn.dataset.size === selectedSize) btn.classList.add("active");
    btn.addEventListener("click", ()=>{
      sizeOptions.querySelectorAll("button").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      selectedSize = btn.dataset.size;
    });
  });

  // quantity
  let qty = 1;
  const qtyVal = document.getElementById("qtyVal");
  document.getElementById("qtyMinus").addEventListener("click", ()=>{ if(qty>1){ qty--; qtyVal.textContent = qty; } });
  document.getElementById("qtyPlus").addEventListener("click", ()=>{ qty++; qtyVal.textContent = qty; });

  document.getElementById("addToCartBtn").addEventListener("click", ()=> AIFA.addToCart(p.id, selectedSize, qty));

  const wishBtn = document.getElementById("wishBtn");
  wishBtn.addEventListener("click", ()=>{
    AIFA.toggleWishlist(p.id);
    wishBtn.classList.toggle("active");
  });

  // details tab content
  document.getElementById("detailsText").textContent = p.desc;
  document.getElementById("detailsList").innerHTML = `
    <li><span>Fabric</span><span>${p.fabric}</span></li>
    <li><span>Pieces</span><span>${p.pieces}</span></li>
    <li><span>Colourway</span><span>${p.colorway}</span></li>
    <li><span>Collection</span><span>${p.collection}</span></li>
    <li><span>SKU</span><span>${p.sku}</span></li>
    <li><span>Care</span><span>Hand wash cold, line dry, cool iron</span></li>`;

  // tabs
  document.querySelectorAll(".tab-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(pn=>pn.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-"+btn.dataset.tab).classList.add("active");
    });
  });
  document.querySelector(".size-guide-link").addEventListener("click", e=>{
    e.preventDefault();
    document.querySelector('.tab-btn[data-tab="shipping"]').click();
    document.getElementById("tab-shipping").scrollIntoView({behavior:"smooth", block:"start"});
  });

  // accordion
  document.querySelectorAll(".accordion-head").forEach(head=>{
    head.addEventListener("click", ()=> head.parentElement.classList.toggle("open"));
  });

  // related products
  document.getElementById("relatedGrid").innerHTML = aifaRelated(p.id, 4).map(aifaProductCard).join("");

  // recently viewed
  const key = "aifa_recent";
  let recent = JSON.parse(localStorage.getItem(key) || "[]").filter(x => x !== p.id);
  recent.unshift(p.id);
  recent = recent.slice(0, 8);
  localStorage.setItem(key, JSON.stringify(recent));
  const others = recent.filter(x => x !== p.id);
  if(others.length){
    document.getElementById("recentSection").style.display = "block";
    document.getElementById("recentGrid").innerHTML = others.map(aifaFindProduct).filter(Boolean).map(aifaProductCard).join("");
  }
});
