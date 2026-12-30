(function () {
  "use strict";

  const WA_NUMBER = "919811077199";
  const BIZ_EMAIL = "ads_pharma@yahoo.co.in";
  const STORAGE_KEY = "ads_inquiry_v1";
  const NOTICE_KEY = "ads_notice_ok";
  const PAGE_LOADED_AT = Date.now();
  const MIN_FILL_MS = 2500;
  const SUBMIT_COOLDOWN_MS = 5000;
  const MAX_QTY_PER_SKU = 9999;
  const MAX_WA_TEXT = 1800;

  const PRODUCTS = [
    { id: "ADS-ONC-01", img: "assets/oncology.jpg", name: "Monoclonal Antibody Inj.", generic: "Targeted Anti-Cancer Biologic · IV Vial", category: "Oncology", pack: "1 Vial / Box", moq: 2, gst: "5% / Confirm", cold: true, rx: "Rx · Hospital", featured: 1, storage: "2°C–8°C Cold Chain", desc: "Specialty targeted oncology biologic supplied to hospitals and authorized pharmacies with verified batch documentation." },
    { id: "ADS-ONC-02", img: "assets/oncology.jpg", name: "Chemotherapy Lyophilized Inj.", generic: "Cytotoxic Oncology · Sterile Vial", category: "Oncology", pack: "1 Vial / Pack", moq: 5, gst: "5% / Confirm", cold: true, rx: "Rx · Hospital", featured: 2, storage: "2°C–8°C Cold Chain", desc: "Hospital-grade lyophilized anti-tumor injection packed in tamper-evident cartons for institutional procurement." },
    { id: "ADS-ONC-03", img: "assets/tablets-capsules.jpg", name: "Oral Kinase Inhibitor Caps", generic: "Targeted Therapy · Oral Oncology", category: "Oncology", pack: "30 Caps / Bottle", moq: 3, gst: "5% / Confirm", cold: false, rx: "Rx · Specialty", featured: 3, storage: "Below 25°C Dry", desc: "Sealed specialty oncology capsule bottle for outpatient treatment regimens and specialty chemists." },
    { id: "ADS-ONC-04", img: "assets/tablets-capsules.jpg", name: "Hormonal Anti-Tumor Tabs", generic: "Endocrine Oncology Therapy", category: "Oncology", pack: "10×10 Tabs / Box", moq: 5, gst: "5% / Confirm", cold: false, rx: "Rx · Specialty", featured: 7, storage: "Below 30°C Dry", desc: "Bulk strip boxes suitable for oncology clinics, nursing homes, and regional pharmacy chains." },
    { id: "ADS-ONC-05", img: "assets/critical-care.jpg", name: "Supportive Growth Factor PFS", generic: "Pre-Filled Syringe · Chemo Support", category: "Oncology", pack: "1 PFS / Tray", moq: 5, gst: "5% / Confirm", cold: true, rx: "Rx · Hospital", featured: 8, storage: "2°C–8°C Cold Chain", desc: "Pre-filled sterile syringe supporting chemo recovery protocols; shipped with insulated gel-pack protection." },
    { id: "ADS-INJ-01", img: "assets/critical-care.jpg", name: "Human Albumin 20% IV", generic: "Blood Fraction · Critical Care Infusion", category: "Injections & Critical Care", pack: "100 ml Bottle", moq: 4, gst: "5% / Confirm", cold: false, rx: "Rx · ICU", featured: 4, storage: "Below 25°C (No Freeze)", desc: "Sterile plasma expander infusion widely requested by ICUs, surgical wards, and multi-specialty hospitals." },
    { id: "ADS-INJ-02", img: "assets/oncology.jpg", name: "Broad-Spectrum Carbapenem", generic: "Critical Care IV Antibiotic", category: "Injections & Critical Care", pack: "10 Vials / Box", moq: 2, gst: "12% / Confirm", cold: false, rx: "Rx · ICU", featured: 5, storage: "Below 25°C Dry", desc: "High-demand hospital anti-infective injectable supplied in sealed institutional master packs." },
    { id: "ADS-INJ-03", img: "assets/critical-care.jpg", name: "IV Immunoglobulin (IVIG) 5%", generic: "Human Blood Fraction Biologic", category: "Injections & Critical Care", pack: "100 ml Vial", moq: 2, gst: "5% / Confirm", cold: true, rx: "Rx · ICU", featured: 9, storage: "2°C–8°C Cold Chain", desc: "Critical-care immunoglobulin formulation distributed with strict cold-chain handling and batch traceability." },
    { id: "ADS-INJ-04", img: "assets/iv-syringes.jpg", name: "Low-Molecular Heparin PFS", generic: "Anticoagulant Pre-Filled Syringe", category: "Injections & Critical Care", pack: "2 PFS / Pack", moq: 10, gst: "12% / Confirm", cold: false, rx: "Rx · Hospital", featured: 10, storage: "Below 25°C Dry", desc: "Ready-to-use anticoagulant pre-filled syringes for cardiology, ortho, and post-operative wards." },
    { id: "ADS-INJ-05", img: "assets/oncology.jpg", name: "Antifungal Liposomal IV Inj.", generic: "ICU Systemic Antifungal Class", category: "Injections & Critical Care", pack: "1 Vial / Carton", moq: 3, gst: "12% / Confirm", cold: true, rx: "Rx · ICU", featured: 11, storage: "2°C–8°C Cold Chain", desc: "Specialized critical-care antifungal vial available on priority dispatch for urgent hospital indents." },
    { id: "ADS-TAB-01", img: "assets/tablets-capsules.jpg", name: "Immunosuppressant Capsules", generic: "Transplant & Autoimmune Class", category: "Tablets & Capsules", pack: "10×10 Caps / Box", moq: 3, gst: "12% / Confirm", cold: false, rx: "Rx · Specialty", featured: 12, storage: "Below 25°C Dry", desc: "High-consistency specialty capsules stocked for nephrology clinics, hospitals, and repeat-Rx chemists." },
    { id: "ADS-TAB-02", img: "assets/tablets-capsules.jpg", name: "Cardiac & Antiplatelet Tabs", generic: "Specialty Cardiovascular Range", category: "Tablets & Capsules", pack: "10×15 Tabs / Box", moq: 10, gst: "12% / Confirm", cold: false, rx: "Rx · Retail/Hosp", featured: 13, storage: "Below 30°C Dry", desc: "Fast-moving blister packs with healthy shelf life for retail medical stores and nursing homes." },
    { id: "ADS-TAB-03", img: "assets/tablets-capsules.jpg", name: "Antiviral Therapy Tablets", generic: "Specialty Infectious Disease Class", category: "Tablets & Capsules", pack: "30 Tabs / Bottle", moq: 5, gst: "5% / 12%", cold: false, rx: "Rx · Specialty", featured: 14, storage: "Below 30°C Dry", desc: "Institutional and retail-ready HDPE bottle packaging with verified manufacturer seal." },
    { id: "ADS-TAB-04", img: "assets/tablets-capsules.jpg", name: "Nephrology Support Tabs", generic: "Chronic Care Oral Range", category: "Tablets & Capsules", pack: "10×10 Tabs / Box", moq: 6, gst: "12% / Confirm", cold: false, rx: "Rx · Chronic", featured: 15, storage: "Below 25°C Dry", desc: "Balanced wholesale stock option for dialysis centers, hospitals, and chronic-care pharmacies." },
    { id: "ADS-SRG-01", img: "assets/surgical-gloves.jpg", name: "Nitrile Examination Gloves", generic: "Powder-Free · Sizes S / M / L", category: "Surgical Items", pack: "100 Gloves / Box", moq: 10, gst: "12% / Confirm", cold: false, rx: "Surgical · Bulk", featured: 6, storage: "Cool Dry Place", desc: "Textured, powder-free nitrile exam gloves in dispenser boxes — ideal for clinics, labs, and wards." },
    { id: "ADS-SRG-02", img: "assets/iv-syringes.jpg", name: "Sterile IV Infusion Sets", generic: "DEHP-Free · Standard Drip Chamber", category: "Surgical Items", pack: "25 Sets / Pack", moq: 8, gst: "12% / Confirm", cold: false, rx: "Surgical · Bulk", featured: 16, storage: "Cool Dry Place", desc: "Individually EO-sterilized IV administration sets for day-care oncology, ICU, and general wards." },
    { id: "ADS-SRG-03", img: "assets/iv-syringes.jpg", name: "Disposable Syringes", generic: "Luer Lock · 2ml / 5ml / 10ml", category: "Surgical Items", pack: "100 Units / Box", moq: 10, gst: "12% / Confirm", cold: false, rx: "Surgical · Bulk", featured: 17, storage: "Cool Dry Place", desc: "Single-use sterile syringes with ultra-sharp needles packed in hospital master cartons." },
    { id: "ADS-SRG-04", img: "assets/surgical-gloves.jpg", name: "Sterile Surgical Gauze", generic: "Absorbent Pads & Crepe Rolls", category: "Surgical Items", pack: "12 Rolls / Box", moq: 10, gst: "12% / Confirm", cold: false, rx: "Surgical · Bulk", featured: 18, storage: "Cool Dry Place", desc: "High-absorbency surgical gauze and sterile dressing packs for operation theatres and clinics." }
  ];

  const ARC_SLIDES = [
    { img: "assets/oncology.jpg", title: "Monoclonal Inj.", short: "Oncology", sub: "Oncology · 2°C–8°C Cold Chain", cat: "Oncology", sku: "ADS-ONC-01", color: "#5C1D24" },
    { img: "assets/critical-care.jpg", title: "Human Albumin", short: "Critical Care", sub: "IV Infusion · ICU Specialty", cat: "Injections & Critical Care", sku: "ADS-INJ-01", color: "#14324B" },
    { img: "assets/tablets-capsules.jpg", title: "Oral Kinase Rx", short: "Oral Rx", sub: "Specialty Capsules & Strips", cat: "Tablets & Capsules", sku: "ADS-TAB-01", color: "#0F3B37" },
    { img: "assets/surgical-gloves.jpg", title: "Nitrile Gloves", short: "Surgical", sub: "Powder-Free · Sterile Bulk", cat: "Surgical Items", sku: "ADS-SRG-01", color: "#4E2B1E" },
    { img: "assets/iv-syringes.jpg", title: "Sterile IV Sets", short: "IV Supplies", sub: "EO-Sterilized · Hospital Grade", cat: "Surgical Items", sku: "ADS-SRG-02", color: "#183B4A" }
  ];

  const CAT_META = {
    "Oncology": { badge: "badge-onco", short: "Oncology" },
    "Injections & Critical Care": { badge: "badge-inj", short: "Critical Care" },
    "Tablets & Capsules": { badge: "badge-tab", short: "Tablets & Caps" },
    "Surgical Items": { badge: "badge-surg", short: "Surgical" }
  };

  const VALID_SKU_IDS = new Set(PRODUCTS.map((p) => p.id));
  const $ = (id) => document.getElementById(id);

  const state = {
    cat: "All", search: "", coldOnly: false, sort: "featured", view: "cards",
    arcIdx: 0, wheelAngle: 0, cart: loadCart(), modalId: null, lastSubmitAt: 0
  };

  function sanitizeText(value, maxLen) {
    return String(value || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLen);
  }
  function isSafeExternalUrl(url, prefix) { return typeof url === "string" && url.startsWith(prefix); }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }
  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.create(null);
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return Object.create(null);
      const clean = Object.create(null);
      Object.entries(parsed).forEach(([k, v]) => {
        if (!VALID_SKU_IDS.has(k)) return;
        const n = Number(v);
        if (!Number.isInteger(n) || n < 1) return;
        clean[k] = Math.min(n, MAX_QTY_PER_SKU);
      });
      return clean;
    } catch (e) { return Object.create(null); }
  }
  function saveCart() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart)); } catch (e) {} }
  function qtyFor(id) { return Number(state.cart[id] || 0); }
  function cartItems() { return Object.entries(state.cart).map(([id, qty]) => { const p = PRODUCTS.find((x) => x.id === id); return p ? { product: p, qty } : null; }).filter(Boolean); }
  function showToast(msg) {
    const t = $("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(showToast._t); showToast._t = setTimeout(() => t.classList.remove("show"), 2100);
  }

  /* ===== Generate Iconic Scalloped Starburst Seal Path ===== */
  function buildScallopPath() {
    const cx = 400, cy = 400, pts = 18, rOut = 382, rIn = 326;
    let d = "";
    for (let i = 0; i < pts; i++) {
      const a0 = (i / pts) * Math.PI * 2 - Math.PI / 2;
      const aMid = ((i + 0.5) / pts) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / pts) * Math.PI * 2 - Math.PI / 2;
      const x0 = cx + Math.cos(a0) * rIn, y0 = cy + Math.sin(a0) * rIn;
      const xm = cx + Math.cos(aMid) * rOut, ym = cy + Math.sin(aMid) * rOut;
      const x1 = cx + Math.cos(a1) * rIn, y1 = cy + Math.sin(a1) * rIn;
      if (i === 0) d += `M ${x0.toFixed(1)},${y0.toFixed(1)} `;
      d += `Q ${xm.toFixed(1)},${ym.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)} `;
    }
    d += "Z";
    $("scallopPath").setAttribute("d", d);
  }

  /* ===== Build & Drive Sweeping 5-Item Parabolic 3D Arc ===== */
  function buildArcStage() {
    const stage = $("arcStage");
    stage.innerHTML = ARC_SLIDES.map((s, i) => `
      <div class="arc-item" data-arc-idx="${i}">
        <div class="arc-bottle">
          <img src="${s.img}" alt="${escapeHtml(s.title)}" />
        </div>
        <div class="arc-item-tag">${escapeHtml(s.short)} · ${escapeHtml(s.sku)}</div>
      </div>
    `).join("");
    updateArc(false);
  }

  function wrappedOffset(i, active, len) {
    let diff = (i - active) % len;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  }

  function updateArc(animateText) {
    const len = ARC_SLIDES.length;
    const norm = ((state.arcIdx % len) + len) % len;
    const slide = ARC_SLIDES[norm];
    const mobile = window.innerWidth <= 720;
    const spreadX = mobile ? 150 : 258;
    const dropY = mobile ? 42 : 52;

    document.querySelectorAll("#arcStage .arc-item").forEach((el) => {
      const i = Number(el.dataset.arcIdx);
      const off = wrappedOffset(i, norm, len);
      const abs = Math.abs(off);
      const x = off * spreadX + (abs === 2 ? Math.sign(off) * (mobile ? -18 : -14) : 0);
      const y = abs * abs * dropY * 0.56 - (abs === 0 ? 18 : 0);
      const rotZ = off * 11;
      const rotY = off * -18;
      const scale = abs === 0 ? 1.12 : abs === 1 ? 0.80 : 0.62;
      const z = abs === 0 ? 90 : abs === 1 ? 20 : -80;
      el.classList.toggle("is-center", abs === 0);
      el.style.zIndex = String(10 - abs);
      el.style.opacity = abs === 0 ? "1" : abs === 1 ? "0.94" : "0.68";
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;
      el.style.filter = abs === 0 ? "none" : "saturate(0.92)";
    });

    // Update signature scalloped wheel theme color & rotation
    document.documentElement.style.setProperty("--wheel-color", slide.color);
    $("wheelRotor").style.transform = `rotate(${state.wheelAngle}deg)`;
    $("wheelCounter").textContent = `Nº ${String(norm + 1).padStart(2, "0")} / ${String(len).padStart(2, "0")}`;
    $("wheelSub").textContent = slide.sub;
    const inBag = qtyFor(slide.sku);
    $("wheelAddBtn").textContent = inBag > 0 ? `In Bag (${inBag})` : "+ Add Sample";
    const bttRing = $("backToTopRing");
    if (bttRing) bttRing.setAttribute("stroke", slide.color);

    const titleEl = $("wheelTitle");
    if (animateText) {
      titleEl.classList.add("swap");
      clearTimeout(updateArc._tt);
      updateArc._tt = setTimeout(() => {
        titleEl.textContent = slide.title;
        titleEl.classList.remove("swap");
      }, 150);
    } else {
      titleEl.textContent = slide.title;
    }
  }

  function stepArc(delta) {
    state.arcIdx += delta;
    state.wheelAngle -= delta * 20;
    updateArc(true);
  }

  /* ===== Cart & Catalog Logic ===== */
  function addQty(id, delta) {
    const prod = PRODUCTS.find((p) => p.id === id);
    if (!prod) return;
    const curr = qtyFor(id);
    const next = curr === 0 && delta > 0 ? prod.moq : curr + delta;
    if (next <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(next, MAX_QTY_PER_SKU);
    if (curr === 0 && delta > 0) showToast(`Added ${prod.name} (MOQ ${prod.moq})`);
    saveCart();
    renderAllDynamic(true);
  }
  function setExactQty(id, qty) {
    if (qty <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(qty, MAX_QTY_PER_SKU);
    saveCart();
    renderAllDynamic(true);
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (state.cat !== "All" && p.category !== state.cat) return false;
      if (state.coldOnly && !p.cold) return false;
      if (!q) return true;
      return [p.id, p.name, p.generic, p.category, p.pack, p.rx].some((f) => f.toLowerCase().includes(q));
    });
    list.sort((a, b) => {
      if (state.sort === "name_asc") return a.name.localeCompare(b.name);
      if (state.sort === "moq_asc") return a.moq - b.moq;
      if (state.sort === "cat") return a.category.localeCompare(b.category) || a.featured - b.featured;
      return a.featured - b.featured;
    });
    return list;
  }

  function renderCatalog() {
    const list = getFiltered();
    $("resultsCount").textContent = `Showing ${list.length} item${list.length === 1 ? "" : "s"}`;
    const grid = $("catalogGrid"), tw = $("catalogTableWrap"), empty = $("emptyState");
    if (!list.length) {
      grid.innerHTML = ""; $("catalogTableBody").innerHTML = "";
      empty.style.display = "block"; grid.classList.add("hidden"); tw.classList.remove("active");
      return;
    }
    empty.style.display = "none";
    grid.classList.toggle("hidden", state.view !== "cards");
    tw.classList.toggle("active", state.view === "table");

    grid.innerHTML = list.map((p) => {
      const meta = CAT_META[p.category], q = qtyFor(p.id);
      return `
        <article class="sku-card tilt-card ${q > 0 ? "in-cart" : ""}">
          <div class="sku-photo-wrap" data-open-modal="${p.id}">
            <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <div class="sku-photo-badges">
              <span class="sku-code tabular">${escapeHtml(p.id)}</span>
              <div class="badges">
                <span class="badge ${meta.badge}">${escapeHtml(meta.short)}</span>
                ${p.cold ? '<span class="badge badge-cold">2–8°C</span>' : ""}
              </div>
            </div>
          </div>
          <div>
            <h3 class="sku-title" data-open-modal="${p.id}">${escapeHtml(p.name)}</h3>
            <div class="sku-generic">${escapeHtml(p.generic)}</div>
          </div>
          <div class="sku-specs">
            <div><div class="spec-label">Pack</div><div class="spec-val tabular">${escapeHtml(p.pack)}</div></div>
            <div><div class="spec-label">MOQ</div><div class="spec-val tabular">${p.moq} packs</div></div>
            <div><div class="spec-label">GST*</div><div class="spec-val tabular">${escapeHtml(p.gst)}</div></div>
          </div>
          <div class="sku-actions">
            <div class="rate-tag">Live Quote<span>${escapeHtml(p.rx)}</span></div>
            ${q > 0 ? `<div class="stepper"><button type="button" class="step-btn" data-dec="${p.id}">−</button><span class="step-qty tabular">${q}</span><button type="button" class="step-btn" data-inc="${p.id}">+</button></div>`
              : `<button type="button" class="btn btn-primary btn-sm" data-inc="${p.id}">+ Add</button>`}
          </div>
        </article>`;
    }).join("");

    $("catalogTableBody").innerHTML = list.map((p) => {
      const meta = CAT_META[p.category], q = qtyFor(p.id);
      return `
        <tr>
          <td class="tabular" style="font-weight:700;color:var(--ink-muted)">${escapeHtml(p.id)}</td>
          <td><button type="button" style="border:0;background:transparent;padding:0;text-align:left;cursor:pointer;display:flex;align-items:center;gap:10px" data-open-modal="${p.id}"><img class="table-thumb" src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" /><span><strong style="display:block;color:var(--ink)">${escapeHtml(p.name)}</strong><span style="font-size:11.5px;color:var(--ink-muted)">${escapeHtml(p.generic)}</span></span></button></td>
          <td><span class="badge ${meta.badge}">${escapeHtml(meta.short)}</span></td>
          <td class="tabular">${escapeHtml(p.pack)}</td>
          <td class="tabular" style="font-weight:700">${p.moq}</td>
          <td class="tabular">${escapeHtml(p.gst)}</td>
          <td>${p.cold ? '<span class="badge badge-cold">2–8°C</span>' : '<span style="font-size:12px;color:var(--ink-muted)">Ambient</span>'}</td>
          <td style="text-align:right;white-space:nowrap">${q > 0 ? `<div class="stepper"><button type="button" class="step-btn" data-dec="${p.id}">−</button><span class="step-qty tabular">${q}</span><button type="button" class="step-btn" data-inc="${p.id}">+</button></div>` : `<button type="button" class="btn btn-outline btn-sm" data-inc="${p.id}">+ Add</button>`}</td>
        </tr>`;
    }).join("");
  }

  function renderCartSurfaces(bump) {
    const items = cartItems(), skus = items.length, units = items.reduce((s, x) => s + x.qty, 0);
    const badge = $("navQuoteCount");
    badge.textContent = String(skus);
    if (bump) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
    $("drawerSub").textContent = `${skus} SKU${skus === 1 ? "" : "s"} · ${units} packs/boxes`;
    $("drawerTotalSkus").textContent = String(skus);
    $("drawerTotalUnits").textContent = String(units);

    if (!skus) {
      $("drawerBody").innerHTML = `<div class="empty-state" style="margin:auto 0;padding:34px 16px"><h3 style="font-family:var(--font-serif);font-size:24px">Bag is empty</h3><p style="font-size:13px;color:var(--ink-muted);margin-top:4px">Add medicines or surgical items to build a GST bulk inquiry.</p></div>`;
      $("selectedList").innerHTML = `<div class="selected-item" style="justify-content:center;color:rgba(247,244,238,0.72)">No items shortlisted yet.</div>`;
      $("summarySub").textContent = "Add SKUs from the catalog above or type directly in the form.";
    } else {
      $("drawerBody").innerHTML = items.map(({ product, qty }) => `
        <div class="drawer-item">
          <div class="drawer-item-top">
            <div><strong style="font-size:13.5px">${escapeHtml(product.name)}</strong><div class="drawer-item-sub tabular">${escapeHtml(product.id)} · ${escapeHtml(product.pack)}</div></div>
            <button type="button" class="remove-btn" data-remove="${product.id}">Remove</button>
          </div>
          <div class="drawer-item-bottom">
            <span style="font-size:12px;color:var(--ink-muted)">MOQ: ${product.moq} · GST: ${escapeHtml(product.gst)}</span>
            <div class="stepper"><button type="button" class="step-btn" data-dec="${product.id}">−</button><span class="step-qty tabular">${qty}</span><button type="button" class="step-btn" data-inc="${product.id}">+</button></div>
          </div>
        </div>`).join("");
      $("selectedList").innerHTML = items.map(({ product, qty }) => `<div class="selected-item"><div><strong style="display:block">${escapeHtml(product.name)}</strong><span class="tabular">${escapeHtml(product.id)} · ${escapeHtml(product.pack)}</span></div><span class="tabular" style="font-weight:800">${qty}×</span></div>`).join("");
      $("summarySub").textContent = `${skus} item${skus === 1 ? "" : "s"} shortlisted (${units} packs/boxes).`;
    }
  }

  function renderAllDynamic(bump) {
    updateArc(false);
    renderCatalog();
    renderCartSurfaces(bump);
  }

  function formatSkuListText() {
    const items = cartItems();
    return items.map(({ product, qty }, idx) => `${idx + 1}. ${product.name} [${product.id}] — ${qty} × (${product.pack})${product.cold ? " [Cold Chain]" : ""}`).join("\n");
  }
  function syncListToTextarea(notify) {
    const text = formatSkuListText();
    if (!text) { if (notify) showToast("Add items to your bag first"); return; }
    $("requirements").value = text;
    if (notify) showToast("Bag items pasted into form");
  }
  function buildInquiryMessage() {
    const firm = sanitizeText($("firmName").value, 120) || "(Firm Name)";
    const contact = sanitizeText($("contactPerson").value, 80) || "(Contact Person)";
    const phone = sanitizeText($("phone").value, 16) || "(Phone)";
    const type = sanitizeText($("customerType").value, 60);
    const gst = sanitizeText($("gstin").value, 15).toUpperCase();
    const dl = sanitizeText($("dlNumber").value, 40);
    const city = sanitizeText($("cityState").value, 80) || "(City/State)";
    const priority = sanitizeText($("priority").value, 60);
    const req = sanitizeText($("requirements").value, 1400) || formatSkuListText() || "(Please share wholesale rate sheet)";
    return [
      "Namaste Amit Drugs & Surgicals team,",
      "B2B Wholesale / GST Inquiry (via Catalog Preview):", "",
      `Firm / Hospital: ${firm}`, `Buyer Type: ${type}`, `Contact Person: ${contact}`,
      `Phone: ${phone}`, `City / State: ${city}`,
      gst ? `GSTIN: ${gst}` : null, dl ? `DL No.: ${dl}` : null,
      `Priority: ${priority}`, "", "Required Items / Notes:", req, "",
      "Please share availability, batch expiry & best GST wholesale quote."
    ].filter((l) => l !== null).join("\n").slice(0, MAX_WA_TEXT);
  }

  function closeOverlays() {
    $("overlay").classList.remove("open");
    $("drawer").classList.remove("open"); $("drawer").setAttribute("aria-hidden", "true");
    $("menuDrawer").classList.remove("open"); $("menuDrawer").setAttribute("aria-hidden", "true");
    $("detailModal").classList.remove("open");
    document.body.style.overflow = ""; state.modalId = null;
  }
  function openDrawer(id) {
    closeOverlays();
    $("overlay").classList.add("open");
    $(id).classList.add("open"); $(id).setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function openModal(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    closeOverlays();
    state.modalId = id;
    const meta = CAT_META[p.category];
    $("modalBadges").innerHTML = `<span class="badge ${meta.badge}">${escapeHtml(p.category)}</span><span class="sku-code tabular">${escapeHtml(p.id)}</span>${p.cold ? '<span class="badge badge-cold">2°C–8°C</span>' : ""}`;
    $("modalTitle").textContent = p.name;
    $("modalGeneric").textContent = p.generic;
    $("modalImg").src = p.img; $("modalImg").alt = p.name;
    $("modalDesc").textContent = p.desc;
    $("modalMeta").innerHTML = `
      <div><div class="spec-label">Pack</div><strong class="tabular">${escapeHtml(p.pack)}</strong></div>
      <div><div class="spec-label">MOQ</div><strong class="tabular">${p.moq} packs</strong></div>
      <div><div class="spec-label">GST*</div><strong class="tabular">${escapeHtml(p.gst)}</strong></div>
      <div><div class="spec-label">Storage</div><strong>${escapeHtml(p.storage)}</strong></div>`;
    $("modalAddBtn").textContent = qtyFor(id) > 0 ? `Add More (${qtyFor(id)} in bag)` : `Add to Bag (MOQ ${p.moq})`;
    $("overlay").classList.add("open"); $("detailModal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function moveCatGlide() {
    const g = $("catTabGlide"), a = document.querySelector("#catTabs .cat-tab.active");
    if (!g || !a) return;
    g.style.width = `${a.offsetWidth}px`;
    g.style.transform = `translateX(${a.offsetLeft - 4}px)`;
  }
  function selectCategory(cat, scroll) {
    state.cat = cat;
    document.querySelectorAll("#catTabs .cat-tab").forEach((btn) => {
      const active = btn.dataset.cat === cat;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    moveCatGlide(); renderCatalog();
    if (scroll) $("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function validateGstin(v) { return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v); }
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else fallbackCopy(text, msg);
  }
  function fallbackCopy(text, msg) {
    const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); showToast(msg); } catch (e) { showToast("Copy unavailable"); }
    document.body.removeChild(ta);
  }

  /* ===== Event Listeners ===== */
  $("wheelPrevBtn").addEventListener("click", () => stepArc(-1));
  $("wheelNextBtn").addEventListener("click", () => stepArc(1));
  $("wheelAddBtn").addEventListener("click", () => {
    const norm = ((state.arcIdx % ARC_SLIDES.length) + ARC_SLIDES.length) % ARC_SLIDES.length;
    addQty(ARC_SLIDES[norm].sku, 1);
  });
  $("wheelExploreBtn").addEventListener("click", () => {
    const norm = ((state.arcIdx % ARC_SLIDES.length) + ARC_SLIDES.length) % ARC_SLIDES.length;
    selectCategory(ARC_SLIDES[norm].cat, true);
  });

  const arcStage = $("arcStage");
  let dragStartX = null;
  arcStage.addEventListener("pointerdown", (e) => {
    dragStartX = e.clientX; arcStage.classList.add("dragging");
    if (arcStage.setPointerCapture) arcStage.setPointerCapture(e.pointerId);
  });
  function endArcDrag(e) {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX; dragStartX = null; arcStage.classList.remove("dragging");
    if (Math.abs(dx) > 36) stepArc(dx < 0 ? 1 : -1);
  }
  arcStage.addEventListener("pointerup", endArcDrag);
  arcStage.addEventListener("pointercancel", endArcDrag);
  arcStage.addEventListener("click", (e) => {
    const item = e.target.closest("[data-arc-idx]");
    if (!item) return;
    const i = Number(item.dataset.arcIdx), len = ARC_SLIDES.length;
    const norm = ((state.arcIdx % len) + len) % len;
    if (i === norm) openModal(ARC_SLIDES[norm].sku);
    else stepArc(wrappedOffset(i, norm, len));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOverlays();
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.key === "ArrowRight") stepArc(1);
    if (e.key === "ArrowLeft") stepArc(-1);
  });

  $("openMenuBtn").addEventListener("click", () => openDrawer("menuDrawer"));
  $("closeMenuBtn").addEventListener("click", closeOverlays);
  $("navDrawerLinks").addEventListener("click", (e) => { if (e.target.tagName === "A") closeOverlays(); });
  $("openDrawerBtn").addEventListener("click", () => openDrawer("drawer"));
  $("sideOpenDrawerBtn").addEventListener("click", () => openDrawer("drawer"));
  $("closeDrawerBtn").addEventListener("click", closeOverlays);
  $("closeModalBtn").addEventListener("click", closeOverlays);
  $("modalClose2").addEventListener("click", closeOverlays);
  $("overlay").addEventListener("click", closeOverlays);

  document.querySelectorAll("[data-filter-jump]").forEach((c) => c.addEventListener("click", () => selectCategory(c.dataset.filterJump, true)));
  $("catTabs").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) selectCategory(b.dataset.cat, false); });
  $("searchInput").addEventListener("input", (e) => { state.search = e.target.value; $("clearSearchBtn").classList.toggle("visible", !!state.search); renderCatalog(); });
  $("clearSearchBtn").addEventListener("click", () => { state.search = ""; $("searchInput").value = ""; $("clearSearchBtn").classList.remove("visible"); renderCatalog(); });
  $("coldChainToggle").addEventListener("click", () => { state.coldOnly = !state.coldOnly; $("coldChainToggle").classList.toggle("active", state.coldOnly); $("coldChainToggle").setAttribute("aria-pressed", String(state.coldOnly)); renderCatalog(); });
  $("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderCatalog(); });
  $("viewCardsBtn").addEventListener("click", () => { state.view = "cards"; $("viewCardsBtn").classList.add("active"); $("viewTableBtn").classList.remove("active"); renderCatalog(); });
  $("viewTableBtn").addEventListener("click", () => { state.view = "table"; $("viewTableBtn").classList.add("active"); $("viewCardsBtn").classList.remove("active"); renderCatalog(); });
  $("resetFiltersBtn").addEventListener("click", () => { state.search = ""; state.coldOnly = false; state.sort = "featured"; $("searchInput").value = ""; $("clearSearchBtn").classList.remove("visible"); $("coldChainToggle").classList.remove("active"); $("sortSelect").value = "featured"; selectCategory("All", false); });

  document.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]"); if (inc) return addQty(inc.dataset.inc, 1);
    const dec = e.target.closest("[data-dec]"); if (dec) return addQty(dec.dataset.dec, -1);
    const rem = e.target.closest("[data-remove]"); if (rem) { setExactQty(rem.dataset.remove, 0); showToast("Removed from bag"); return; }
    const mod = e.target.closest("[data-open-modal]"); if (mod) return openModal(mod.dataset.openModal);
  });
  $("modalAddBtn").addEventListener("click", () => { if (state.modalId) { addQty(state.modalId, 1); $("modalAddBtn").textContent = `Add More (${qtyFor(state.modalId)} in bag)`; } });
  $("proceedFormBtn").addEventListener("click", () => { syncListToTextarea(false); closeOverlays(); $("inquiry").scrollIntoView({ behavior: "smooth" }); });
  $("drawerWaBtn").addEventListener("click", () => {
    if (!cartItems().length) return showToast("Add at least 1 item first");
    const msg = ["Namaste Amit Drugs & Surgicals team,", "Please share live wholesale rates & batch expiry for:", "", formatSkuListText()].join("\n");
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });
  $("clearCartBtn").addEventListener("click", () => { state.cart = Object.create(null); saveCart(); renderAllDynamic(false); showToast("Inquiry bag cleared"); });
  $("syncListBtn").addEventListener("click", () => syncListToTextarea(true));
  $("sideApplyBtn").addEventListener("click", () => syncListToTextarea(true));

  $("gstin").addEventListener("input", (e) => {
    const val = e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, ""); e.target.value = val;
    const hint = $("gstHint");
    if (!val) { hint.textContent = "Required for GST tax invoice & wholesale credit terms."; hint.className = "field-hint"; }
    else if (val.length === 15 && validateGstin(val)) { hint.textContent = "GSTIN format looks valid."; hint.className = "field-hint ok"; }
    else { hint.textContent = `${val.length}/15 chars — standard Indian GSTIN format.`; hint.className = "field-hint error"; }
  });

  $("inquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fb = $("formFeedback");
    if ($("websiteHp").value.trim()) return;
    const now = Date.now();
    if (now - PAGE_LOADED_AT < MIN_FILL_MS) { fb.className = "form-feedback show err"; fb.textContent = "Please review your inquiry details for a moment and submit again."; return; }
    if (now - state.lastSubmitAt < SUBMIT_COOLDOWN_MS) { fb.className = "form-feedback show err"; fb.textContent = "Please wait 5 seconds before regenerating your inquiry."; return; }

    const firm = sanitizeText($("firmName").value, 120);
    const person = sanitizeText($("contactPerson").value, 80);
    const phone = $("phone").value.replace(/\D/g, "");
    const city = sanitizeText($("cityState").value, 80);
    const gst = sanitizeText($("gstin").value, 15).toUpperCase();
    const req = sanitizeText($("requirements").value, 1400) || formatSkuListText();
    if (!firm || !person || !city || !req) { fb.className = "form-feedback show err"; fb.textContent = "Please fill in Firm Name, Contact Person, City/State, and Requirement list."; return; }
    if (phone.length < 10 || phone.length > 13) { fb.className = "form-feedback show err"; fb.textContent = "Please enter a valid 10–13 digit mobile or WhatsApp number."; return; }
    if (gst && !validateGstin(gst)) { fb.className = "form-feedback show err"; fb.textContent = "Invalid 15-character GSTIN format."; return; }

    state.lastSubmitAt = now;
    const msg = buildInquiryMessage();
    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    const mailUrl = `mailto:${BIZ_EMAIL}?subject=${encodeURIComponent("B2B GST Inquiry — " + firm)}&body=${encodeURIComponent(msg)}`;

    fb.className = "form-feedback show ok"; fb.textContent = "";
    const st = document.createElement("strong"); st.textContent = "Inquiry ready to send! ";
    const txt = document.createTextNode("Preview mode — tap below to open your pre-filled message.");
    const links = document.createElement("div"); links.className = "feedback-links";
    if (isSafeExternalUrl(waUrl, `https://wa.me/${WA_NUMBER}?text=`)) {
      const a = document.createElement("a"); a.className = "btn btn-whatsapp btn-sm"; a.target = "_blank"; a.rel = "noopener noreferrer"; a.href = waUrl; a.textContent = "Open in WhatsApp"; links.appendChild(a);
    }
    if (isSafeExternalUrl(mailUrl, `mailto:${BIZ_EMAIL}?`)) {
      const m = document.createElement("a"); m.className = "btn btn-outline btn-sm"; m.href = mailUrl; m.textContent = "Send via Email"; links.appendChild(m);
    }
    const cb = document.createElement("button"); cb.type = "button"; cb.className = "btn btn-outline btn-sm"; cb.textContent = "Copy Message"; cb.addEventListener("click", () => copyText(msg, "Inquiry text copied")); links.appendChild(cb);
    fb.appendChild(st); fb.appendChild(txt); fb.appendChild(links);
    showToast("GST inquiry formatted for WhatsApp");
  });
  $("copyInquiryBtn").addEventListener("click", () => copyText(buildInquiryMessage(), "Inquiry message copied"));
  $("emailInquiryBtn").addEventListener("click", () => {
    const firm = sanitizeText($("firmName").value, 120) || "New Buyer";
    window.location.href = `mailto:${BIZ_EMAIL}?subject=${encodeURIComponent("B2B GST Inquiry — " + firm)}&body=${encodeURIComponent(buildInquiryMessage())}`;
  });

  $("faqList").addEventListener("click", (e) => {
    const b = e.target.closest(".faq-q"); if (!b) return;
    const open = b.closest(".faq-item").classList.toggle("open");
    b.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll("[data-div-count]").forEach((el) => {
    el.textContent = `${PRODUCTS.filter((p) => p.category === el.dataset.divCount).length} sample SKUs`;
  });

  // Scroll reveals + progress bar + back-to-top
  document.querySelectorAll(".divisions-grid .reveal, .trust-grid .reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));

  let ticking = false;
  function updateScroll() {
    ticking = false;
    $("siteHeader").classList.toggle("scrolled", window.scrollY > 12);
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / max));
    $("scrollProgress").style.transform = `scaleX(${pct.toFixed(4)})`;
    $("backToTop").classList.toggle("show", window.scrollY > 380);
    $("backToTopRing").style.strokeDashoffset = (128.8 * (1 - pct)).toFixed(2);
    updateStoryScroll();
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  $("backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("resize", () => { updateArc(false); moveCatGlide(); });

  // Pointer-tracked 3D Tilt & Glare (fine pointers)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let activeTilt = null;
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".tilt-card");
      if (activeTilt && activeTilt !== card) { activeTilt.style.setProperty("--rx", "0deg"); activeTilt.style.setProperty("--ry", "0deg"); activeTilt = null; }
      if (!card) return;
      activeTilt = card;
      const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
    });
  }

  // Privacy Notice Bar
  const pb = $("privacyBar");
  try { if (localStorage.getItem(NOTICE_KEY) !== "1") pb.style.display = "flex"; } catch (e) { pb.style.display = "flex"; }
  $("privacyOkBtn").addEventListener("click", () => { pb.style.display = "none"; try { localStorage.setItem(NOTICE_KEY, "1"); } catch (e) {} });

  /* ===== KILNHOUSE INTERACTIONS: Read-the-Label, Cold-Room & Cursor Wordmark ===== */
  const LABEL_NOTES = [
    { title: "01 · Verified Batches", body: "Direct wholesale sourcing with clear batch number and expiry dates on every dispatch." },
    { title: "02 · 2°C–8°C Cold Chain", body: "Insulated gel-pack protection for oncology biologics, IVIG, and critical-care vials." },
    { title: "03 · GST-Ready Billing", body: "Transparent B2B tax invoices under GSTIN 07ABBFA6714D1ZW for chemists & hospitals." }
  ];
  let readWords = [];
  let readMarks = [];

  function initReadLabel() {
    const prose = $("readProse");
    if (!prose) return;
    const nodes = Array.from(prose.childNodes);
    const frag = document.createDocumentFragment();
    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement("span");
            span.className = "read-word";
            span.textContent = part;
            frag.appendChild(span);
          }
        });
      } else {
        frag.appendChild(node.cloneNode(true));
      }
    });
    prose.textContent = "";
    prose.appendChild(frag);
    readWords = Array.from(prose.querySelectorAll(".read-word, .read-mark"));
    readMarks = Array.from(prose.querySelectorAll(".read-mark"));
    if ($("wordsTotalCount")) $("wordsTotalCount").textContent = String(readWords.length).padStart(2, "0");
  }

  function updateStoryScroll() {
    // Chapter 1: Spotlight Read-the-Label scan
    const secLabel = $("story-label");
    if (secLabel && readWords.length) {
      const r = secLabel.getBoundingClientRect();
      const vh = window.innerHeight;
      const rawP = (vh * 0.78 - r.top) / (r.height * 0.72);
      const p = Math.max(0, Math.min(1, rawP));
      const litCount = Math.round(p * readWords.length);
      readWords.forEach((el, idx) => {
        el.classList.toggle("lit", idx < litCount);
        el.classList.toggle("current", idx === litCount - 1 && p < 1);
      });
      if ($("wordsReadCount")) $("wordsReadCount").textContent = String(litCount).padStart(2, "0");
      if ($("scanBarFill")) $("scanBarFill").style.transform = `scaleX(${p.toFixed(3)})`;
      if ($("spotlightSweep")) $("spotlightSweep").style.transform = `translateY(${(-20 + p * 230).toFixed(1)}%)`;
      if ($("spotlightBeam")) $("spotlightBeam").style.transform = `translateY(${((p - 0.5) * 60).toFixed(1)}px)`;
      let activeNoteIdx = 0;
      readMarks.forEach((m, i) => { if (m.classList.contains("lit")) activeNoteIdx = i; });
      const note = LABEL_NOTES[activeNoteIdx];
      const box = $("scanNoteBox");
      if (box && note) {
        box.textContent = "";
        const st = document.createElement("strong");
        st.textContent = note.title;
        box.appendChild(st);
        box.appendChild(document.createTextNode(note.body));
      }
    }

    // Chapter 2: Cold-Room circular clip & temperature countdown (25°C -> 2°C)
    const secCold = $("story-cold");
    if (secCold) {
      const r = secCold.getBoundingClientRect();
      const vh = window.innerHeight;
      const rawP = (vh * 0.92 - r.top) / (vh * 0.65);
      const p = Math.max(0, Math.min(1, rawP));
      const radius = 58 + p * 56;
      secCold.style.clipPath = `circle(${radius.toFixed(1)}% at 50% 50%)`;
      const temp = Math.round(25 - p * 23);
      if ($("coldTempNum")) $("coldTempNum").textContent = String(Math.max(2, temp));
    }
  }

  function initKilnWordmark() {
    const el = $("kilnWordmark");
    if (!el) return;
    el.textContent = "";
    const text = "AMIT DRUGS";
    const chars = [];
    for (const ch of text) {
      const sp = document.createElement("span");
      if (ch === " ") {
        sp.className = "kw-space";
        sp.textContent = " ";
      } else {
        sp.className = "kw-char";
        sp.textContent = ch;
        chars.push(sp);
      }
      el.appendChild(sp);
    }
    el.addEventListener("pointermove", (e) => {
      chars.forEach((c) => {
        const cr = c.getBoundingClientRect();
        const dist = Math.abs(e.clientX - (cr.left + cr.width / 2));
        const k = Math.max(0, 1 - dist / 140);
        c.style.transform = `translateY(${(-k * 16).toFixed(1)}px) scaleY(${(1 + k * 0.22).toFixed(3)})`;
        c.style.color = k > 0.35 ? "#F0DFC2" : "#E07A3D";
      });
    });
    el.addEventListener("pointerleave", () => {
      chars.forEach((c) => { c.style.transform = ""; c.style.color = ""; });
    });
  }

  $("coldFilterJumpBtn").addEventListener("click", (e) => {
    e.preventDefault();
    state.coldOnly = true;
    $("coldChainToggle").classList.add("active");
    $("coldChainToggle").setAttribute("aria-pressed", "true");
    selectCategory("All", true);
  });
  $("footerTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  $("footerRateForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const firm = sanitizeText($("footerFirmInput").value, 80) || "New Buyer";
    const msg = `Namaste Amit Drugs & Surgicals team, please share your latest wholesale rate sheet for ${firm}.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });

  // Boot
  initReadLabel();
  initKilnWordmark();
  buildScallopPath();
  buildArcStage();
  renderAllDynamic(false);
  moveCatGlide();
  updateScroll();
  requestAnimationFrame(() => { moveCatGlide(); updateScroll(); });
})();
