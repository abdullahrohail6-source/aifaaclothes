document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("wishlistGrid");
  if(!grid) return;

  function render(){
    const ids = AIFA.getWishlist();
    const items = ids.map(aifaFindProduct).filter(Boolean);
    if(!items.length){
      grid.style.display = "none";
      document.getElementById("wishlistEmpty").style.display = "block";
      return;
    }
    grid.style.display = "grid";
    document.getElementById("wishlistEmpty").style.display = "none";
    grid.innerHTML = items.map(aifaProductCard).join("");
  }

  // re-render whenever a wishlist toggle happens on this page
  document.addEventListener("click", e => {
    if(e.target.closest("[data-wish-btn]")) setTimeout(render, 50);
  });

  render();
});
