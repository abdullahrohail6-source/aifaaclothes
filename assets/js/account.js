document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".auth-tab");
  if(!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".auth-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("panel-" + tab.dataset.tab).classList.add("active");
    });
  });

  const loginForm = document.getElementById("loginForm");
  loginForm && loginForm.addEventListener("submit", e => {
    e.preventDefault();
    if(!AIFA.validateForm(loginForm)) return;
    AIFA.toast("This is a front-end demo — no account system is connected yet");
  });
  const registerForm = document.getElementById("registerForm");
  registerForm && registerForm.addEventListener("submit", e => {
    e.preventDefault();
    if(!AIFA.validateForm(registerForm)) return;
    AIFA.toast("This is a front-end demo — no account system is connected yet");
  });

  const trackBtn = document.getElementById("trackBtn");
  trackBtn && trackBtn.addEventListener("click", () => {
    const val = document.getElementById("trackInput").value.trim();
    if(!val){ AIFA.toast("Enter an order number first"); return; }
    document.getElementById("trackOrderNum").textContent = val;
    document.getElementById("trackResult").classList.add("show");
  });
});
