import axios from "axios";

// React communicates only with this Express API.
const API = axios.create({ baseURL: "http://localhost:5000" });

export const getProducts = () => API.get("/products");
export const getProductById = (id) => API.get(`/products/${id}`);
export const searchProducts = (q) =>
  API.get(`/products/search?q=${encodeURIComponent(q)}`);

export const getCart = () => API.get("/cart");
export const getCartSummary = () => API.get("/cart/summary");
export const addToCart = (product) =>
  API.post("/cart", {
    productId: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail
  });
export const updateQuantity = (id, quantity) =>
  API.put(`/cart/${id}`, { quantity });
export const deleteCartItem = (id) => API.delete(`/cart/${id}`);
export const clearCart = () => API.delete("/cart");
