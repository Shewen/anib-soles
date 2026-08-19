import mensShoe from "../assets/categories/mens-shoes.jpeg";
import womensShoe from "../assets/categories/womens-shoes.jpeg";
import mensBag from "../assets/categories/mens-bags.jpeg";
import womensBag from "../assets/categories/womens-bags.png";

const products = [
  {
  id: 1,
  slug: "executive-loafer",
  name: "Executive Loafer",
  category: "mens-shoes",
  price: 45000,
  image: mensShoe,
   images: [
    mensShoe,
    mensShoe,
    mensShoe,
    mensShoe,
  ],
  rating: 4.9,
  badge: "Best Seller",
  colors: ["Black", "Brown", "Tan"],
  sizes: [40, 41, 42, 43, 44, 45],
  stock: 12,
  description:
    "A handcrafted premium leather loafer designed for elegance, comfort and durability."
},

  {
    id: 2,
    slug: "classic-heel",
    name: "Classic Heel",
    category: "womens-shoes",
    price: 42000,
    image: womensShoe,
     images: [
    womensShoe,
    womensShoe,
    womensShoe,
    womensShoe,
  ],
    rating: 4.8,
    badge: "New Arrival",
    colors: ["Black", "Nude", "Wine"],
    sizes: [37, 38, 39, 40, 41],
    stock: 8,
    description:
    "A handcrafted premium leather loafer designed for elegance, comfort and durability."
  },

  {
    id: 3,
    slug:"executive-briefcase",
    name: "Executive Briefcase",
    category: "mens-bags",
    price: 55000,
    image: mensBag,
    images: [
    mensBag,
    mensBag,
    mensBag,
    mensBag,
  ],
    rating: 5,
    badge: "Crafted by Hand",
    colors: ["Black", "Brown"],
    stock: 5,
    description:
    "A handcrafted premium leather loafer designed for elegance, comfort and durability."
  },

  {
    id: 4,
    slug:"luxury-handbag",
    name: "Luxury Handbag",
    category: "womens-bags",
    price: 60000,
    image: womensBag,
    images: [
    womensBag,
    womensBag,
    womensBag,
    womensBag,
  ],
    rating: 4.9,
    badge: "Limited Edition",
    colors: ["Black", "Cream", "Tan"],
    stock: 4,
    description:
    "A handcrafted premium leather loafer designed for elegance, "
  },

 
];

export default products;