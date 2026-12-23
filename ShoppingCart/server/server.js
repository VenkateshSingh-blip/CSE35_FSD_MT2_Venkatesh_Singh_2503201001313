const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;
const PRODUCT_URL = "https://dummyjson.com/products";

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Demo cart stored in memory (it resets when the server restarts).
let cart = [];
let nextCartId = 1;

// GET /products - get all products
app.get("/products", async (req, res) => {
  try {
    const response = await axios.get(PRODUCT_URL);
    res.json(response.data.products);
  } catch (error) {
    res.status(502).json({ message: "Could not fetch products from DummyJSON." });
  }
});

// GET /products/search?q=phone - search products
app.get("/products/search", async (req, res) => {
  const query = String(req.query.q || "").trim();
  if (!query) {
    try {
      const response = await axios.get(PRODUCT_URL);
      return res.json(response.data.products);
    } catch (error) {
      return res.status(502).json({ message: "Could not fetch products from DummyJSON." });
    }
  }

  try {
    const response = await axios.get(
      `${PRODUCT_URL}/search?q=${encodeURIComponent(query)}`
    );
    res.json(response.data.products);
  } catch (error) {
    res.status(502).json({ message: "Product search failed." });
  }
});

// GET /products/:id - get a product by ID
app.get("/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Product ID must be a positive integer." });
  }

  try {
    const response = await axios.get(`${PRODUCT_URL}/${id}`);
    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status === 404 ? 404 : 502).json({
      message: error.response?.status === 404
        ? "Product not found."
        : "Could not fetch product from DummyJSON."
    });
  }
});

// GET /cart - get cart items
app.get("/cart", (req, res) => {
  res.json(cart);
});

// GET /cart/summary - get cart totals
app.get("/cart/summary", (req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ totalItems, totalPrice: Number(totalPrice.toFixed(2)) });
});

// POST /cart - add an item. If it exists, increase quantity.
app.post("/cart", (req, res) => {
  const { productId, title, price, thumbnail } = req.body || {};
  const id = Number(productId);
  const numericPrice = Number(price);

  if (!Number.isInteger(id) || id < 1 || !String(title || "").trim()
      || !Number.isFinite(numericPrice) || numericPrice < 0) {
    return res.status(400).json({
      message: "Valid productId, title, and price are required."
    });
  }

  const existingItem = cart.find(item => item.productId === id);
  if (existingItem) {
    existingItem.quantity += 1;
    return res.json(existingItem);
  }

  const item = {
    id: nextCartId++,
    productId: id,
    title: String(title),
    price: numericPrice,
    thumbnail: String(thumbnail || ""),
    quantity: 1
  };

  cart.push(item);
  res.status(201).json(item);
});

// PUT /cart/:id - update item quantity
app.put("/cart/:id", (req, res) => {
  const cartId = Number(req.params.id);
  const quantity = Number(req.body?.quantity);
  const item = cart.find(row => row.id === cartId);

  if (!item) {
    return res.status(404).json({ message: "Cart item not found." });
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Quantity must be an integer of at least 1." });
  }

  item.quantity = quantity;
  res.json(item);
});

// DELETE /cart/:id - remove one item
app.delete("/cart/:id", (req, res) => {
  const cartId = Number(req.params.id);
  const oldLength = cart.length;
  cart = cart.filter(item => item.id !== cartId);

  if (cart.length === oldLength) {
    return res.status(404).json({ message: "Cart item not found." });
  }
  res.json({ message: "Item removed from cart." });
});

// DELETE /cart - empty cart
app.delete("/cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared." });
});

app.get("/", (req, res) => {
  res.json({ message: "ShopEase API is running.", endpoints: ["/products", "/cart", "/cart/summary"] });
});

app.listen(PORT, () => {
  console.log(`ShopEase backend running at http://localhost:${PORT}`);
});
