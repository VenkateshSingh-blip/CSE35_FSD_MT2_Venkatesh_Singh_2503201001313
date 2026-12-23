import { ShoppingCart, Star } from "lucide-react";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 0 && (
          <span className="discount-tag">-{Math.round(product.discountPercentage)}%</span>
        )}
      </div>
      <div className="product-info">
        <p className="category">{product.category}</p>
        <h3 title={product.title}>{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <div className="rating"><Star size={14} fill="currentColor" /> {product.rating} <span>·</span> {product.stock} in stock</div>
        <div className="product-bottom">
          <div className="price">${Number(product.price).toFixed(2)}</div>
          <button className="add-button" onClick={() => onAddToCart(product)}>
            <ShoppingCart size={16} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
