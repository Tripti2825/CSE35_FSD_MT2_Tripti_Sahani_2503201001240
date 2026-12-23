import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartItem({ item, onUpdateQuantity, onRemove, busyId }) {
  const isBusy = busyId === item.id;
  const lineTotal = (item.price * item.quantity).toFixed(2);

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} className="cart-item-img" />

      <div className="cart-item-details">
        <div className="cart-item-top">
          <div>
            <p className="cart-item-brand">{item.brand}</p>
            <h3 className="cart-item-title">{item.title}</h3>
          </div>
          <button
            type="button"
            className="cart-item-remove"
            disabled={isBusy}
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.title} from bag`}
          >
            <Trash2 size={15} />
          </button>
        </div>

        <div className="cart-item-bottom">
          <div className="qty-stepper small">
            <button
              type="button"
              className="qty-btn"
              disabled={isBusy}
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              <Minus size={13} />
            </button>
            <span className="qty-value">{item.quantity}</span>
            <button
              type="button"
              className="qty-btn"
              disabled={isBusy || (item.stock && item.quantity >= item.stock)}
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              <Plus size={13} />
            </button>
          </div>

          <span className="cart-item-price">${lineTotal}</span>
        </div>
      </div>
    </div>
  );
}
