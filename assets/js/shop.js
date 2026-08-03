document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("shopGrid");
  if(!grid) return;

  const PAGE_SIZE = 12;
  const initialColorway = new URLSearchParams(location.search).get("colorway");
  let state = {
    search: new URLSearchParams(location.search).get("q") || "",
    colorways: initialColorway ? [initialColorway] : [],
    maxPrice: 4700,
    size: null,
    sort: "featured",
    view: "grid",
    page: 1
  };

  // build colourway checklist
  const colorways = [...new Set(AIFA_PRODUCTS.map(p => p.colorway))].sort();
  const checklist = document.getElementById("filterColorway");
  checklist.innerHTML = colorways.map(c => `
    <label><input type="checkbox" value="${c}" ${initialColorway===c ? 'checked' : ''}> ${c}</label>
  `).join("");
  checklist.addEventListener("change", () => {
    state.colorways = [...checklist.querySelectorAll("input:checked")].map(i => i.value);
    state.page = 1; render();
  });

  const searchInput = document.getElementById("filterSearch");
  searchInput.value = state.search;
  searchInput.addEventListener("input", () => { state.search = searchInput.value; state.page = 1; render(); });

  const priceRange = document.getElementById("priceRange");
  const priceLabel = document.getElementById("priceLabel");
  priceRange.addEventListener("input", () => {
    state.maxPrice = Number(priceRange.value);
    priceLabel.textContent = AIFA.money(state.maxPrice);
    state.page = 1; render();
  });

  document.querySelectorAll(".size-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const isActive = btn.classList.contains("active");
      document.querySelectorAll(".size-pill").forEach(b => b.classList.remove("active"));
      if(!isActive){ btn.classList.add("active"); state.size = btn.dataset.size; } else { state.size = null; }
      state.page = 1; render();
    });
  });

  document.getElementById("clearFilters").addEventListener("click", () => {
    state = { ...state, search:"", colorways:[], maxPrice:4700, size:null, page:1 };
    searchInput.value = ""; priceRange.value = 4700; priceLabel.textContent = "Rs. 4,700";
    checklist.querySelectorAll("input").forEach(i => i.checked = false);
    document.querySelectorAll(".size-pill").forEach(b => b.classList.remove("active"));
    render();
  });

  document.getElementById("sortSelect").addEventListener("change", e => { state.sort = e.target.value; render(); });

  document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.view = btn.dataset.view;
      grid.classList.toggle("list-view", state.view === "list");
    });
  });

  const filterToggle = document.getElementById("filterToggle");
  const shopFilters = document.getElementById("shopFilters");
  filterToggle && filterToggle.addEventListener("click", () => shopFilters.classList.add("open"));
  document.addEventListener("click", e => {
    if(shopFilters.classList.contains("open") && !shopFilters.contains(e.target) && e.target !== filterToggle && !filterToggle.contains(e.target)){
      shopFilters.classList.remove("open");
    }
  });

  function filtered(){
    return AIFA_PRODUCTS.filter(p => {
      if(state.search && !(p.name + p.colorway).toLowerCase().includes(state.search.toLowerCase())) return false;
      if(state.colorways.length && !state.colorways.includes(p.colorway)) return false;
      if(p.price > state.maxPrice) return false;
      if(state.size && !p.sizes.includes(state.size)) return false;
      return true;
    });
  }

  function sorted(list){
    const l = [...list];
    if(state.sort === "price-asc") l.sort((a,b)=>a.price-b.price);
    else if(state.sort === "price-desc") l.sort((a,b)=>b.price-a.price);
    else if(state.sort === "name-asc") l.sort((a,b)=>a.name.localeCompare(b.name));
    return l;
  }

  function render(){
    const list = sorted(filtered());
    document.getElementById("resultCount").textContent = `${list.length} piece${list.length!==1?'s':''}`;

    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if(state.page > totalPages) state.page = totalPages;
    const pageItems = list.slice((state.page-1)*PAGE_SIZE, state.page*PAGE_SIZE);

    grid.innerHTML = pageItems.length
      ? pageItems.map(aifaProductCard).join("")
      : `<div class="no-results">No pieces match those filters yet — try clearing a few.</div>`;

    const pag = document.getElementById("pagination");
    if(totalPages <= 1){ pag.innerHTML = ""; }
    else{
      let html = "";
      for(let i=1;i<=totalPages;i++){
        html += `<button class="page-btn ${i===state.page?'active':''}" data-page="${i}">${i}</button>`;
      }
      pag.innerHTML = html;
      pag.querySelectorAll(".page-btn").forEach(btn=>{
        btn.addEventListener("click", ()=>{ state.page = Number(btn.dataset.page); render(); window.scrollTo({top: grid.offsetTop - 140, behavior:"smooth"}); });
      });
    }

    grid.querySelectorAll(".qa-btn[aria-label='Quick view']").forEach(btn=>{
      btn.addEventListener("click", e=>{
        e.preventDefault();
        const id = Number(new URL(btn.href).searchParams.get("id"));
        openQuickView(id);
      });
    });
  }

  // Quick view
  const qvOverlay = document.getElementById("qvOverlay");
  const qvModal = document.getElementById("qvModal");
  function openQuickView(id){
    const p = aifaFindProduct(id);
    if(!p) return;
    qvModal.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="qv-info">
        <button class="qv-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><line x1="4" y1="4" x2="20" y2="20"/><line x1="20" y1="4" x2="4" y2="20"/></svg></button>
        <span class="eyebrow">${p.collection}</span>
        <h3 style="margin:12px 0 6px; font-size:26px;">${p.name}</h3>
        <p class="text-stone" style="margin-bottom:14px;">${p.colorway}</p>
        <p style="color:var(--gold-bright); font-family:var(--font-label); font-size:18px; margin-bottom:18px;">${AIFA.money(p.price)}</p>
        <p class="text-stone" style="font-size:14px; margin-bottom:22px;">${p.desc}</p>
        <div style="display:flex; gap:10px; margin-bottom:18px;">
          ${p.sizes.map(s=>`<button class="size-pill qv-size ${s==='M'?'active':''}" data-size="${s}">${s}</button>`).join("")}
        </div>
        <div style="display:flex; gap:12px;">
          <button class="btn btn-solid" id="qvAddCart">Add to Bag</button>
          <a href="product.html?id=${p.id}" class="btn">Full Details</a>
        </div>
      </div>`;
    let selSize = "M";
    qvModal.querySelectorAll(".qv-size").forEach(b=>b.addEventListener("click", ()=>{
      qvModal.querySelectorAll(".qv-size").forEach(x=>x.classList.remove("active"));
      b.classList.add("active"); selSize = b.dataset.size;
    }));
    qvModal.querySelector("#qvAddCart").addEventListener("click", ()=> AIFA.addToCart(p.id, selSize, 1));
    qvModal.querySelector(".qv-close").addEventListener("click", closeQuickView);
    qvOverlay.classList.add("open");
  }
  function closeQuickView(){ qvOverlay.classList.remove("open"); }
  qvOverlay.addEventListener("click", e => { if(e.target === qvOverlay) closeQuickView(); });
  document.addEventListener("keydown", e => { if(e.key === "Escape") closeQuickView(); });

  render();
});
