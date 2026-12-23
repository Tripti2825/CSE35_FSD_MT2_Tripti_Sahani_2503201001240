import { useEffect } from "react";
import { ShoppingBag, X } from "lucide-react";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  busyId,
}) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title-group">
            <h2 className="drawer-title">Your Bag</h2>
            <span className="drawer-count">{summary.totalItems} items</span>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={36} strokeWidth={1.3} />
            <p className="drawer-empty-title">Your bag is empty</p>
            <p className="drawer-empty-desc">
              Browse the catalog and add items to get started.
            </p>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemoveItem}
                  busyId={busyId}
                />
              ))}
            </div>

            <div className="drawer-footer">
              <CartSummary summary={summary} />

              <div className="drawer-actions">
                <button
                  type="button"
                  className="btn-primary checkout-btn"
                  onClick={onCheckout}
                >
                  Place Order — ${summary.total.toFixed(2)}
                </button>
                <button
                  type="button"
                  className="btn-ghost clear-cart-btn"
                  onClick={onClearCart}
                >
                  Clear Bag
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
