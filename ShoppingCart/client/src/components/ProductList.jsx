import ProductCard from "./ProductCard.jsx";

export default function ProductList({ products, onAddToCart }) {
  if (!products.length) {
    return <div className="empty-state"><h3>No products found</h3><p>Try another search term.</p></div>;
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
