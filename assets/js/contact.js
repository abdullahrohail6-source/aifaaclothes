document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if(!form) return;

  document.querySelectorAll(".accordion-head").forEach(head=>{
    head.addEventListener("click", ()=> head.parentElement.classList.toggle("open"));
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const valid = AIFA.validateForm(form);
    if(!valid) return;

    document.getElementById("formSuccess").classList.add("show");
    form.reset();
    form.querySelectorAll(".form-row").forEach(r => r.classList.remove("invalid"));
    AIFA.toast("Message sent");
  });
});
