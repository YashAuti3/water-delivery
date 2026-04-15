// ✅ Import category icons
import icon6 from "../assets/icon6.png";
import icon7 from "../assets/icon7.png";
import icon3 from "../assets/icon3.png";
import icon8 from "../assets/icon8.png";

// ✅ Import product images
import p1 from "../assets/products/a1.png";
import p2 from "../assets/products/a2.png";
import p3 from "../assets/products/a3.png";
import p4 from "../assets/products/a4.png";
import p5 from "../assets/products/a5.png";
import p6 from "../assets/products/a6.png";
import p7 from "../assets/products/a7.png";
import p8 from "../assets/products/a8.png";
import p9 from "../assets/products/a9.png";
import p10 from "../assets/products/a10.png";
import p11 from "../assets/products/a11.png";   // ✅ fixed
import p12 from "../assets/products/a12.png";   // ✅ fixed
import p13 from "../assets/products/a13.png";   // ✅ fixed
import p14 from "../assets/products/a14.png";
import p15 from "../assets/products/a15.png";
import p16 from "../assets/products/a16.png";   // ✅ fixed

// ✅ Data
const data = {
  categories: [
    { id: "aqua-water", name: "Aqua Water", icon: icon6 },
    { id: "water-bottle", name: "Water Bottle", icon: icon7 },
    { id: "mineral-water", name: "Mineral Water", icon: icon3 },
    { id: "sparkling-water", name: "Sparkling Water", icon: icon8 }
  ],

  products: [
    { id: "p1", name: "Aqua Water", volume: "500ml", price: 1.99, image: p1, category: "aqua-water" },
    { id: "p2", name: "Aqua Water", volume: "1L", price: 2.99, image: p2, category: "aqua-water" },

    { id: "p3", name: "Mineral Water", volume: "750ml", price: 3.49, image: p3, category: "mineral-water" },
    { id: "p4", name: "Mineral Water", volume: "1L", price: 4.29, image: p4, category: "mineral-water" },

    { id: "p5", name: "Water Bottle", volume: "600ml", price: 5.99, image: p5, category: "water-bottle" },
    { id: "p6", name: "Water Bottle", volume: "1L", price: 7.49, image: p6, category: "water-bottle" },

    { id: "p7", name: "Sparkling Water", volume: "500ml", price: 2.49, image: p7, category: "sparkling-water" },
    { id: "p8", name: "Sparkling Water", volume: "750ml", price: 3.29, image: p8, category: "sparkling-water" },

    // ✅ NEW UNIQUE PRODUCTS
    { id: "p9", name: "Aqua Water", volume: "2L", price: 4.99, image: p9, category: "aqua-water" },
    { id: "p10", name: "Mineral Water", volume: "500ml", price: 2.49, image: p10, category: "mineral-water" },
    { id: "p11", name: "Water Bottle", volume: "750ml", price: 6.49, image: p11, category: "water-bottle" },
    { id: "p12", name: "Sparkling Water", volume: "1L", price: 3.99, image: p12, category: "sparkling-water" },

    { id: "p13", name: "Aqua Water", volume: "5L", price: 8.99, image: p13, category: "aqua-water" },
    { id: "p14", name: "Mineral Water", volume: "2L", price: 5.49, image: p14, category: "mineral-water" },
    { id: "p15", name: "Water Bottle", volume: "500ml", price: 4.99, image: p15, category: "water-bottle" },
    { id: "p16", name: "Sparkling Water", volume: "330ml", price: 1.99, image: p16, category: "sparkling-water" }
  ]
};

export default data;