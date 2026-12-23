import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  loading,
  error,
  cartMap,
  onAddToCart,
  onUpdateQuantity,
  onSelectProduct,
  onResetFilters,
  busyId,
}) {
  if (error) {
    return (
      <div className="container state-panel">
        <p className="state-title">Could not load products</p>
        <p className="state-desc">{error}</p>
        <button type="button" className="btn-secondary" onClick={onResetFilters}>
          Try Again
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container product-grid" aria-busy="true">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="skeleton-card">
            <div className="skeleton-thumb" />
            <div className="skeleton-line short" />
            <div className="skeleton-line" />
            <div className="skeleton-line medium" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="container state-panel">
        <p className="state-title">No matching items found</p>
        <p className="state-desc">
          Try a different keyword or browse all categories.
        </p>
        <button type="button" className="btn-secondary" onClick={onResetFilters}>
          View All Goods
        </button>
      </div>
    );
  }

  return (
    <div className="container product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          cartQuantity={cartMap.get(product.id) || 0}
          onAddToCart={onAddToCart}
          onUpdateQuantity={onUpdateQuantity}
          onSelectProduct={onSelectProduct}
          busyId={busyId}
        />
      ))}
    </div>
  );
}
