/* Aifa International — product catalogue
   Single launch category: Women's Premium Printed Lawn, 3-Piece Suits */

const AIFA_PRODUCTS = [
  { id: 1,  name: "Wisteria Mist",        colorway: "Dust Blue Floral",     price: 4200, img: "assets/images/products/product-01.jpg" },
  { id: 2,  name: "Indigo Bloom",         colorway: "Midnight Floral",      price: 4400, img: "assets/images/products/product-02.jpg" },
  { id: 3,  name: "Wisteria Mist II",     colorway: "Dust Blue Floral",     price: 4200, img: "assets/images/products/product-03.jpg" },
  { id: 4,  name: "Slate Garden",         colorway: "Grey Botanical",       price: 4100, img: "assets/images/products/product-04.jpg" },
  { id: 5,  name: "Emerald Paisley",      colorway: "Teal Paisley",         price: 4500, img: "assets/images/products/product-05.jpg" },
  { id: 6,  name: "Emerald Paisley II",   colorway: "Teal Paisley",         price: 4500, img: "assets/images/products/product-06.jpg" },
  { id: 7,  name: "Saffron Field",        colorway: "Olive Gold Floral",    price: 4300, img: "assets/images/products/product-07.jpg" },
  { id: 8,  name: "Ivory Orchard",        colorway: "Cream Floral",         price: 4600, img: "assets/images/products/product-08.jpg" },
  { id: 9,  name: "Rosewater Trail",      colorway: "Blush Floral",         price: 4400, img: "assets/images/products/product-09.jpg" },
  { id: 10, name: "Ash Meadow",           colorway: "Grey Floral",          price: 4200, img: "assets/images/products/product-10.jpg" },
  { id: 11, name: "Cherry Vine",          colorway: "Maroon Floral",        price: 4300, img: "assets/images/products/product-11.jpg" },
  { id: 12, name: "Rosewater Trail II",   colorway: "Blush Floral",         price: 4400, img: "assets/images/products/product-12.jpg" },
  { id: 13, name: "Saffron Field II",     colorway: "Olive Gold Floral",    price: 4300, img: "assets/images/products/product-13.jpg" },
  { id: 14, name: "Indigo Bloom II",      colorway: "Midnight Floral",      price: 4400, img: "assets/images/products/product-14.jpg" },
  { id: 15, name: "Indigo Nightfall",     colorway: "Navy Floral",          price: 4500, img: "assets/images/products/product-15.jpg" },
  { id: 16, name: "Ash Meadow II",        colorway: "Grey Floral",          price: 4200, img: "assets/images/products/product-16.jpg" },
  { id: 17, name: "Ivory Orchard II",     colorway: "Cream Floral",         price: 4600, img: "assets/images/products/product-17.jpg" },
  { id: 18, name: "Saffron Field III",    colorway: "Olive Gold Floral",    price: 4300, img: "assets/images/products/product-18.jpg" },
  { id: 19, name: "Emerald Paisley III",  colorway: "Teal Paisley",         price: 4500, img: "assets/images/products/product-19.jpg" },
  { id: 20, name: "Terracotta Bloom",     colorway: "Rust Floral",          price: 4300, img: "assets/images/products/product-20.jpg" },
  { id: 21, name: "Saffron Field IV",     colorway: "Olive Gold Floral",    price: 4300, img: "assets/images/products/product-21.jpg" },
  { id: 22, name: "Slate Garden II",      colorway: "Grey Botanical",       price: 4100, img: "assets/images/products/product-22.jpg" },
  { id: 23, name: "Ivory Orchard III",    colorway: "Cream Floral",         price: 4600, img: "assets/images/products/product-23.jpg" },
  { id: 24, name: "Emerald Paisley IV",   colorway: "Teal Paisley",         price: 4500, img: "assets/images/products/product-24.jpg" },
  { id: 25, name: "Indigo Nightfall II",  colorway: "Navy Floral",          price: 4500, img: "assets/images/products/product-25.jpg" },
];

// shared static content
AIFA_PRODUCTS.forEach(p => {
  p.category   = "Women's Lawn";
  p.collection = "The Heritage Lawn Edit";
  p.fabric     = "Premium Printed Lawn, Wider Width";
  p.pieces     = "3-Piece: Shirt, Dupatta, Trouser";
  p.sizes      = ["S", "M", "L", "XL"];
  p.sku        = "AIFA-" + String(p.id).padStart(3, "0");
  p.desc       = "A three-piece lawn suit finished in premium printed lawn with a wider-width shirt, matching dupatta, and tailored trouser. Made in Pakistan, cut for warm-weather elegance and everyday ease.";
});

function aifaFindProduct(id) {
  return AIFA_PRODUCTS.find(p => p.id === Number(id));
}

function aifaRelated(id, count = 4) {
  const current = aifaFindProduct(id);
  return AIFA_PRODUCTS.filter(p => p.id !== Number(id) && p.colorway === current.colorway)
    .concat(AIFA_PRODUCTS.filter(p => p.id !== Number(id) && p.colorway !== current.colorway))
    .slice(0, count);
}
