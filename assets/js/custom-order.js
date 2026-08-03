document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("customOrderForm");
  if(!form) return;

  let currentStep = 1;
  const totalSteps = 5;
  const uploadedFiles = [];
  let selectedColor = null;

  const steps = document.querySelectorAll(".co-step");
  const dots = document.querySelectorAll(".co-step-dot");
  const nextBtn = document.getElementById("coNext");
  const prevBtn = document.getElementById("coPrev");

  function showStep(n){
    steps.forEach(s => s.classList.toggle("active", Number(s.dataset.step) === n));
    dots.forEach(d => {
      const ds = Number(d.dataset.step);
      d.classList.toggle("active", ds === n);
      d.classList.toggle("done", ds < n);
    });
    prevBtn.style.visibility = n === 1 ? "hidden" : "visible";
    nextBtn.style.display = n === totalSteps ? "none" : "inline-flex";
    if(n === totalSteps) buildSummary();
    window.scrollTo({ top: document.querySelector(".custom-order-section").offsetTop - 100, behavior:"smooth" });
  }

  function validateStep(n){
    if(n === 4){
      const nameOk = AIFA.validateField(document.getElementById("coName"));
      const phoneOk = AIFA.validateField(document.getElementById("coPhone"));
      const emailOk = AIFA.validateField(document.getElementById("coEmail"));
      return nameOk && phoneOk && emailOk;
    }
    return true;
  }

  nextBtn.addEventListener("click", () => {
    if(!validateStep(currentStep)) return;
    if(currentStep < totalSteps){ currentStep++; showStep(currentStep); }
  });
  prevBtn.addEventListener("click", () => {
    if(currentStep > 1){ currentStep--; showStep(currentStep); }
  });
  dots.forEach(d => d.addEventListener("click", () => {
    const target = Number(d.dataset.step);
    if(target < currentStep){ currentStep = target; showStep(currentStep); }
  }));

  // colour swatches
  document.querySelectorAll(".swatch").forEach(sw => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach(s => s.classList.remove("selected"));
      sw.classList.add("selected");
      selectedColor = sw.dataset.color;
      document.getElementById("colorChosenLabel").textContent = "Selected: " + selectedColor;
    });
  });

  // quantity stepper
  let qty = 1;
  const qtyVal = document.getElementById("coQtyVal");
  document.getElementById("coQtyMinus").addEventListener("click", () => { if(qty>1){ qty--; qtyVal.textContent = qty; } });
  document.getElementById("coQtyPlus").addEventListener("click", () => { qty++; qtyVal.textContent = qty; });

  // file upload
  const uploadZone = document.getElementById("uploadZone");
  const fileInput = document.getElementById("fileUpload");
  const preview = document.getElementById("uploadPreview");

  function renderPreview(){
    preview.innerHTML = uploadedFiles.map((f,i) => `
      <div class="up-item">
        ${f.url ? `<img src="${f.url}" alt="${f.name}">` : `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:11px;color:var(--stone);padding:4px;text-align:center;">${f.name}</div>`}
        <button type="button" class="up-remove" data-i="${i}" aria-label="Remove file">×</button>
      </div>`).join("");
    preview.querySelectorAll(".up-remove").forEach(btn => {
      btn.addEventListener("click", () => { uploadedFiles.splice(Number(btn.dataset.i),1); renderPreview(); });
    });
  }

  function handleFiles(fileList){
    [...fileList].forEach(file => {
      const isImage = file.type.startsWith("image/");
      const entry = { name: file.name, url: null };
      uploadedFiles.push(entry);
      if(isImage){
        const reader = new FileReader();
        reader.onload = e => { entry.url = e.target.result; renderPreview(); };
        reader.readAsDataURL(file);
      }
      renderPreview();
    });
  }

  fileInput.addEventListener("change", e => handleFiles(e.target.files));
  ["dragenter","dragover"].forEach(evt => uploadZone.addEventListener(evt, e => { e.preventDefault(); uploadZone.classList.add("dragover"); }));
  ["dragleave","drop"].forEach(evt => uploadZone.addEventListener(evt, e => { e.preventDefault(); uploadZone.classList.remove("dragover"); }));
  uploadZone.addEventListener("drop", e => { if(e.dataTransfer.files.length) handleFiles(e.dataTransfer.files); });

  function buildSummary(){
    const clothingType = document.querySelector('input[name="clothingType"]:checked').value;
    const fabric = document.getElementById("fabricSelect").value;
    const stitching = document.getElementById("stitchingSelect").value;
    const embroidery = document.getElementById("embroiderySelect").value;
    const printing = document.getElementById("printingSelect").value;
    const size = document.getElementById("sizeSelectCustom").value;
    const notes = document.getElementById("notesArea").value || "—";
    const name = document.getElementById("coName").value;
    const phone = document.getElementById("coPhone").value;
    const email = document.getElementById("coEmail").value;

    document.getElementById("coSummary").innerHTML = `
      <div class="cs-row"><span>Clothing Type</span><span>${clothingType}</span></div>
      <div class="cs-row"><span>Fabric</span><span>${fabric}</span></div>
      <div class="cs-row"><span>Colour</span><span>${selectedColor || "Not selected"}</span></div>
      <div class="cs-row"><span>Stitching</span><span>${stitching}</span></div>
      <div class="cs-row"><span>Embroidery</span><span>${embroidery}</span></div>
      <div class="cs-row"><span>Printing</span><span>${printing}</span></div>
      <div class="cs-row"><span>Size</span><span>${size}</span></div>
      <div class="cs-row"><span>Quantity</span><span>${qty}</span></div>
      <div class="cs-row"><span>Reference Files</span><span>${uploadedFiles.length ? uploadedFiles.length + " file(s)" : "None"}</span></div>
      <div class="cs-row"><span>Notes</span><span>${notes}</span></div>
      <div class="cs-row"><span>Contact</span><span>${name} · ${phone} · ${email}</span></div>
    `;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    if(currentStep !== totalSteps) return;
    const ref = "AIFA-CO-" + Math.floor(100000 + Math.random()*900000);
    document.getElementById("coRefNum").textContent = ref;
    document.getElementById("coSuccess").classList.add("show");
    document.querySelector('#customOrderForm button[type="submit"]').style.display = "none";
    AIFA.toast("Custom order request sent");
  });

  showStep(1);
});
