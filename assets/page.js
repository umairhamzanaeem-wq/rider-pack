/* Landing pages (e.g. /food-delivery-bags-wholesale/): contact links, bag art, order messages. Data comes from data.js. */
(function () {
  const S = window.SITE, ART = window.BAGSPRO_ART, me = document.currentScript;
  const bag = me.dataset.bag, bulk = !!me.dataset.bulk, n = S.phones[0];
  const wa = (t) => `https://wa.me/${n.intl}` + (t ? `?text=${encodeURIComponent(t)}` : "");
  const msg = `Hi ${S.brand}, I want ${bulk ? "a bulk order" : "to order"}: ${bag}.\n\nBag type: \nColour: \nHow many: \nCountry: \n\nI will send my logo here.`;
  const q = (s, f) => document.querySelectorAll(s).forEach(f);
  q("[data-call]", (a) => (a.href = "tel:+" + n.intl));
  q("[data-phone]", (el) => (el.textContent = n.show));
  q("[data-wa]", (a) => (a.href = wa(`Hi ${S.brand}, I'd like to know more about your bags.`)));
  q("[data-wa-order]", (a) => (a.href = wa(msg)));
  q("[data-email]", (a) => (a.href = `mailto:${S.email}`));
  q("[data-email-text]", (el) => (el.textContent = S.email));
  q("[data-mail-order]", (a) => (a.href = `mailto:${S.email}?subject=${encodeURIComponent(`Order – ${bag}`)}&body=${encodeURIComponent(msg)}`));
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
  q(".lp-art", (el) => { el.innerHTML = el.dataset.arts.split(" ").map((t) => ART.bagMark(t, "lp-bag", el.dataset.hex)).join(""); });
})();
