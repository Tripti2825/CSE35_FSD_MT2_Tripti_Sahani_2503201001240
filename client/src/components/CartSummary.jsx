export default function CartSummary({ summary }) {
  const remainingForFreeShipping = Math.max(
    0,
    (summary.freeShippingThreshold || 75) - summary.subtotal
  );

  return (
    <div className="cart-summary">
      {summary.subtotal > 0 && (
        <div className="shipping-meter">
          {remainingForFreeShipping === 0 ? (
            <p className="shipping-note is-free">
              Your order qualifies for complimentary shipping.
            </p>
          ) : (
            <p className="shipping-note">
              Add <strong>${remainingForFreeShipping.toFixed(2)}</strong> more for
              complimentary shipping.
            </p>
          )}
        </div>
      )}

      <div className="summary-rows">
        <div className="summary-row">
          <span>Subtotal ({summary.totalItems} items)</span>
          <span>${summary.subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>
            {summary.shipping === 0 ? "Free" : `$${summary.shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="summary-row">
          <span>Estimated Tax (8%)</span>
          <span>${summary.tax.toFixed(2)}</span>
        </div>
        <div className="summary-row summary-total">
          <span>Total</span>
          <span>${summary.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
