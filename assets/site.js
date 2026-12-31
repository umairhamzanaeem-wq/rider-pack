(function () {
  document.documentElement.classList.add("js");
  const S = window.SITE, P = window.PRODUCT, R = window.RANGE, ART = window.BAGSPRO_ART;
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => `${S.currency} ${Number(n).toLocaleString("en-US")}`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FONT = "Poppins, system-ui, sans-serif";
  const sel = { type: R[0].art, fabric: P.fabrics[0].id, size: P.sizes[0].id, color: P.defaultColor || P.colors[0].name };
  const rangeOf = (t) => R.find((r) => r.art === t) || R[0];

  /* ---------- Contact links ---------- */
  const ph = S.phones;
  const tel = (n) => "tel:+" + n.intl;
  const wa = (n, text) => `https://wa.me/${n.intl}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  const icoCall = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/></svg>';
  document.querySelectorAll("[data-call]").forEach((a) => (a.href = tel(ph[0])));
  document.querySelectorAll("[data-wa]").forEach((a) => (a.href = wa(ph[0], `Hi ${S.brand}, I'd like to know more about your bags.`)));
  $("callRow").innerHTML = ph.map((n) => `<a class="btn btn-call" href="${tel(n)}">${icoCall}Call ${n.show}</a>`).join("");
  $("contact").innerHTML = ph.map((n, i) => `
    <div class="c-num">
      <small>${ph.length > 1 ? `Number ${i + 1} · ` : ""}Call &amp; WhatsApp</small>
      <b>${n.show}</b>
      <div class="c-btns">
        <a class="mini mini-call" href="${tel(n)}">${icoCall}Call</a>
        <a class="mini mini-wa" href="${wa(n)}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>`).join("");
  document.querySelectorAll("[data-phone]").forEach((el) => (el.textContent = ph[0].show));
  document.querySelectorAll("[data-email]").forEach((a) => (a.href = `mailto:${S.email}`));
  document.querySelectorAll("[data-email-text]").forEach((el) => (el.textContent = S.email));
  document.querySelectorAll("[data-address]").forEach((el) => (el.textContent = S.address));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  const teamMsg = `Hi ${S.brand}, I want bags for my team.\n\nBag type: \nHow many: \nColour: \n\nI will send my logo here.`;
  const mailto = (subject, body) => `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  $("teamBtn").href = wa(ph[0], teamMsg);
  $("teamMail").href = mailto(`Team order – ${S.brand}`, teamMsg);

  /* ---------- Colour helpers ---------- */
  const isLight = (hex) => ART.lum(hex) > 170;
  const custom = { hex: $("customColor").value, note: "" };
  const colorHex = () => (sel.color === "Custom" ? custom.hex : (P.colors.find((c) => c.name === sel.color) || P.colors[0]).hex);

  /* ---------- Living logo + hero stage ---------- */
  const types = R.map((r) => r.art);
  $("logo").innerHTML = ART.logo(true);
  $("footLogo").innerHTML = ART.logo(false);
  $("stageDots").innerHTML = R.map((r, i) =>
    `<button class="sd${i === 0 ? " on" : ""}" role="tab" aria-selected="${i === 0}" data-i="${i}" >${esc(r.name.replace(/ bags$/, ""))}</button>`).join("");
  $("teamArt").innerHTML = ["pouch", "delivery", "bucket"].map((t) => ART.bagMark(t)).join("");

  /* Big bags at the top: each one shows a sample shop name in its own colour */
  const SAMPLES = [["#F45200", "Ali Biryani"], ["#F5C518", "Pizza Point"], ["#D91414", "Burger Hub"]];
  const minPrice = Math.min(...Object.values(P.prices).flatMap((s) => Object.values(s)));
  const stageFrom = (r) => ($("stageFrom").textContent = r.price ? `From ${fmt(r.price)}` : r.art === "delivery" ? `From ${fmt(minPrice)}` : "Price on WhatsApp");
  stageFrom(R[0]);
  let bagIndex = 0, timer = null, firstTick = true;
  function drawStage() {
    $("stageArt").innerHTML = types.map((t, i) => {
      const [hex, name] = SAMPLES[i % SAMPLES.length];
      return `<svg class="st-bag${i === bagIndex ? " on" : ""}" viewBox="140 0 310 284" aria-hidden="true">${ART.paint(t, hex, name, FONT)}</svg>`;
    }).join("");
  }
  drawStage();

  function showBag(i) {
    bagIndex = (i + types.length) % types.length;
    const t = types[bagIndex], r = R[bagIndex];
    document.querySelectorAll("#logo .lg-bag").forEach((g) => g.classList.toggle("on", g.dataset.bag === t));
    const a = document.querySelector("#logo .lg-a");
    if (a) { a.classList.remove("pop"); void a.getBBox(); a.classList.add("pop"); }
    document.querySelectorAll(".st-bag").forEach((s, k) => s.classList.toggle("on", k === bagIndex));
    document.querySelectorAll(".sd").forEach((d, k) => { d.classList.toggle("on", k === bagIndex); d.setAttribute("aria-selected", k === bagIndex); });
    $("stageName").textContent = r.name;
    stageFrom(r);
    $("stagePill").textContent = r.bulk ? "Bulk orders" : "Available now";
    $("stagePill").className = "pill " + (r.bulk ? "pill-bulk" : "pill-on");
    $("stageGo").firstChild.textContent = `Order this ${r.name.toLowerCase().replace(/s$/, "")} `;
  }
  function stop() { clearInterval(timer); clearTimeout(timer); }
  function play(delay) {
    stop();
    if (calm) return;
    timer = setTimeout(() => {
      if (firstTick) { firstTick = false; showBag(bagIndex); }
      timer = setInterval(() => showBag(bagIndex + 1), 2800);
    }, delay);
  }
  const pick = (i, hold) => { firstTick = false; showBag(i); play(hold || 7000); };
  $("stageDots").addEventListener("click", (e) => { const d = e.target.closest(".sd"); if (d) pick(+d.dataset.i); });
  $("stageArt").addEventListener("click", () => pick(bagIndex + 1));
  $("stageGo").addEventListener("click", (e) => { e.preventDefault(); chooseType(types[bagIndex], true); });
  $("logo").addEventListener("mouseenter", () => { if (!calm) pick(bagIndex + 1, 2800); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play(2800)));
  play(2800);

  /* ---------- Range cards: hover paints the bag in every colour, click designs it ---------- */
  const cardHex = ["", "#1F4FD8", "#1F7A3E"];
  $("rangeGrid").innerHTML = R.map((r, i) => `
    <article class="card" data-type="${r.art}" data-hex="${cardHex[i % cardHex.length]}" data-reveal>
      <div class="card-art">${ART.bagMark(r.art, "", cardHex[i % cardHex.length] || null)}</div>
      <span class="pill ${r.bulk ? "pill-bulk" : "pill-on"}">${r.bulk ? "Bulk orders only" : "Order 1 or many"}</span>
      <h3>${esc(r.name)}</h3>
      <p>${esc(r.text)}</p>
      <a class="card-link" href="#delivery" data-type="${r.art}">Order this bag <span aria-hidden="true">→</span></a>
    </article>`).join("");
  document.querySelectorAll(".card").forEach((card) => {
    let t = null, k = 0;
    const art = card.querySelector(".card-art");
    const paint = (hex) => (art.innerHTML = ART.bagMark(card.dataset.type, "", hex));
    card.addEventListener("pointerenter", (e) => {
      if (calm || e.pointerType === "touch") return;
      clearInterval(t);
      paint(P.colors[k++ % P.colors.length].hex);
      t = setInterval(() => paint(P.colors[k++ % P.colors.length].hex), 520);
    });
    card.addEventListener("pointerleave", () => { clearInterval(t); paint(card.dataset.hex || null); });
  });
  $("rangeGrid").addEventListener("click", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    e.preventDefault();
    chooseType(c.dataset.type, true);
  });

  /* ---------- Tabs (preview / photos) ---------- */
  function showTab(name) {
    document.querySelectorAll(".tab").forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    $("panel-preview").hidden = name !== "preview";
    $("panel-photos").hidden = name !== "photos";
    if (name === "photos") syncGallery();
  }
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => showTab(t.dataset.tab)));

  /* ---------- Gallery (real bag photos; each bag can have its own) ---------- */
  const slides = $("slides"), thumbs = $("thumbs");
  let G = [], current = 0;
  function drawGallery(images) {
    if (images === G) return;
    G = images; current = 0;
    slides.innerHTML = G.map((im) =>
      `<div class="slide"><picture>${im.fast ? `<source type="image/webp" srcset="${im.fast}-640.webp 640w, ${im.fast}-960.webp 960w" sizes="(max-width: 860px) 100vw, 560px">` : ""}<img loading="lazy" decoding="async" src="${im.src}" alt="${esc(im.alt)}"></picture></div>`).join("");
    thumbs.innerHTML = G.map((im, i) =>
      `<button class="thumb" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${im.fast ? im.fast + "-thumb.webp" : im.src}" alt="" width="72" height="72" loading="lazy"></button>`).join("");
    slides.scrollLeft = 0;
    $("prev").hidden = $("next").hidden = thumbs.hidden = G.length < 2;
    syncGallery();
  }
  const go = (i) => { i = Math.max(0, Math.min(G.length - 1, i)); slides.scrollTo({ left: i * slides.clientWidth }); };
  function syncGallery() {
    if (!slides.clientWidth || !G.length) return;
    current = Math.round(slides.scrollLeft / slides.clientWidth);
    $("counter").textContent = `${current + 1} / ${G.length}`;
    thumbs.querySelectorAll(".thumb").forEach((t, i) => t.classList.toggle("active", i === current));
    $("prev").disabled = current === 0;
    $("next").disabled = current === G.length - 1;
  }
  slides.addEventListener("scroll", () => requestAnimationFrame(syncGallery), { passive: true });
  thumbs.addEventListener("click", (e) => { const t = e.target.closest(".thumb"); if (t) go(+t.dataset.i); });
  $("prev").addEventListener("click", () => go(current - 1));
  $("next").addEventListener("click", () => go(current + 1));
  slides.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(current + 1); if (e.key === "ArrowLeft") go(current - 1); });
  drawGallery(P.images);

  /* ---------- Real photos: wall, customers, and the swipe strip at the top on phones ---------- */
  const shots = [
    ...P.images.map((im) => ({ ...im, label: "Delivery bag" })),
    ...R.flatMap((r) => (r.images || []).map((im) => ({ ...im, label: r.name.replace(/s$/, "") })))
  ];
  const custShots = (S.customers || []).flatMap((c) => c.images.map((im) => ({ ...im, label: c.name })));
  const all = [...shots, ...custShots];
  const pic = (im, sizes, lazy) =>
    `<picture>${im.fast ? `<source type="image/webp" srcset="${im.fast}-640.webp 640w, ${im.fast}-960.webp 960w" sizes="${sizes}">` : ""}<img ${lazy ? 'loading="lazy" ' : ""}decoding="async" src="${im.src}" alt="${esc(im.alt)}"></picture>`;
  const tile = (im, reveal) =>
    `<button class="shot" data-shot="${all.indexOf(im)}"${reveal ? " data-reveal" : ""}>${pic(im, "(max-width: 560px) 50vw, 380px", true)}<span>${esc(im.label)}</span></button>`;
  $("shots").innerHTML = shots.map((im) => tile(im, true)).join("");
  /* One card per shop: one photo shows, swipe (or use the arrows) to see the rest */
  const arrow = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  $("customerList").innerHTML = (S.customers || []).map((c) => {
    const many = c.images.length > 1;
    return `<article class="cust" data-reveal>
      <div class="cust-view">
        <div class="cust-slides" tabindex="0" aria-label="Photos of the bag for ${esc(c.name)}">${c.images.map((im) =>
          `<button class="cust-slide" data-shot="${all.findIndex((a) => a.src === im.src)}">${pic(im, "(max-width: 560px) 92vw, 380px", true)}</button>`).join("")}</div>
        ${many ? `<button class="cust-nav cust-prev" aria-label="Previous photo">${arrow("M15 18l-6-6 6-6")}</button><button class="cust-nav cust-next" aria-label="Next photo">${arrow("M9 6l6 6-6 6")}</button><span class="cust-count">1 / ${c.images.length}</span>` : ""}
      </div>
      <div class="cust-foot"><b>${esc(c.name)}</b>${many ? `<span class="cust-dots">${c.images.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</span>` : ""}</div>
    </article>`;
  }).join("");
  document.querySelectorAll(".cust").forEach((card) => {
    const sl = card.querySelector(".cust-slides"), n = sl.children.length;
    const cur = () => Math.round(sl.scrollLeft / (sl.clientWidth || 1));
    const go = (i) => sl.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * sl.clientWidth });
    const sync = () => {
      const i = cur();
      const cnt = card.querySelector(".cust-count"); if (cnt) cnt.textContent = `${i + 1} / ${n}`;
      card.querySelectorAll(".cust-dots i").forEach((d, k) => d.classList.toggle("on", k === i));
      const p = card.querySelector(".cust-prev"), x = card.querySelector(".cust-next");
      if (p) { p.disabled = i === 0; x.disabled = i === n - 1; }
    };
    sl.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    card.querySelector(".cust-prev")?.addEventListener("click", () => go(cur() - 1));
    card.querySelector(".cust-next")?.addEventListener("click", () => go(cur() + 1));
    sl.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(cur() + 1); if (e.key === "ArrowLeft") go(cur() - 1); });
    sync();
  });
  if (!custShots.length) $("customers").hidden = true;
  /* Phone top strip: our own real bag photos only (customer bags have their own section) */
  const strip = shots;
  $("heroShots").innerHTML = strip.map((im, i) =>
    `<button class="hs" data-shot="${all.findIndex((a) => a.src === im.src)}" aria-label="${esc(im.alt)}">${pic(im, "(max-width: 860px) 66vw, 1px", true)}<span>${esc(im.label)}</span></button>`).join("");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-shot]"); if (!b) return;
    const im = all[+b.dataset.shot]; if (!im) return;
    $("zoomImg").src = im.src; $("zoomImg").alt = im.alt;
    $("zoom").showModal();
  });
  $("zoom").addEventListener("click", () => $("zoom").close());

  /* ---------- Options ---------- */
  function drawTypes() {
    const hex = colorHex();
    $("types").innerHTML = R.map((r) =>
      `<button type="button" class="type${r.art === sel.type ? " active" : ""}" role="radio" aria-checked="${r.art === sel.type}" data-type="${r.art}">${ART.bagMark(r.art, "", hex)}<span>${esc(r.name.replace(/ bags$/, ""))}</span></button>`).join("");
  }
  $("fabrics").innerHTML = P.fabrics.map((f) =>
    `<button class="choice" data-group="fabric" data-val="${f.id}" aria-pressed="false"><b>${esc(f.label)}</b><small data-fp="${f.id}"></small></button>`).join("");
  $("sizes").innerHTML = P.sizes.map((s) =>
    `<button class="choice" data-group="size" data-val="${s.id}" aria-pressed="false"><b>${esc(s.label)}</b><small>${esc(s.note)}</small></button>`).join("");
  $("colors").innerHTML = P.colors.map((c) =>
    `<button class="color ${isLight(c.hex) ? "light" : ""}" data-group="color" data-val="${esc(c.name)}" aria-pressed="false" aria-label="${esc(c.name)}" title="${esc(c.name)}"><i style="--sw:${c.hex}"></i></button>`).join("");

  $("priceTable").innerHTML =
    `<div class="t-row t-head"><div>Fabric</div>${P.sizes.map((s) => `<div>${esc(s.label)}<small>${esc(s.note)}</small></div>`).join("")}</div>` +
    P.fabrics.map((f) =>
      `<div class="t-row"><div class="t-fab">${esc(f.label)}</div>${P.sizes.map((s) =>
        `<button class="t-cell" data-fabric="${f.id}" data-size="${s.id}">${fmt(P.prices[f.id][s.id])}</button>`).join("")}</div>`).join("");

  const ico = {
    heat: '<path d="M8 21h8M9 3c0 2-2 3-2 5s2 3 2 5M13 3c0 2-2 3-2 5s2 3 2 5M17 3c0 2-2 3-2 5s2 3 2 5"/>',
    made: '<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    colour: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.5"/><circle cx="12" cy="7.5" r="1.5"/><circle cx="16" cy="10" r="1.5"/><path d="M12 21c-1.5 0-2-1-2-2s1-2 2.5-2H14"/>',
    logo: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M9 6V4h6v2M8 13l2.5-3 2 2.5L14 11l2 2"/>'
  };
  $("features").innerHTML = P.features.map((f) =>
    `<div class="feature" data-reveal><span class="f-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ico[f.icon] || ico.logo}</svg></span><b>${esc(f.title)}</b><p>${esc(f.text)}</p></div>`).join("");

  /* ---------- Live bag preview ---------- */
  const pv = $("pvBag");
  function drawDelivery(hex, fabric, size, text) {
    const front = hex, side = ART.mix(hex, "#000000", 0.32), top = ART.mix(hex, "#ffffff", 0.28);
    const band = ART.mix(hex, "#0E1B3D", 0.72), ink = isLight(hex) ? "#0E1B3D" : "#FFFFFF";
    const scale = size === "small" ? 0.86 : 1;
    const t = text.trim();
    const fs = t ? Math.min(44, Math.floor(232 / (t.length * 0.62))) : 0;
    const finish = {
      parachute: `<rect x="60" y="120" width="250" height="250" rx="10" fill="url(#pvSheen)" opacity=".35"/>`,
      rexine: `<path d="M84 120h56L92 370H60V150Z" fill="#fff" opacity=".22"/><path d="M160 120h22L130 370h-22Z" fill="#fff" opacity=".14"/>`,
      tarpol: `<rect x="60" y="120" width="250" height="250" rx="10" fill="url(#pvWeave)" opacity=".5"/>`
    }[fabric] || "";
    pv.setAttribute("viewBox", "0 0 400 400");
    pv.innerHTML = `
      <defs>
        <linearGradient id="pvSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
        <pattern id="pvWeave" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/></pattern>
        <clipPath id="pvFront"><rect x="60" y="120" width="250" height="250" rx="10"/></clipPath>
      </defs>
      <g class="pv-g" style="transform:scale(${scale})">
        <path d="M70 120L126 70H350L310 120Z" fill="${top}"/>
        <path d="M310 120L350 70V320L310 370Z" fill="${side}"/>
        <rect x="60" y="120" width="250" height="250" rx="10" fill="${front}"/>
        <g clip-path="url(#pvFront)">${finish}</g>
        <path d="M60 154V130a10 10 0 0 1 10-10H310V154Z" fill="${band}"/>
        <path d="M310 120L350 70V104L310 154Z" fill="${ART.mix(band, "#000000", 0.25)}"/>
        <path d="M92 112L130 80H336L306 112" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6" opacity=".8"/>
        <path d="M64 147H310L347 99" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6" opacity=".8"/>
        <path d="M196 92v-8a42 24 0 0 1 84 0v8" fill="none" stroke="${band}" stroke-width="12" stroke-linecap="round"/>
        ${t
          ? `<text x="185" y="${262 + fs * 0.35}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="${fs}" fill="${ink}" letter-spacing="-.5">${esc(t)}</text>`
          : `<rect x="107" y="210" width="156" height="104" rx="12" fill="none" stroke="${ink}" stroke-opacity=".55" stroke-width="3" stroke-dasharray="9 7"/>
             <text x="185" y="257" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="17" fill="${ink}" fill-opacity=".75">YOUR LOGO</text>
             <text x="185" y="282" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="${ink}" fill-opacity=".6">type your shop name</text>`}
      </g>`;
  }
  let lastType = sel.type;
  function drawPreview(hex, text) {
    if (sel.type === "delivery") drawDelivery(hex, sel.fabric, sel.size, text);
    else { pv.setAttribute("viewBox", "120 -30 350 340"); pv.innerHTML = ART.paint(sel.type, hex, text, FONT); }
    if (lastType !== sel.type) { pv.classList.remove("drop"); void pv.getBBox(); pv.classList.add("drop"); }
    lastType = sel.type;
  }

  /* Count the total up or down instead of jumping */
  const shown = new Map();
  function countTo(el, value) {
    const from = shown.get(el);
    shown.set(el, value);
    if (calm || from == null || from === value) { el.textContent = fmt(value); return; }
    const t0 = performance.now(), d = 450;
    const step = (now) => {
      if (shown.get(el) !== value) return;
      const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(from + (value - from) * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Inputs ---------- */
  let printText = "", notes = "", qty = 1;
  $("customColor").addEventListener("input", (e) => { custom.hex = e.target.value; sel.color = "Custom"; update(true); });
  $("customNote").addEventListener("input", (e) => { custom.note = e.target.value.trim(); update(false); });
  $("printText").addEventListener("input", (e) => { printText = e.target.value; showTab("preview"); update(true); });
  $("notes").addEventListener("input", (e) => { notes = e.target.value.trim(); update(false); });
  const setQty = (n) => { qty = Math.max(1, Math.min(999, Math.round(+n) || 1)); $("qty").value = qty; update(false); };
  $("qtyMinus").addEventListener("click", () => setQty(qty - 1));
  $("qtyPlus").addEventListener("click", () => setQty(qty + 1));
  $("qty").addEventListener("change", (e) => setQty(e.target.value));
  $("qtyQuick").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b) setQty(b.dataset.q); });

  function chooseType(t, scroll) {
    sel.type = t;
    showTab("preview");
    update(true);
    if (scroll) $("delivery").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }
  $("types").addEventListener("click", (e) => { const b = e.target.closest(".type"); if (b) chooseType(b.dataset.type); });

  function update(redraw) {
    const r = rangeOf(sel.type), isDelivery = sel.type === "delivery";
    const price = isDelivery ? P.prices[sel.fabric][sel.size] : (r.price || null);
    const fabric = P.fabrics.find((f) => f.id === sel.fabric).label;
    const size = P.sizes.find((s) => s.id === sel.size);
    const isCustom = sel.color === "Custom";
    const hex = colorHex();
    const colorText = isCustom ? ("Custom" + (custom.note ? ` (${custom.note})` : "")) : sel.color;
    const bagName = isDelivery ? P.name : r.name.replace(/s$/, "");
    $("bulkNote").hidden = !r.bulk;
    const desc = isDelivery ? `${bagName} · ${fabric} · ${size.label} (${size.note}) · ${colorText}` : `${bagName} · ${colorText}`;

    $("pName").textContent = bagName;
    $("pTagline").textContent = isDelivery ? P.tagline : r.text;
    $("stepFabric").hidden = $("stepSize").hidden = !isDelivery;
    const photos = isDelivery ? P.images : (r.images || []);
    document.querySelector('.tab[data-tab="photos"]').hidden = !photos.length;
    if (!photos.length && !$("panel-photos").hidden) showTab("preview");
    if (photos.length) drawGallery(photos);
    let n = 0;
    document.querySelectorAll(".info .step").forEach((st) => { const num = st.querySelector(".n"); if (!st.hidden && num) num.textContent = ++n; });

    $("customPanel").hidden = !isCustom;
    $("customSwatch").style.background = custom.hex;
    $("colorName").textContent = isCustom ? "Custom" : sel.color;
    $("summary").textContent = `${qty} × ${desc}${printText.trim() ? ` · Print “${printText.trim()}”` : ""}`;
    if (price) {
      $("unitLine").textContent = qty > 1 ? `${fmt(price)} each` : "Price";
      countTo($("summaryPrice"), price * qty);
      countTo($("barPrice"), price * qty);
    } else {
      shown.clear();
      $("unitLine").textContent = "Price";
      $("summaryPrice").textContent = $("barPrice").textContent = "On WhatsApp";
    }
    $("barSub").textContent = `${qty > 1 ? qty + " × " : ""}${bagName} · ${isCustom ? "Custom" : sel.color}`;
    $("pvTag").innerHTML = `<i style="background:${hex}"></i>${esc(bagName)}${isDelivery ? ` · ${esc(size.label)} ${esc(size.note)}` : ""}`;
    $("preview").style.setProperty("--glow", hex);

    document.querySelectorAll("[data-fp]").forEach((el) => (el.textContent = fmt(P.prices[el.dataset.fp][sel.size])));
    document.querySelectorAll("[data-group]").forEach((b) => {
      const on = sel[b.dataset.group] === b.dataset.val;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll(".t-cell").forEach((c) =>
      c.classList.toggle("active", isDelivery && c.dataset.fabric === sel.fabric && c.dataset.size === sel.size));

    if (redraw !== false) { drawPreview(hex, printText); drawTypes(); }

    const lines = [r.bulk ? `Hi ${S.brand}, I want a bulk order:` : `Hi ${S.brand}, I want to order:`, "", bagName];
    if (isDelivery) lines.push(`Fabric: ${fabric}`, `Size: ${size.label} (${size.note})`);
    lines.push(`Colour: ${isCustom ? `Custom colour ${custom.hex.toUpperCase()}${custom.note ? ` – ${custom.note}` : ""}` : sel.color}`);
    if (printText.trim()) lines.push(`Print on bag: ${printText.trim()}`);
    lines.push(`Quantity: ${qty}`);
    if (price) lines.push(qty > 1 ? `Price: ${fmt(price)} each, ${fmt(price * qty)} total` : `Price: ${fmt(price)}`);
    if (notes) lines.push(`Details: ${notes}`);
    if (!price) lines.push("", "Please tell me the price.");
    const url = wa(ph[0], lines.join("\n"));
    $("orderBtn").href = url;
    $("barBtn").href = url;
    $("emailOrderBtn").href = mailto(`Order – ${bagName} x ${qty}`, lines.join("\n"));
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-group]");
    if (b) {
      const wasCustom = sel.color === "Custom";
      sel[b.dataset.group] = b.dataset.val;
      showTab("preview");
      update(true);
      if (b.dataset.val === "Custom" && !wasCustom) $("customPanel").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const c = e.target.closest(".t-cell");
    if (c) {
      sel.type = "delivery"; sel.fabric = c.dataset.fabric; sel.size = c.dataset.size;
      showTab("preview"); update(true);
      $("delivery").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ---------- Reveal on scroll ---------- */
  document.querySelectorAll(".head, .duo > section, .team").forEach((el) => el.setAttribute("data-reveal", ""));
  if ("IntersectionObserver" in window && !calm) {
    const io = new IntersectionObserver((list) => list.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el, i) => { el.style.setProperty("--d", (i % 3) * 80 + "ms"); io.observe(el); });
  } else {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
  }

  /* ---------- Header shadow + sticky bar ---------- */
  let orderVisible = false;
  const syncBar = () => {
    $("top").classList.toggle("scrolled", scrollY > 8);
    const pastHero = $("delivery").getBoundingClientRect().top < innerHeight * 0.6;
    $("bar").classList.toggle("show", pastHero && !orderVisible);
  };
  new IntersectionObserver(([e]) => { orderVisible = e.isIntersecting; syncBar(); }).observe($("orderBox"));
  window.addEventListener("scroll", syncBar, { passive: true });

  update(true);

  /* Deep link from landing pages: /?bag=pouch#delivery opens the designer on that bag */
  const want = new URLSearchParams(location.search).get("bag");
  if (want && R.some((r) => r.art === want)) chooseType(want, location.hash === "#delivery");
})();
