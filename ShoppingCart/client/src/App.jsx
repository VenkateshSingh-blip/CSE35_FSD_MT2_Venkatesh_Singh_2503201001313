import { useCallback, useEffect, useRef, useState } from "react";
import { Search, SlidersHorizontal, LoaderCircle, AlertCircle } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import {
  getProducts, searchProducts, getCart, getCartSummary, addToCart,
  updateQuantity, deleteCartItem, clearCart
} from "./services/api.js";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, totalPrice: 0 });
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const searchTimer = useRef(null);

  const refreshCart = useCallback(async () => {
    const [cartResponse, summaryResponse] = await Promise.all([getCart(), getCartSummary()]);
    setCart(cartResponse.data);
    setSummary(summaryResponse.data);
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getProducts();
      setProducts(response.data);
    } catch {
      setError("Could not load products. Check that the Express server is running and internet access is available.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
    refreshCart().catch(() => setError("Could not connect to the Express backend."));
    return () => clearTimeout(searchTimer.current);
  }, [loadProducts, refreshCart]);

  const handleSearch = (value) => {
    setQuery(value);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const response = value.trim()
          ? await searchProducts(value.trim())
          : await getProducts();
        setProducts(response.data);
      } catch {
        setError("Search failed. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2200);
  };

  const handleAdd = async (product) => {
    try {
      await addToCart(product);
      await refreshCart();
      showNotice(`${product.title} added to cart`);
    } catch {
      showNotice("Could not add product. Check backend connection.");
    }
  };

  const handleUpdate = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      await updateQuantity(id, quantity);
      await refreshCart();
    } catch {
      showNotice("Could not update quantity.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCartItem(id);
      await refreshCart();
      showNotice("Item removed from cart");
    } catch {
      showNotice("Could not remove item.");
    }
  };

  const handleClear = async () => {
    try {
      await clearCart();
      await refreshCart();
      showNotice("Cart cleared");
    } catch {
      showNotice("Could not clear cart.");
    }
  };

  const goHome = () => {
    setCartOpen(false);
    if (query) handleSearch("");
  };

  return (
    <div className="app-shell">
      <Navbar
        cartCount={summary.totalItems}
        cartOpen={cartOpen}
        onCartClick={() => setCartOpen(open => !open)}
        onHomeClick={goHome}
      />

      <main className="main-container">
        {!cartOpen ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="hero-badge">EVERYDAY FINDS, BETTER PRICES</span>
                <h1>Find something<br /><span>you’ll love.</span></h1>
                <p>Browse our collection of popular products and bring your favorites home.</p>
              </div>
                <div className="hero-art" aria-hidden="true">
                  <div className="hero-circle"></div>
                  <div className="hero-card hero-card-one">🎧</div>
                  <div className="hero-card hero-card-two">⌚</div>
                  <div className="hero-card hero-card-three">👟</div>
                </div>
            </section>

            <section className="catalog-section">
              <div className="catalog-heading">
                <div><p className="eyebrow">THE COLLECTION</p><h2>Popular products</h2></div>
                <span className="product-count">{products.length} products</span>
              </div>
              <div className="search-row">
                <div className="search-box"><Search size={19} /><input value={query} onChange={e => handleSearch(e.target.value)} placeholder="Search products, categories..." /></div>
                <div className="filter-label"><SlidersHorizontal size={17} /> All products</div>
              </div>

              {error && <div className="error-message"><AlertCircle size={18} />{error}<button onClick={loadProducts}>Retry</button></div>}
              {loading ? (
                <div className="loading-state"><LoaderCircle className="spin" size={30} /><span>Loading products...</span></div>
              ) : (
                <ProductList products={products} onAddToCart={handleAdd} />
              )}
            </section>
          </>
        ) : (
          <Cart cart={cart} summary={summary} onUpdate={handleUpdate} onDelete={handleDelete} onClear={handleClear} onContinue={() => setCartOpen(false)} />
        )}
      </main>

      {notice && <div className="toast" role="status">{notice}</div>}
      <footer className="footer"><span>ShopEase</span><span>Built with React + Express · Demo store</span></footer>
    </div>
  );
}
