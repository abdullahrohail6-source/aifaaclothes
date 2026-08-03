document.addEventListener("DOMContentLoaded", () => {
  const itemsWrap = document.getElementById("checkoutItems");
  if(!itemsWrap) return;

  let discount = 0;
  const SHIPPING_FLAT = 250;
  const FREE_SHIPPING_THRESHOLD = 6000;
  const TAX_RATE = 0.05;

  function renderSummary(){
    const cart = AIFA.getCart();
    if(!cart.length){
      document.getElementById("checkoutGrid").style.display = "none";
      document.getElementById("emptyCartNote").style.display = "block";
      return;
    }
    itemsWrap.innerHTML = cart.map(item => {
      const p = aifaFindProduct(item.id);
      if(!p) return "";
      return `
      <div class="summary-item">
        <img src="${p.img}" alt="${p.name}">
        <div class="si-info">
          <div class="name">${p.name}</div>
          <div class="text-stone">Size ${item.size} · Qty ${item.qty}</div>
        </div>
        <div>${AIFA.money(p.price * item.qty)}</div>
      </div>`;
    }).join("");

    const subtotal = AIFA.cartTotal();
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal - discount + shipping + tax;

    document.getElementById("sumSubtotal").textContent = AIFA.money(subtotal);
    document.getElementById("sumDiscount").textContent = "− " + AIFA.money(discount);
    document.getElementById("sumShipping").textContent = shipping === 0 ? "Free" : AIFA.money(shipping);
    document.getElementById("sumTax").textContent = AIFA.money(tax);
    document.getElementById("sumTotal").textContent = AIFA.money(Math.max(0,total));
  }

  document.getElementById("applyCoupon").addEventListener("click", () => {
    const code = document.getElementById("couponInput").value.trim().toUpperCase();
    const subtotal = AIFA.cartTotal();
    if(code === "AIFA10"){
      discount = Math.round(subtotal * 0.10);
      AIFA.toast("Coupon applied — 10% off");
    } else if(code){
      discount = 0;
      AIFA.toast("Invalid coupon code");
    }
    renderSummary();
  });

  document.querySelectorAll('#paymentOptions input').forEach(inp => {
    inp.addEventListener("change", () => {
      document.querySelectorAll('#paymentOptions label').forEach(l => l.classList.remove("selected"));
      inp.closest("label").classList.add("selected");
    });
  });

  document.getElementById("placeOrderBtn").addEventListener("click", () => {
    const allValid = AIFA.validateForm(document.getElementById("checkoutGrid"));
    if(!allValid){ AIFA.toast("Please fix the highlighted fields"); return; }

    const invoice = "AIFA-" + Date.now().toString().slice(-8);
    document.getElementById("invoiceNum").textContent = invoice;
    document.getElementById("checkoutSection").style.display = "none";
    document.getElementById("orderConfirmation").style.display = "block";
    AIFA.setCart([]);
    window.scrollTo({top:0, behavior:"smooth"});
  });

  renderSummary();
});
