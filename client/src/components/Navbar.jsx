import { Search, ShoppingBag, X } from "lucide-react";

export default function Navbar({
  searchQuery,
  onSearchChange,
  onClearSearch,
  cartCount,
  cartSubtotal,
  onOpenCart,
  onLogoClick,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <span>Complimentary shipping on orders over $75</span>
        <span className="announcement-dot" aria-hidden="true">·</span>
        <span className="announcement-secondary">30-day returns on all items</span>
      </div>

      <div className="header-inner container">
        <button
          type="button"
          className="brand-mark"
          onClick={onLogoClick}
          aria-label="Alder & Co. Home"
        >
          <span className="brand-name">Alder &amp; Co.</span>
          <span className="brand-tag">General Store</span>
        </button>

        <form className="search-form" onSubmit={handleSubmit} role="search">
          <Search className="search-icon" size={17} strokeWidth={1.8} />
          <input
            type="search"
            className="search-input"
            placeholder="Search phones, fragrances, furniture..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={onClearSearch}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </form>

        <button
          type="button"
          className="cart-trigger"
          onClick={onOpenCart}
          aria-label={`Open shopping cart with ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
        >
          <ShoppingBag size={18} strokeWidth={1.8} />
          <span className="cart-trigger-label">Bag</span>
          <span className="cart-badge">{cartCount}</span>
          {cartSubtotal > 0 && (
            <span className="cart-trigger-total">${cartSubtotal.toFixed(2)}</span>
          )}
        </button>
      </div>
    </header>
  );
}
