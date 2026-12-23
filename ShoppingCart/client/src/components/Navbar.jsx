import { ShoppingBag, ShoppingCart } from "lucide-react";

export default function Navbar({ cartCount, onCartClick, onHomeClick, cartOpen }) {
  return (
    <header className="navbar">
      <button className="brand" onClick={onHomeClick} aria-label="Go to home">
        <span className="brand-icon"><ShoppingBag size={22} /></span>
        <span>ShopEase</span>
      </button>
      <button className={`nav-cart ${cartOpen ? "active" : ""}`} onClick={onCartClick}>
        <ShoppingCart size={19} />
        <span>Cart</span>
        <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}
