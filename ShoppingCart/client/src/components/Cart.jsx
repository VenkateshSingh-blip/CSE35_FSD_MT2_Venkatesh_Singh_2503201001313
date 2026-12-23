import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import CartSummary from "./CartSummary.jsx";

export default function Cart({ cart, summary, onUpdate, onDelete, onClear, onContinue }) {
  if (!cart.length) {
    return (
      <section className="empty-cart">
        <div className="empty-cart-icon"><ShoppingCart size={34} /></div>
        <h2>Your cart is empty</h2>
        <p>Looks like you have not added anything yet.</p>
        <button className="primary-button" onClick={onContinue}>Explore products</button>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-heading">
        <div><p className="eyebrow">YOUR SELECTION</p><h1>Shopping Cart</h1></div>
        <button className="text-button" onClick={onContinue}>← Continue shopping</button>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-image"><img src={item.thumbnail} alt={item.title} /></div>
              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p className="cart-unit-price">${Number(item.price).toFixed(2)} each</p>
                <div className="quantity-control">
                  <button aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => onUpdate(item.id, item.quantity - 1)}><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button aria-label="Increase quantity" onClick={() => onUpdate(item.id, item.quantity + 1)}><Plus size={14} /></button>
                </div>
              </div>
              <div className="cart-item-end">
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                <button className="delete-item" aria-label={`Remove ${item.title}`} onClick={() => onDelete(item.id)}><Trash2 size={17} /></button>
              </div>
            </article>
          ))}
        </div>
        <CartSummary summary={summary} onClearCart={onClear} />
      </div>
    </section>
  );
}
