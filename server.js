const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   PRODUCTS (10 ITEMS)
========================= */
const products = [
  {
    id: 1,
    name: "Royal Oxidised Necklace",
    price: 1499,
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed"
  },
  {
    id: 2,
    name: "Statement Earrings",
    price: 799,
    image: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d"
  },
  {
    id: 3,
    name: "Vintage Silver Kada",
    price: 999,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638"
  },
  {
    id: 4,
    name: "Boho Ring Set",
    price: 499,
    image: "https://images.unsplash.com/photo-1603569283847-aa295f0d016a"
  },
  {
    id: 5,
    name: "Ethnic Choker Set",
    price: 1799,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d"
  },
  {
    id: 6,
    name: "Oxidised Jhumkas",
    price: 899,
    image: "https://images.unsplash.com/photo-1617038260897-1f4b3d3f1b9c"
  },
  {
    id: 7,
    name: "Traditional Bangles",
    price: 699,
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1"
  },
  {
    id: 8,
    name: "Silver Anklet Pair",
    price: 599,
    image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc"
  },
  {
    id: 9,
    name: "Temple Necklace",
    price: 1999,
    image: "https://images.unsplash.com/photo-1608500218890-c3f8a0b7a2c2"
  },
  {
    id: 10,
    name: "Oxidised Nose Pin Set",
    price: 399,
    image: "https://images.unsplash.com/photo-1600180758890-6b4d1d1a3c2a"
  }
];

/* =========================
   ORDERS (TEMP STORAGE)
========================= */
let orders = [];

/* =========================
   ROUTES
========================= */

// GET PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// PLACE ORDER
app.post("/order", (req, res) => {
  const order = req.body;

  if (!order.name || !order.phone || !order.product) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const newOrder = {
    id: orders.length + 1,
    ...order,
    date: new Date()
  };

  orders.push(newOrder);

  console.log("🛒 New Order:", newOrder);

  res.json({
    success: true,
    message: "Order placed successfully"
  });
});

// VIEW ORDERS (for testing)
app.get("/orders", (req, res) => {
  res.json(orders);
});

/* =========================
   SERVER START
========================= */
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});