/* =========================================================
   AIFA INTERNATIONAL — shared site behaviour
   Cart + Wishlist persisted to localStorage (front-end only;
   no live payment gateway is wired up yet — see README).
   ========================================================= */

const AIFA = {
  cartKey: "aifa_cart",
  wishKey: "aifa_wishlist",

  // ---- field validation rules (shared across every form on the site) ----
  fieldRules: {
    name:  { strip: /[^A-Za-z\s'\-.]/g,        test: v => v.trim().length > 1,                          msg: "Letters only — please enter a valid name." },
    phone: { strip: /[^0-9+\-\s()]/g,          test: v => /^[0-9+\-\s()]{7,}$/.test(v.trim()),           msg: "Numbers only — please enter a valid phone number." },
    email: { strip: /[^A-Za-z0-9@._\-+]/g,     test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),   msg: "Please enter a valid email address." },
    postal:{ strip: /[^A-Za-z0-9\s\-]/g,       test: v => v.trim().length >= 3,                          msg: "Please enter a valid postal code." },
    city:  { strip: /[^A-Za-z\s]/g,            test: v => v.trim().length > 1,                           msg: "Letters only — please enter your city." },
    text:  { strip: null,                      test: v => v.trim().length > 0,                           msg: "This field is required." }
  },

  ensureErrorSpan(input){
    let span = input.nextElementSibling;
    if(!span || !span.classList || !span.classList.contains("form-error")){
      span = document.createElement("span");
      span.className = "form-error";
      input.insertAdjacentElement("afterend", span);
    }
    return span;
  },
  showFieldError(input, msg){
    const row = input.closest(".form-row") || input.parentElement;
    row.classList.add("invalid");
    const span = this.ensureErrorSpan(input);
    span.textContent = msg;
    span.style.display = "block";
  },
  clearFieldError(input){
    const row = input.closest(".form-row") || input.parentElement;
    row.classList.remove("invalid");
    const span = input.nextElementSibling;
    if(span && span.classList && span.classList.contains("form-error")) span.style.display = "none";
  },
  validateField(input){
    const rule = this.fieldRules[input.dataset.fieldType];
    if(!rule) return true;
    const required = input.hasAttribute("required");
    if(input.value.trim() === ""){
      if(required){ this.showFieldError(input, "This field is required."); return false; }
      this.clearFieldError(input);
      return true;
    }
    if(!rule.test(input.value)){ this.showFieldError(input, rule.msg); return false; }
    this.clearFieldError(input);
    return true;
  },
  validateForm(formEl){
    let valid = true;
    formEl.querySelectorAll("[data-field-type]").forEach(input => {
      if(!this.validateField(input)) valid = false;
    });
    return valid;
  },
  initFieldGuards(root = document){
    root.querySelectorAll("[data-field-type]").forEach(input => {
      const rule = this.fieldRules[input.dataset.fieldType];
      if(!rule) return;
      if(rule.strip){
        input.addEventListener("input", () => {
          const cleaned = input.value.replace(rule.strip, "");
          if(cleaned !== input.value) input.value = cleaned;
          if(rule.test(input.value)) this.clearFieldError(input);
        });
      }
      input.addEventListener("blur", () => this.validateField(input));
    });
  },

  getCart(){ try{ return JSON.parse(localStorage.getItem(this.cartKey)) || []; }catch(e){ return []; } },
  setCart(c){ localStorage.setItem(this.cartKey, JSON.stringify(c)); this.renderCartBadge(); },

  getWishlist(){ try{ return JSON.parse(localStorage.getItem(this.wishKey)) || []; }catch(e){ return []; } },
  setWishlist(w){ localStorage.setItem(this.wishKey, JSON.stringify(w)); this.renderWishBadge(); },

  addToCart(id, size, qty=1){
    const cart = this.getCart();
    const existing = cart.find(i => i.id === id && i.size === size);
    if(existing){ existing.qty += qty; } else { cart.push({ id:Number(id), size, qty }); }
    this.setCart(cart);
    this.toast("Added to bag");
    this.renderDrawer();
  },
  removeFromCart(id, size){
    this.setCart(this.getCart().filter(i => !(i.id===id && i.size===size)));
    this.renderDrawer();
  },
  changeQty(id, size, delta){
    const cart = this.getCart();
    const item = cart.find(i => i.id===id && i.size===size);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0){ return this.removeFromCart(id,size); }
    this.setCart(cart);
    this.renderDrawer();
  },
  cartCount(){ return this.getCart().reduce((s,i)=>s+i.qty,0); },
  cartTotal(){
    return this.getCart().reduce((s,i)=>{
      const p = typeof aifaFindProduct === "function" ? aifaFindProduct(i.id) : null;
      return s + (p ? p.price * i.qty : 0);
    },0);
  },

  toggleWishlist(id){
    let w = this.getWishlist();
    if(w.includes(id)){ w = w.filter(x=>x!==id); this.toast("Removed from wishlist"); }
    else{ w.push(id); this.toast("Saved to wishlist"); }
    this.setWishlist(w);
    document.querySelectorAll(`[data-wish-btn="${id}"]`).forEach(b=>b.classList.toggle("active"));
  },

  toast(msg){
    const t = document.getElementById("toast");
    if(!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(()=>t.classList.remove("show"), 2200);
  },

  renderCartBadge(){
    document.querySelectorAll(".cart-badge").forEach(b => b.textContent = this.cartCount());
  },
  renderWishBadge(){
    document.querySelectorAll(".wish-badge").forEach(b => b.textContent = this.getWishlist().length);
  },

  money(n){ return "Rs. " + n.toLocaleString("en-PK"); },

  renderDrawer(){
    const body = document.getElementById("drawerBody");
    const foot = document.getElementById("drawerFoot");
    if(!body) return;
    const cart = this.getCart();
    if(!cart.length){
      body.innerHTML = `<div class="drawer-empty">Your bag is empty.<br><br><a href="shop.html" class="btn btn-sm btn-solid">Continue Shopping</a></div>`;
      if(foot) foot.style.display = "none";
      return;
    }
    if(foot) foot.style.display = "block";
    body.innerHTML = cart.map(item=>{
      const p = aifaFindProduct(item.id);
      if(!p) return "";
      return `
      <div class="drawer-item">
        <img src="${p.img}" alt="${p.name}">
        <div class="drawer-item-info">
          <span class="name">${p.name}</span>
          <span class="meta">Size ${item.size} · ${this.money(p.price)}</span>
          <div class="drawer-item-row">
            <div class="qty-stepper">
              <button aria-label="Decrease quantity" onclick="AIFA.changeQty(${p.id},'${item.size}',-1)">−</button>
              <span>${item.qty}</span>
              <button aria-label="Increase quantity" onclick="AIFA.changeQty(${p.id},'${item.size}',1)">+</button>
            </div>
            <button class="remove-link" onclick="AIFA.removeFromCart(${p.id},'${item.size}')">Remove</button>
          </div>
        </div>
      </div>`;
    }).join("");
    const subtotal = document.getElementById("drawerSubtotal");
    if(subtotal) subtotal.textContent = this.money(this.cartTotal());
  }
};

document.addEventListener("DOMContentLoaded", () => {

  // ---- Loader ----
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(()=> loader && loader.classList.add("hide"), 500);
  });

  // ---- Sticky nav hide-on-scroll ----
  const navbar = document.getElementById("navbar");
  let lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if(navbar){
      if(y > lastY && y > 160){ navbar.classList.add("nav-hidden"); }
      else{ navbar.classList.remove("nav-hidden"); }
      navbar.style.background = y > 40 ? "rgba(11,11,12,0.95)" : "rgba(11,11,12,0.86)";
    }
    lastY = y;
  });

  // ---- Mobile menu ----
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileClose = document.querySelector(".mobile-close");
  hamburger && hamburger.addEventListener("click", ()=> mobileMenu.classList.add("open"));
  mobileClose && mobileClose.addEventListener("click", ()=> mobileMenu.classList.remove("open"));

  // ---- Search overlay ----
  const searchBtn = document.getElementById("searchBtn");
  const searchOverlay = document.getElementById("searchOverlay");
  const searchClose = document.querySelector(".search-close");
  searchBtn && searchBtn.addEventListener("click", ()=>{
    searchOverlay.classList.add("open");
    setTimeout(()=> document.getElementById("searchInput").focus(), 300);
  });
  searchClose && searchClose.addEventListener("click", ()=> searchOverlay.classList.remove("open"));
  document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ searchOverlay && searchOverlay.classList.remove("open"); } });
  const searchForm = document.getElementById("searchForm");
  searchForm && searchForm.addEventListener("submit", e=>{
    e.preventDefault();
    const q = document.getElementById("searchInput").value.trim();
    window.location.href = "shop.html" + (q ? ("?q=" + encodeURIComponent(q)) : "");
  });

  // ---- Cart drawer ----
  const cartBtn = document.getElementById("cartBtn");
  const drawer = document.getElementById("cartDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const drawerClose = document.querySelector(".drawer-close");
  function openDrawer(){ drawer.classList.add("open"); drawerOverlay.classList.add("open"); AIFA.renderDrawer(); }
  function closeDrawer(){ drawer.classList.remove("open"); drawerOverlay.classList.remove("open"); }
  cartBtn && cartBtn.addEventListener("click", openDrawer);
  drawerClose && drawerClose.addEventListener("click", closeDrawer);
  drawerOverlay && drawerOverlay.addEventListener("click", closeDrawer);
  window.aifaOpenDrawer = openDrawer;

  // ---- Field validation guards (site-wide) ----
  AIFA.initFieldGuards();

  // ---- Newsletter (front-end only, but validated for real) ----
  document.querySelectorAll(".newsletter-row").forEach(row => {
    const input = row.querySelector("input");
    const btn = row.querySelector("button");
    if(!input || !btn) return;

    let err = row.nextElementSibling;
    if(!err || !err.classList || !err.classList.contains("newsletter-error")){
      err = document.createElement("div");
      err.className = "newsletter-error";
      row.insertAdjacentElement("afterend", err);
    }
    function showErr(msg){ err.textContent = msg; err.classList.add("show"); row.classList.add("invalid"); }
    function clearErr(){ err.classList.remove("show"); row.classList.remove("invalid"); }

    input.addEventListener("input", () => {
      const cleaned = input.value.replace(/[^A-Za-z0-9@._\-+]/g, "");
      if(cleaned !== input.value) input.value = cleaned;
      if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) clearErr();
    });

    btn.addEventListener("click", e => {
      e.preventDefault();
      const val = input.value.trim();
      if(!val){ showErr("Please enter your email address."); return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)){ showErr("Please enter a valid email address."); return; }
      clearErr();
      AIFA.toast("Thanks — you're on the list");
      input.value = "";
    });
  });

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("is-revealed"); io.unobserve(en.target); } });
  }, { threshold:0.15 });
  document.querySelectorAll("[data-reveal]").forEach(el=>io.observe(el));

  // ---- Animated counters ----
  const counters = document.querySelectorAll("[data-count]");
  const cIo = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const el = en.target;
        const target = +el.dataset.count;
        let cur = 0;
        const step = Math.max(1, Math.round(target/60));
        const t = setInterval(()=>{
          cur += step;
          if(cur >= target){ cur = target; clearInterval(t); }
          el.textContent = cur.toLocaleString();
        }, 24);
        cIo.unobserve(el);
      }
    });
  }, { threshold:0.4 });
  counters.forEach(el=>cIo.observe(el));

  AIFA.renderCartBadge();
  AIFA.renderWishBadge();
  AIFA.renderDrawer();
});
