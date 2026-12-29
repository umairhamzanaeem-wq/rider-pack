/* ==================================================================
   EDIT YOUR WEBSITE HERE
   Everything the customer sees (contact, bags, photos, prices, colours)
   comes from this one file. Change a value, save, refresh the page.
   ================================================================== */

window.SITE = {
  brand: "BagsPro",
  currency: "Rs.",
  // Phone number (used for normal calls AND WhatsApp orders).
  phones: [
    { show: "03104525194", intl: "923104525194" }
  ],
  email: "info@bagspro.online",
  address: "Worldwide"   // shown in the footer under "We deliver"
};

/* ------------------------------------------------------------------
   BAG RANGE
   Every kind of bag. "art" picks the drawing (delivery, office, school,
   laptop, travel, tote). Delivery bags have a price list (below).
   The others show "Price on WhatsApp" until you add a "price" here,
   e.g.  price: 2500
   bulk: true  = bulk orders only (shown on the card, the big bag and the order).
   ------------------------------------------------------------------ */
window.RANGE = [
  { art: "delivery", name: "Delivery bags", word: "delivery",
    text: "Insulated food delivery backpacks. Any colour, with your shop's name." },
  { art: "office", bulk: true,   name: "Office bags",   word: "the office",
    text: "Office bags and briefcases, made in your colour." },
  { art: "school", bulk: true,   name: "School bags",   word: "school",
    text: "Backpacks for school and college." },
  { art: "laptop", bulk: true,   name: "Laptop bags",   word: "your laptop",
    text: "Laptop bags with a shoulder strap." },
  { art: "travel", bulk: true,   name: "Travel bags",   word: "travel",
    text: "Trolley bags for trips." },
  { art: "tote", bulk: true,     name: "Tote bags",     word: "shopping",
    text: "Tote and shopping bags with your shop's logo." }
];

/* ------------------------------------------------------------------
   DELIVERY BAG (the bag you can order now)
   ------------------------------------------------------------------ */
window.PRODUCT = {
  name: "Delivery Bag",
  tagline: "Insulated food delivery backpack. Made to order in any colour.",

  // Photos, in order. The first one is the cover.
  // "fast" points to small, quick-loading copies (photo-1-640.webp, photo-1-960.webp,
  // photo-1-thumb.webp). If you replace a photo, delete its "fast" part and the new
  // photo will show.
  images: [
    { src: "images/photo-1.jpg", fast: "images/photo-1", alt: "Blue delivery bag, front view with zip pocket" },
    { src: "images/photo-2.jpg", fast: "images/photo-2", alt: "Delivery bag with space for your logo" },
    { src: "images/photo-3.jpg", fast: "images/photo-3", alt: "Red delivery bag, back view with shoulder straps" }
  ],

  fabrics: [
    { id: "parachute", label: "Parachute" },
    { id: "rexine",    label: "Rexine" },
    { id: "tarpol",    label: "Tarpol" }
  ],

  sizes: [
    { id: "large", label: "Large", note: "17 inch" },
    { id: "small", label: "Small", note: "15 inch" }
  ],

  // prices[fabric][size]
  prices: {
    parachute: { large: 3500, small: 3000 },
    rexine:    { large: 4000, small: 3500 },
    tarpol:    { large: 4500, small: 4000 }
  },

  defaultColor: "Orange",        // colour selected when the page opens
  colors: [
    { name: "Red",    hex: "#D91414" },
    { name: "Blue",   hex: "#1F4FD8" },
    { name: "Black",  hex: "#151515" },
    { name: "Navy",   hex: "#1E2F5C" },
    { name: "Green",  hex: "#1F7A3E" },
    { name: "Yellow", hex: "#F5C518" },
    { name: "Orange", hex: "#F26B1D" },
    { name: "Pink",   hex: "#E0457B" },
    { name: "Maroon", hex: "#6E1423" },
    { name: "Grey",   hex: "#6B7078" }
  ],

  features: [
    { icon: "made",   title: "Made to order",  text: "Every bag is made for your order." },
    { icon: "colour", title: "Any colour",     text: "Pick from our colours or choose your own." },
    { icon: "logo",   title: "Your logo",      text: "Ask us to print your shop's logo on it." },
    { icon: "heat",   title: "Keeps food hot", text: "Delivery bags are insulated inside so meals arrive warm." }
  ]
};
