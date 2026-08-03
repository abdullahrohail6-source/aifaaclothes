document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("featuredGrid");
  if(!grid) return;
  const featuredIds = [2, 8, 11, 15, 5, 20, 9, 17];
  const items = featuredIds.map(id => aifaFindProduct(id)).filter(Boolean);
  grid.innerHTML = items.map(aifaProductCard).join("");
});
