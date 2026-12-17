(function () {
  const S = window.SITE, P = window.PRODUCT;
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => `${S.currency} ${Number(n).toLocaleString("en-US")}`;
  const sel = { fabric: P.fabrics[0].id, size: P.sizes[0].id, color: P.defaultColor || P.colors[0].name };

  /* ---------- Contact links ---------- */
  const ph = S.phones;
  const tel = (n) => "tel:+" + n.intl;
  const wa = (n, text) => `https://wa.me/${n.intl}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  const icoCall = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/></svg>';
  document.querySelectorAll("[data-call]").forEach((a) => (a.href = tel(ph[0])));
  $("callRow").innerHTML = ph.map((n) => `<a class="btn btn-call" href="${tel(n)}">${icoCall}${n.show}</a>`).join("");
  $("contact").innerHTML = ph.map((n, i) => `
    <div class="c-num">
      <small>${ph.length > 1 ? `Number ${i + 1} · ` : ""}Call &amp; WhatsApp</small>
      <b>${n.show}</b>
      <div class="c-btns">
        <a class="mini mini-call" href="${tel(n)}">${icoCall}Call</a>
        <a class="mini mini-wa" href="${wa(n)}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>`).join("");
  document.querySelectorAll("[data-email]").forEach((a) => (a.href = `mailto:${S.email}`));
  document.querySelectorAll("[data-email-text]").forEach((el) => (el.textContent = S.email));
  document.querySelectorAll("[data-address]").forEach((el) => (el.textContent = S.address));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  $("pName").textContent = P.name;
  $("pTagline").textContent = P.tagline;

  /* ---------- Gallery ---------- */
  const slides = $("slides"), thumbs = $("thumbs");
  slides.innerHTML = P.images.map((im, i) =>
    `<div class="slide"><img src="${im.src}" alt="${im.alt}" ${i ? 'loading="lazy"' : ""}></div>`).join("");
  thumbs.innerHTML = P.images.map((im, i) =>
    `<button class="thumb" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${im.src}" alt=""></button>`).join("");
  let current = 0;
  const go = (i) => {
    i = Math.max(0, Math.min(P.images.length - 1, i));
    slides.scrollTo({ left: i * slides.clientWidth });
  };
  const syncGallery = () => {
    current = Math.round(slides.scrollLeft / slides.clientWidth);
    $("counter").textContent = `${current + 1} / ${P.images.length}`;
    thumbs.querySelectorAll(".thumb").forEach((t, i) => t.classList.toggle("active", i === current));
    $("prev").disabled = current === 0;
    $("next").disabled = current === P.images.length - 1;
  };
  slides.addEventListener("scroll", () => requestAnimationFrame(syncGallery), { passive: true });
  thumbs.addEventListener("click", (e) => { const t = e.target.closest(".thumb"); if (t) go(+t.dataset.i); });
  $("prev").addEventListener("click", () => go(current - 1));
  $("next").addEventListener("click", () => go(current + 1));
  slides.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  });
  if (P.images.length < 2) { $("prev").hidden = $("next").hidden = true; thumbs.hidden = true; document.querySelector(".swipe-hint").hidden = true; }
  syncGallery();

  /* ---------- Options ---------- */
  $("fabrics").innerHTML = P.fabrics.map((f) =>
    `<button class="choice" data-group="fabric" data-val="${f.id}" aria-pressed="false"><b>${f.label}</b><small data-fp="${f.id}"></small></button>`).join("");
  $("sizes").innerHTML = P.sizes.map((s) =>
    `<button class="choice" data-group="size" data-val="${s.id}" aria-pressed="false"><b>${s.label}</b><small>${s.note}</small></button>`).join("");
  const isLight = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 170;
  };
  $("colors").innerHTML = P.colors.map((c) =>
    `<button class="color ${isLight(c.hex) ? "light" : ""}" data-group="color" data-val="${c.name}" aria-pressed="false" aria-label="${c.name}"><i style="--sw:${c.hex}"></i><span>${c.name}</span></button>`).join("");

  /* Price list table */
  $("priceTable").innerHTML =
    `<div class="t-row"><div>Fabric</div>${P.sizes.map((s) => `<div>${s.label}<small>${s.note}</small></div>`).join("")}</div>` +
    P.fabrics.map((f) =>
      `<div class="t-row"><div class="t-fab">${f.label}</div>${P.sizes.map((s) =>
        `<button class="t-cell" data-fabric="${f.id}" data-size="${s.id}">${fmt(P.prices[f.id][s.id])}</button>`).join("")}</div>`).join("");

  /* Features */
  $("features").innerHTML = P.features.map((f) => `<div class="feature"><b>${f.title}</b><p>${f.text}</p></div>`).join("");

  /* Custom colour */
  const custom = { hex: $("customColor").value, note: "" };
  $("customColor").addEventListener("input", (e) => { custom.hex = e.target.value; sel.color = "Custom"; update(); });
  $("customNote").addEventListener("input", (e) => { custom.note = e.target.value.trim(); update(); });

  function update() {
    const price = P.prices[sel.fabric][sel.size];
    const fabric = P.fabrics.find((f) => f.id === sel.fabric).label;
    const size = P.sizes.find((s) => s.id === sel.size);
    const isCustom = sel.color === "Custom";
    const colorText = isCustom ? ("Custom" + (custom.note ? ` (${custom.note})` : "")) : sel.color;
    const desc = `${fabric} · ${size.label} (${size.note}) · ${colorText}`;
    $("customPanel").hidden = !isCustom;
    $("customSwatch").style.background = custom.hex;
    $("customHex").textContent = custom.hex.toUpperCase();

    const priceEl = $("price");
    if (priceEl.textContent !== fmt(price)) {
      priceEl.textContent = fmt(price);
      priceEl.classList.remove("bump"); void priceEl.offsetWidth; priceEl.classList.add("bump");
    }
    $("priceSub").textContent = desc;
    $("colorName").textContent = `· ${isCustom ? "Custom" : sel.color}`;
    $("summary").textContent = desc;
    $("summaryPrice").textContent = fmt(price);
    $("barPrice").textContent = fmt(price);
    $("barSub").textContent = desc;

    document.querySelectorAll("[data-fp]").forEach((el) => (el.textContent = fmt(P.prices[el.dataset.fp][sel.size])));
    document.querySelectorAll("[data-group]").forEach((b) => {
      const on = sel[b.dataset.group] === b.dataset.val;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll(".t-cell").forEach((c) =>
      c.classList.toggle("active", c.dataset.fabric === sel.fabric && c.dataset.size === sel.size));

    const msg = `Hi Rider Pack, I want to order:\n\n${P.name}\nFabric: ${fabric}\nSize: ${size.label} (${size.note})\nColour: ${isCustom ? `Custom colour ${custom.hex.toUpperCase()}${custom.note ? ` – ${custom.note}` : ""}` : sel.color}\nPrice: ${fmt(price)}`;
    const url = wa(ph[0], msg);
    $("orderBtn").href = url;
    $("barBtn").href = url;
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-group]");
    if (b) {
      const wasCustom = sel.color === "Custom";
      sel[b.dataset.group] = b.dataset.val; update();
      if (b.dataset.val === "Custom" && !wasCustom) $("customPanel").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const c = e.target.closest(".t-cell");
    if (c) {
      sel.fabric = c.dataset.fabric; sel.size = c.dataset.size; update();
      document.querySelector(".price-box").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  /* ---------- Sticky bar: show on mobile when the main order button is off-screen ---------- */
  const bar = $("bar");
  const syncBar = () => {
    const r = $("orderBox").getBoundingClientRect();
    const visible = r.top < innerHeight && r.bottom > 0;
    bar.classList.toggle("show", !visible && window.scrollY > 200);
  };
  window.addEventListener("scroll", syncBar, { passive: true });
  window.addEventListener("resize", syncBar);

  update();
})();
