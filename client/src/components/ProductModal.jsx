import { useEffect, useState } from "react";
import { ShieldCheck, Star, Truck, X } from "lucide-react";
import { getProductById } from "../api/client";

export default function ProductModal({
  productId,
  onClose,
  onAddToCart,
  cartQuantity,
  busyId,
}) {
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId) return;
    let active = true;
    setLoading(true);
    setError("");
    setQuantity(1);

    getProductById(productId)
      .then((data) => {
        if (!active) return;
        setProduct(data);
        setSelectedImage(data.images?.[0] || data.thumbnail);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [productId]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!productId) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Product details"
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={20} />
        </button>

        {loading ? (
          <div className="modal-loading">Loading product details...</div>
        ) : error ? (
          <div className="modal-loading">{error}</div>
        ) : product ? (
          <div className="modal-grid">
            <div className="modal-gallery">
              <div className="modal-main-img-wrap">
                <img
                  src={selectedImage || product.thumbnail}
                  alt={product.title}
                  className="modal-main-img"
                />
              </div>
              {product.images?.length > 1 && (
                <div className="modal-thumbs">
                  {product.images.slice(0, 4).map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      className={`modal-thumb-btn ${
                        selectedImage === img ? "is-selected" : ""
                      }`}
                      onClick={() => setSelectedImage(img)}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={img} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="modal-info">
              <div className="modal-kicker">
                <span>{product.brand || product.category}</span>
                <span className="modal-rating">
                  <Star size={13} fill="currentColor" strokeWidth={0} />
                  {Number(product.rating).toFixed(1)}
                </span>
              </div>

              <h2 className="modal-title">{product.title}</h2>
              <p className="modal-price">${Number(product.price).toFixed(2)}</p>
              <p className="modal-description">{product.description}</p>

              <div className="modal-specs">
                <div className="spec-row">
                  <Truck size={15} />
                  <span>{product.shippingInformation || "Ships within 2–3 business days"}</span>
                </div>
                <div className="spec-row">
                  <ShieldCheck size={15} />
                  <span>{product.warrantyInformation || "Standard store warranty included"}</span>
                </div>
              </div>

              <div className="modal-actions">
                <div className="modal-qty-picker">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock || 99, q + 1))
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn-primary modal-add-btn"
                  disabled={busyId === product.id || product.stock === 0}
                  onClick={() => {
                    onAddToCart(product.id, quantity);
                    onClose();
                  }}
                >
                  {product.stock === 0
                    ? "Out of Stock"
                    : `Add to Bag — $${(product.price * quantity).toFixed(2)}`}
                </button>
              </div>

              {cartQuantity > 0 && (
                <p className="modal-in-cart-note">
                  Currently {cartQuantity} in your bag
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
