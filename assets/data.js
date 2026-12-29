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
  email: "umairhamzanaeem@gmail.com",
  address: "Lahore, Pakistan"
};

/* ------------------------------------------------------------------
   BAG RANGE
   Every kind of bag. "art" picks the drawing (delivery, office, school,
   laptop, travel, tote). status: "available" or "soon".
   When a new bag is ready, change its status to "available".
   ------------------------------------------------------------------ */
window.RANGE = [
  { art: "delivery", name: "Delivery bags", status: "available",
    text: "Insulated food delivery backpacks. Any colour, with your shop's name." },
  { art: "office",   name: "Office bags",   status: "soon",
    text: "Office bags and briefcases. Tell us what you need." },
  { art: "school",   name: "School bags",   status: "soon",
    text: "Backpacks for school and college." },
  { art: "laptop",   name: "Laptop bags",   status: "soon",
    text: "Laptop bags with a shoulder strap." },
  { art: "travel",   name: "Travel bags",   status: "soon",
    text: "Trolley bags for trips." },
  { art: "tote",     name: "Tote bags",     status: "soon",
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
    { icon: "heat",   title: "Keeps food hot", text: "Insulated inside so meals arrive warm." },
    { icon: "straps", title: "Strong straps",  text: "Wide adjustable straps with metal buckles." },
    { icon: "colour", title: "Any colour",     text: "Made to order in the colour you choose." },
    { icon: "logo",   title: "Your logo",      text: "Ask us to print your shop's logo on it." }
  ]
};
