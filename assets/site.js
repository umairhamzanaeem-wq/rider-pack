(function () {
  document.documentElement.classList.add("js");
  const S = window.SITE, P = window.PRODUCT, R = window.RANGE, ART = window.BAGSPRO_ART;
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => `${S.currency} ${Number(n).toLocaleString("en-US")}`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sel = { fabric: P.fabrics[0].id, size: P.sizes[0].id, color: P.defaultColor || P.colors[0].name };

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
  $("teamBtn").href = wa(ph[0], `Hi ${S.brand}, I want bags for my team.\n\nBag type: \nHow many: \nColour: \n\nI will send my logo here.`);

  /* ---------- Living logo + hero stage: the bag in the "A" keeps changing ---------- */
  const types = R.map((r) => r.art);
  const words = { delivery: "delivery", office: "the office", school: "school", laptop: "your laptop", travel: "travel", tote: "shopping" };
  $("logo").innerHTML = ART.logo(true);
  $("footLogo").innerHTML = ART.logo(false);
  $("stageArt").innerHTML = types.map((t, i) => ART.bagMark(t, "st-bag" + (i === 0 ? " on" : ""))).join("");
  $("stageDots").innerHTML = R.map((r, i) =>
    `<button class="sd${i === 0 ? " on" : ""}" role="tab" aria-selected="${i === 0}" data-i="${i}" title="${esc(r.name)}"><span>${esc(r.name)}</span></button>`).join("");
  $("teamArt").innerHTML = ["office", "delivery", "tote"].map((t) => ART.bagMark(t)).join("");

  let bagIndex = 0, timer = null, firstTick = true;
  function showBag(i) {
    bagIndex = (i + types.length) % types.length;
    const t = types[bagIndex], r = R[bagIndex];
    document.querySelectorAll(".lg-bag").forEach((g) => g.classList.toggle("on", g.dataset.bag === t));
    const a = document.querySelector("#logo .lg-a");
    if (a) { a.classList.remove("pop"); void a.getBBox(); a.classList.add("pop"); }
    document.querySelectorAll(".st-bag").forEach((s, k) => s.classList.toggle("on", k === bagIndex));
    document.querySelectorAll(".sd").forEach((d, k) => { d.classList.toggle("on", k === bagIndex); d.setAttribute("aria-selected", k === bagIndex); });
    $("stageName").textContent = r.name;
    const on = r.status === "available";
    $("stageStatus").textContent = on ? "Available now" : "Coming soon";
    $("stageStatus").className = "pill " + (on ? "pill-on" : "pill-soon");
    const w = $("heroWord");
    w.classList.remove("in"); void w.offsetWidth;
    w.textContent = words[t] || r.name.toLowerCase();
    w.classList.add("in");
  }
  function play(delay) {
    clearInterval(timer); clearTimeout(timer);
    if (calm) return;
    timer = setTimeout(() => {
      if (firstTick) { firstTick = false; showBag(bagIndex); }
      timer = setInterval(() => showBag(bagIndex + 1), 2600);
    }, delay);
  }
  $("stageDots").addEventListener("click", (e) => {
    const d = e.target.closest(".sd"); if (!d) return;
    firstTick = false; showBag(+d.dataset.i); play(7000);
  });
  $("logo").addEventListener("mouseenter", () => { if (!calm) { firstTick = false; showBag(bagIndex + 1); play(2600); } });
  document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : play(2600)));
  play(2600);

  /* Tilt the big bag with the mouse */
  const stage = $("stage"), stageArt = $("stageArt");
  if (!calm && window.matchMedia("(hover: hover)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const b = stage.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      stageArt.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
    });
    stage.addEventListener("pointerleave", () => (stageArt.style.transform = ""));
  }

  /* ---------- Ticker ---------- */
  const tick = ["Parachute", "Rexine", "Tarpol", "Large 17 inch", "Small 15 inch", "Any colour", "Your shop's name", "Order on WhatsApp", "Lahore, Pakistan"];
  const tickHtml = tick.map((t) => `<span>${t}</span><i></i>`).join("");
  $("ticker").innerHTML = tickHtml + tickHtml;

  /* ---------- Range ---------- */
  $("rangeGrid").innerHTML = R.map((r) => {
    const on = r.status === "available";
    const msg = `Hi ${S.brand}, I'm interested in ${r.name.toLowerCase()}. Please tell me more.`;
    return `<article class="card${on ? " card-on" : ""}" data-reveal>
      <div class="card-art">${ART.bagMark(r.art)}</div>
      <span class="pill ${on ? "pill-on" : "pill-soon"}">${on ? "Available now" : "Coming soon"}</span>
      <h3>${esc(r.name)}</h3>
      <p>${esc(r.text)}</p>
      ${on
        ? `<a class="card-link" href="#delivery">Design yours <span aria-hidden="true">→</span></a>`
        : `<a class="card-link" href="${wa(ph[0], msg)}" target="_blank" rel="noopener">Ask on WhatsApp <span aria-hidden="true">→</span></a>`}
    </article>`;
  }).join("");

  /* ---------- Tabs (preview / photos) ---------- */
  function showTab(name) {
    document.querySelectorAll(".tab").forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    $("panel-preview").hidden = name !== "preview";
    $("panel-photos").hidden = name !== "photos";
    if (name === "photos") syncGallery();
  }
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => showTab(t.dataset.tab)));

  /* ---------- Gallery ---------- */
  $("pName").textContent = P.name;
  $("pTagline").textContent = P.tagline;
  const slides = $("slides"), thumbs = $("thumbs");
  slides.innerHTML = P.images.map((im, i) =>
    `<div class="slide"><picture>${im.fast ? `<source type="image/webp" srcset="${im.fast}-640.webp 640w, ${im.fast}-960.webp 960w" sizes="(max-width: 860px) 100vw, 560px">` : ""}<img loading="lazy" decoding="async" src="${im.src}" alt="${esc(im.alt)}"></picture></div>`).join("");
  thumbs.innerHTML = P.images.map((im, i) =>
    `<button class="thumb" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${im.fast ? im.fast + "-thumb.webp" : im.src}" alt="" width="72" height="72" loading="lazy"></button>`).join("");
  let current = 0;
  const go = (i) => {
    i = Math.max(0, Math.min(P.images.length - 1, i));
    slides.scrollTo({ left: i * slides.clientWidth });
  };
  function syncGallery() {
    if (!slides.clientWidth) return;
    current = Math.round(slides.scrollLeft / slides.clientWidth);
    $("counter").textContent = `${current + 1} / ${P.images.length}`;
    thumbs.querySelectorAll(".thumb").forEach((t, i) => t.classList.toggle("active", i === current));
    $("prev").disabled = current === 0;
    $("next").disabled = current === P.images.length - 1;
  }
  slides.addEventListener("scroll", () => requestAnimationFrame(syncGallery), { passive: true });
  thumbs.addEventListener("click", (e) => { const t = e.target.closest(".thumb"); if (t) go(+t.dataset.i); });
  $("prev").addEventListener("click", () => go(current - 1));
  $("next").addEventListener("click", () => go(current + 1));
  slides.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  });
  if (P.images.length < 2) { $("prev").hidden = $("next").hidden = true; thumbs.hidden = true; }

  /* ---------- Colour helpers ---------- */
  const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const toHex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (hex, to, k) => { const a = rgb(hex), b = rgb(to); return toHex(a.map((v, i) => v + (b[i] - v) * k)); };
  const lum = (hex) => { const [r, g, b] = rgb(hex); return (r * 299 + g * 587 + b * 114) / 1000; };
  const isLight = (hex) => lum(hex) > 170;

  /* ---------- Options ---------- */
  $("fabrics").innerHTML = P.fabrics.map((f) =>
    `<button class="choice" data-group="fabric" data-val="${f.id}" aria-pressed="false"><b>${esc(f.label)}</b><small data-fp="${f.id}"></small></button>`).join("");
  $("sizes").innerHTML = P.sizes.map((s) =>
    `<button class="choice" data-group="size" data-val="${s.id}" aria-pressed="false"><b>${esc(s.label)}</b><small>${esc(s.note)}</small></button>`).join("");
  $("colors").innerHTML = P.colors.map((c) =>
    `<button class="color ${isLight(c.hex) ? "light" : ""}" data-group="color" data-val="${esc(c.name)}" aria-pressed="false" aria-label="${esc(c.name)}" title="${esc(c.name)}"><i style="--sw:${c.hex}"></i></button>`).join("");

  /* Price list table */
  $("priceTable").innerHTML =
    `<div class="t-row t-head"><div>Fabric</div>${P.sizes.map((s) => `<div>${esc(s.label)}<small>${esc(s.note)}</small></div>`).join("")}</div>` +
    P.fabrics.map((f) =>
      `<div class="t-row"><div class="t-fab">${esc(f.label)}</div>${P.sizes.map((s) =>
        `<button class="t-cell" data-fabric="${f.id}" data-size="${s.id}">${fmt(P.prices[f.id][s.id])}</button>`).join("")}</div>`).join("");

  /* Features */
  const ico = {
    heat: '<path d="M8 21h8M9 3c0 2-2 3-2 5s2 3 2 5M13 3c0 2-2 3-2 5s2 3 2 5M17 3c0 2-2 3-2 5s2 3 2 5"/>',
    straps: '<path d="M7 3v18M17 3v18M7 8h10M7 16h10"/><rect x="9" y="11" width="6" height="2" rx="1"/>',
    colour: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.5"/><circle cx="12" cy="7.5" r="1.5"/><circle cx="16" cy="10" r="1.5"/><path d="M12 21c-1.5 0-2-1-2-2s1-2 2.5-2H14"/>',
    logo: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M9 6V4h6v2M8 13l2.5-3 2 2.5L14 11l2 2"/>'
  };
  $("features").innerHTML = P.features.map((f) =>
    `<div class="feature" data-reveal><span class="f-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ico[f.icon] || ico.logo}</svg></span><b>${esc(f.title)}</b><p>${esc(f.text)}</p></div>`).join("");

  /* ---------- Live bag preview ---------- */
  const pv = $("pvBag");
  function drawPreview(hex, fabric, size, text) {
    const front = hex, side = mix(hex, "#000000", 0.32), top = mix(hex, "#ffffff", 0.28);
    const band = mix(hex, "#0E1B3D", 0.72), ink = isLight(hex) ? "#0E1B3D" : "#FFFFFF";
    const scale = size === "small" ? 0.86 : 1;
    const t = text.trim();
    const fs = t ? Math.min(44, Math.floor(232 / (t.length * 0.62))) : 0;
    const finish = {
      parachute: `<rect x="60" y="120" width="250" height="250" rx="10" fill="url(#pvSheen)" opacity=".35"/>`,
      rexine: `<path d="M84 120h56L92 370H60V150Z" fill="#fff" opacity=".22"/><path d="M160 120h22L130 370h-22Z" fill="#fff" opacity=".14"/>`,
      tarpol: `<rect x="60" y="120" width="250" height="250" rx="10" fill="url(#pvWeave)" opacity=".5"/>`
    }[fabric] || "";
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
        <path d="M310 120L350 70V104L310 154Z" fill="${mix(band, "#000000", 0.25)}"/>
        <path d="M92 112L130 80H336L306 112" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6" opacity=".8"/>
        <path d="M64 147H310L347 99" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 6" opacity=".8"/>
        <path d="M196 92v-8a42 24 0 0 1 84 0v8" fill="none" stroke="${band}" stroke-width="12" stroke-linecap="round"/>
        ${t
          ? `<text x="185" y="${262 + fs * 0.35}" text-anchor="middle" font-family="Poppins, system-ui, sans-serif" font-weight="800" font-size="${fs}" fill="${ink}" letter-spacing="-.5">${esc(t)}</text>`
          : `<rect x="107" y="210" width="156" height="104" rx="12" fill="none" stroke="${ink}" stroke-opacity=".55" stroke-width="3" stroke-dasharray="9 7"/>
             <text x="185" y="257" text-anchor="middle" font-family="Poppins, system-ui, sans-serif" font-weight="700" font-size="17" fill="${ink}" fill-opacity=".75">YOUR LOGO</text>
             <text x="185" y="282" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="${ink}" fill-opacity=".6">type your shop name</text>`}
      </g>`;
    pv.classList.remove("bump"); void pv.getBBox(); pv.classList.add("bump");
  }

  /* ---------- Custom colour, print text, quantity ---------- */
  const custom = { hex: $("customColor").value, note: "" };
  let printText = "", qty = 1;
  $("customColor").addEventListener("input", (e) => { custom.hex = e.target.value; sel.color = "Custom"; update(true); });
  $("customNote").addEventListener("input", (e) => { custom.note = e.target.value.trim(); update(); });
  $("printText").addEventListener("input", (e) => { printText = e.target.value; showTab("preview"); update(true); });
  const setQty = (n) => { qty = Math.max(1, Math.min(999, Math.round(+n) || 1)); $("qty").value = qty; update(); };
  $("qtyMinus").addEventListener("click", () => setQty(qty - 1));
  $("qtyPlus").addEventListener("click", () => setQty(qty + 1));
  $("qty").addEventListener("change", (e) => setQty(e.target.value));
  $("qtyQuick").addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b) setQty(b.dataset.q); });

  function update(redraw) {
    const price = P.prices[sel.fabric][sel.size];
    const total = price * qty;
    const fabric = P.fabrics.find((f) => f.id === sel.fabric).label;
    const size = P.sizes.find((s) => s.id === sel.size);
    const isCustom = sel.color === "Custom";
    const hex = isCustom ? custom.hex : (P.colors.find((c) => c.name === sel.color) || P.colors[0]).hex;
    const colorText = isCustom ? ("Custom" + (custom.note ? ` (${custom.note})` : "")) : sel.color;
    const desc = `${fabric} · ${size.label} (${size.note}) · ${colorText}`;
    $("customPanel").hidden = !isCustom;
    $("customSwatch").style.background = custom.hex;
    $("customHex").textContent = custom.hex.toUpperCase();

    $("colorName").textContent = isCustom ? "Custom" : sel.color;
    $("summary").textContent = `${qty} × ${desc}${printText.trim() ? ` · Print “${printText.trim()}”` : ""}`;
    $("unitLine").textContent = qty > 1 ? `${fmt(price)} each` : "Price";
    $("summaryPrice").textContent = fmt(total);
    $("barPrice").textContent = fmt(total);
    $("barSub").textContent = `${qty > 1 ? qty + " × " : ""}${fabric} · ${size.label} · ${isCustom ? "Custom" : sel.color}`;
    $("pvTag").innerHTML = `<i style="background:${hex}"></i>${esc(fabric)} · ${esc(size.label)} ${esc(size.note)}`;
    $("preview").style.setProperty("--glow", hex);

    document.querySelectorAll("[data-fp]").forEach((el) => (el.textContent = fmt(P.prices[el.dataset.fp][sel.size])));
    document.querySelectorAll("[data-group]").forEach((b) => {
      const on = sel[b.dataset.group] === b.dataset.val;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    document.querySelectorAll(".t-cell").forEach((c) =>
      c.classList.toggle("active", c.dataset.fabric === sel.fabric && c.dataset.size === sel.size));

    if (redraw !== false) drawPreview(hex, sel.fabric, sel.size, printText);

    const lines = [
      `Hi ${S.brand}, I want to order:`, "",
      P.name,
      `Fabric: ${fabric}`,
      `Size: ${size.label} (${size.note})`,
      `Colour: ${isCustom ? `Custom colour ${custom.hex.toUpperCase()}${custom.note ? ` – ${custom.note}` : ""}` : sel.color}`
    ];
    if (printText.trim()) lines.push(`Print on bag: ${printText.trim()}`);
    lines.push(`Quantity: ${qty}`);
    lines.push(qty > 1 ? `Price: ${fmt(price)} each, ${fmt(total)} total` : `Price: ${fmt(price)}`);
    const url = wa(ph[0], lines.join("\n"));
    $("orderBtn").href = url;
    $("barBtn").href = url;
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
      sel.fabric = c.dataset.fabric; sel.size = c.dataset.size; showTab("preview"); update(true);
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
})();
