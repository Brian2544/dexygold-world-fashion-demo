// SAMPLE CATALOGUE: demonstration names and illustrative prices only.
// To replace a product: edit its entry and put its photo in assets/images/.
// Optional fields: sale (sale price), isNew, featured, sizes, colours.
const CATEGORIES = [
  { id: "womens-clothing", name: "Women's Clothing", image: "dress-plum" },
  { id: "mens-clothing", name: "Men's Clothing", image: "jacket-leather" },
  { id: "handbags", name: "Handbags", image: "bag-burgundy" },
  { id: "shoes", name: "Shoes", image: "shoes-heels" },
  { id: "jewellery", name: "Jewellery", image: "pendant" },
  { id: "accessories", name: "Fashion Accessories", image: "watch" },
];

const PRODUCTS = [
  { id: "scarlet-gown", name: "Scarlet Flowing Gown", category: "womens-clothing", price: 185, isNew: true, image: "dress-red", sizes: ["8", "10", "12", "14", "16"], colours: ["Scarlet"], text: "A floor-sweeping gown with a high neckline and a full skirt made for movement." },
  { id: "plum-dress", name: "Plum Off-Shoulder Dress", category: "womens-clothing", price: 145, sale: 115, featured: true, image: "dress-plum", sizes: ["8", "10", "12", "14"], colours: ["Plum"], text: "A sculpted off-shoulder dress in deep plum, cut close for evenings out." },
  { id: "check-suit", name: "Windowpane Three-Piece Suit", category: "mens-clothing", price: 320, featured: true, image: "suit-check", sizes: ["38", "40", "42", "44"], colours: ["Blue check"], text: "Jacket, waistcoat and trousers in a refined blue windowpane check." },
  { id: "leather-jacket", name: "Brown Biker Jacket", category: "mens-clothing", price: 240, isNew: true, image: "jacket-leather", sizes: ["S", "M", "L", "XL"], colours: ["Brown"], text: "An asymmetric-zip jacket in warm brown that dresses up as easily as it dresses down." },
  { id: "woven-bag", name: "Woven Chain Shoulder Bag", category: "handbags", price: 165, isNew: true, image: "bag-woven", colours: ["Tan"], text: "Broad woven panels in rich tan, finished with a pale gold-tone chain." },
  { id: "burgundy-bag", name: "Burgundy Croc-Effect Bag", category: "handbags", price: 195, featured: true, image: "bag-burgundy", colours: ["Burgundy"], text: "A structured top-handle bag with a croc-effect finish and a statement gold-tone clasp." },
  { id: "ivory-heels", name: "Ivory Pointed Heels", category: "shoes", price: 110, sale: 89, featured: true, image: "shoes-heels", sizes: ["3", "4", "5", "6", "7"], colours: ["Ivory"], text: "Timeless pointed-toe heels in soft ivory, from ceremony to dinner." },
  { id: "tan-shoes", name: "Tan Lace-Up Shoes", category: "shoes", price: 135, image: "shoes-oxford", sizes: ["7", "8", "9", "10", "11"], colours: ["Tan"], text: "Polished lace-ups in warm tan with subtle textured panels." },
  { id: "blue-pendant", name: "Blue Stone Layered Necklace", category: "jewellery", price: 75, isNew: true, image: "pendant", colours: ["Gold tone"], text: "Two gold-tone chains, one with a faceted blue stone and one with an open crescent." },
  { id: "halo-ring", name: "Halo Sparkle Ring", category: "jewellery", price: 120, featured: true, image: "ring", sizes: ["J", "L", "N", "P"], colours: ["Silver tone"], text: "A brilliant centre stone framed by a sparkling halo and split band." },
  { id: "rose-watch", name: "Minimal Rose-Tone Watch", category: "accessories", price: 95, sale: 79, image: "watch", colours: ["Taupe"], text: "A clean white dial, slim rose-tone case and soft taupe strap." },
  { id: "round-sunglasses", name: "Round Gold-Tone Sunglasses", category: "accessories", price: 65, featured: true, image: "sunglasses", colours: ["Green lens"], text: "Fine gold-tone frames with deep green round lenses." },
];
