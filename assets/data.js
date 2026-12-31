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
  address: "Worldwide",   // shown in the footer under "We deliver"

  // OUR CUSTOMERS: bags we made for real shops. To add a customer, copy one block.
  customers: [
    { name: "Kaka Fries Corner",
      images: [
        { src: "images/customer-kaka-1.jpg", fast: "images/customer-kaka-1", alt: "Delivery bag printed for Kaka Fries Corner, front with logo" },
        { src: "images/customer-kaka-2.jpg", fast: "images/customer-kaka-2", alt: "Delivery bag printed for Kaka Fries Corner, side with fries and tea" },
        { src: "images/customer-kaka-3.jpg", fast: "images/customer-kaka-3", alt: "Delivery bag printed for Kaka Fries Corner, side with the menu" }
      ] }
  ]
};

/* ------------------------------------------------------------------
   BAG RANGE
   The three bags we make. "art" picks the drawing (delivery, pouch,
   bucket). Delivery bags have a price list (below).
   Pouch and bucket bags show "Price on WhatsApp" until you add a
   "price" here, e.g.  price: 2500
   bulk: true  = bulk orders only (shown on the card, the big bag and the order).
   ------------------------------------------------------------------ */
window.RANGE = [
  { art: "delivery", name: "Delivery bags",
    text: "Insulated food delivery backpacks in 2 sizes and 3 fabrics. Any colour, with your shop's name." },
  { art: "pouch",    name: "Pouch bags",    word: "riders",
    text: "Like our delivery bag, but flatter. Any colour, with your shop's name.",
    // Real photos of this bag. They show under "Photos" when this bag is chosen.
    images: [
      { src: "images/pouch-1.jpg", fast: "images/pouch-1", alt: "Black pouch bag with carry handles and a clear pocket on top" }
    ] },
  { art: "bucket",   name: "Bucket bags",   word: "restaurants",
    text: "Like our delivery bag, but it opens on top. Any colour, with your shop's name." }
];

/* ------------------------------------------------------------------
   DELIVERY BAG (the bag you can order now)
   ------------------------------------------------------------------ */
window.PRODUCT = {
  name: "Delivery Bag",
  tagline: "Insulated food delivery backpack. Made to order in any colour.",

  // Photos, in order. The first one is the cover.
  // "fast" points to small, quick-loading copies (bag-1-640.webp, bag-1-960.webp,
  // bag-1-thumb.webp). If you replace a photo, delete its "fast" part and the new
  // photo will show.
  images: [
    { src: "images/bag-1.jpg", fast: "images/bag-1", alt: "Blue delivery bag, front view with zip pocket and buckle" },
    { src: "images/bag-2.jpg", fast: "images/bag-2", alt: "Red delivery bag, back view with shoulder straps" },
    { src: "images/bag-3.jpg", fast: "images/bag-3", alt: "Red delivery bag open at the front, showing the insulated inside and wire shelf" },
    { src: "images/bag-4.jpg", fast: "images/bag-4", alt: "Black delivery bag, front view with clear pocket" },
    { src: "images/bag-5.jpg", fast: "images/bag-5", alt: "Black delivery bag with size shown: 17 inch on each side" }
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
