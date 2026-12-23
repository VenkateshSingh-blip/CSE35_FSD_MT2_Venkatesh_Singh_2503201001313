import { Trash2 } from "lucide-react";

export default function CartSummary({ summary, onClearCart }) {
  return (
    <aside className="summary-card">
      <h2>Order Summary</h2>
      <div className="summary-line"><span>Items</span><strong>{summary.totalItems}</strong></div>
      <div className="summary-line"><span>Shipping</span><strong className="free">Free</strong></div>
      <div className="summary-line total-line"><span>Total</span><strong>${Number(summary.totalPrice).toFixed(2)}</strong></div>
      <button className="clear-cart-button" onClick={onClearCart}><Trash2 size={16} /> Clear cart</button>
      <p className="summary-note">Demo checkout · No payment is collected</p>
    </aside>
  );
}
