import { Minus, Plus, Star } from "lucide-react";

export default function ProductCard({
  product,
  cartQuantity,
  onAddToCart,
  onUpdateQuantity,
  onSelectProduct,
  busyId,
}) {
  const isBusy = busyId === product.id;
  const hasDiscount = product.discountPercentage >= 10;
  const originalPrice = hasDiscount
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <article className="product-card">
      <button
        type="button"
        className="product-image-wrap"
        onClick={() => onSelectProduct(product.id)}
        aria-label={`View details for ${product.title}`}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
        {hasDiscount && (
          <span className="discount-tag">
            Save {Math.round(product.discountPercentage)}%
          </span>
        )}
      </button>

      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-brand">
            {product.brand || product.category}
          </span>
          <span className="product-rating" title={`Rated ${product.rating} out of 5`}>
            <Star size={12} fill="currentColor" strokeWidth={0} />
            <span>{Number(product.rating).toFixed(1)}</span>
          </span>
        </div>

        <button
          type="button"
          className="product-title-btn"
          onClick={() => onSelectProduct(product.id)}
        >
          <h2 className="product-title">{product.title}</h2>
        </button>

        <div className="product-footer">
          <div className="price-group">
            <span className="product-price">${Number(product.price).toFixed(2)}</span>
            {originalPrice && (
              <span className="product-original-price">${originalPrice}</span>
            )}
          </div>

          {cartQuantity > 0 ? (
            <div className="qty-stepper" aria-label={`Quantity of ${product.title}`}>
              <button
                type="button"
                className="qty-btn"
                disabled={isBusy}
                onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="qty-value">{cartQuantity}</span>
              <button
                type="button"
                className="qty-btn"
                disabled={isBusy || cartQuantity >= product.stock}
                onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="add-btn"
              disabled={isBusy || product.stock === 0}
              onClick={() => onAddToCart(product.id)}
            >
              {product.stock === 0 ? "Sold Out" : isBusy ? "Adding..." : "Add to Bag"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
