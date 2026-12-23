import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addToCart,
  clearCart,
  deleteCartItem,
  getCart,
  getCartSummary,
  getProducts,
  searchProducts,
  updateCartQuantity,
} from "./api/client";
import Navbar from "./components/Navbar";
import CategoryBar from "./components/CategoryBar";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

const EMPTY_SUMMARY = {
  totalItems: 0,
  uniqueItems: 0,
  subtotal: 0,
  shipping: 0,
  freeShippingThreshold: 75,
  tax: 0,
  total: 0,
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [activeCategory, setActiveCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const [cartItems, setCartItems] = useState([]);
  const [cartSummary, setCartSummary] = useState(EMPTY_SUMMARY);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadCart = useCallback(async () => {
    try {
      const [cartData, summaryData] = await Promise.all([
        getCart(),
        getCartSummary(),
      ]);
      setCartItems(cartData.items || []);
      setCartSummary(summaryData || EMPTY_SUMMARY);
    } catch (err) {
      console.error("Failed to load cart:", err);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const loadCatalog = useCallback(async () => {
    setLoadingProducts(true);
    setProductsError("");
    try {
      const trimmed = searchQuery.trim();
      const data = trimmed
        ? await searchProducts(trimmed)
        : await getProducts({ limit: 30, skip: 0, category: activeCategory });
      setProducts(data.products || []);
    } catch (err) {
      setProductsError(err.message || "Unable to reach the Express server.");
    } finally {
      setLoadingProducts(false);
    }
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    const delay = searchQuery.trim() ? 300 : 0;
    const timer = setTimeout(() => {
      loadCatalog();
    }, delay);
    return () => clearTimeout(timer);
  }, [loadCatalog, searchQuery]);

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    if (sortBy === "price-asc") {
      copy.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      copy.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      copy.sort((a, b) => b.rating - a.rating);
    }
    return copy;
  }, [products, sortBy]);

  const cartMap = useMemo(() => {
    const map = new Map();
    cartItems.forEach((item) => map.set(item.id, item.quantity));
    return map;
  }, [cartItems]);

  const handleAddToCart = async (productId, quantity = 1) => {
    setBusyId(productId);
    try {
      const res = await addToCart(productId, quantity);
      setCartItems(res.items || []);
      setCartSummary(res.summary || EMPTY_SUMMARY);
      showToast(`Added "${res.item?.title || "item"}" to your bag`);
    } catch (err) {
      showToast(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleUpdateQuantity = async (id, quantity) => {
    setBusyId(id);
    try {
      const res = await updateCartQuantity(id, quantity);
      setCartItems(res.items || []);
      setCartSummary(res.summary || EMPTY_SUMMARY);
    } catch (err) {
      showToast(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleRemoveItem = async (id) => {
    setBusyId(id);
    try {
      const res = await deleteCartItem(id);
      setCartItems(res.items || []);
      setCartSummary(res.summary || EMPTY_SUMMARY);
      showToast("Item removed from bag");
    } catch (err) {
      showToast(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleClearCart = async () => {
    try {
      const res = await clearCart();
      setCartItems(res.items || []);
      setCartSummary(res.summary || EMPTY_SUMMARY);
      showToast("Your bag has been cleared");
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleCheckout = async () => {
    try {
      const orderTotal = cartSummary.total.toFixed(2);
      const res = await clearCart();
      setCartItems(res.items || []);
      setCartSummary(res.summary || EMPTY_SUMMARY);
      setIsCartOpen(false);
      showToast(`Order placed ($${orderTotal}). Thank you for shopping with us.`);
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleSelectCategory = (category) => {
    setSearchQuery("");
    setActiveCategory(category);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("");
    setSortBy("featured");
    loadCatalog();
  };

  return (
    <div className="app-shell">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery("")}
        cartCount={cartSummary.totalItems}
        cartSubtotal={cartSummary.subtotal}
        onOpenCart={() => setIsCartOpen(true)}
        onLogoClick={handleResetFilters}
      />

      <main className="main-content">
        <CategoryBar
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={sortedProducts.length}
          searchQuery={searchQuery.trim()}
        />

        <ProductGrid
          products={sortedProducts}
          loading={loadingProducts}
          error={productsError}
          cartMap={cartMap}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onSelectProduct={setSelectedProductId}
          onResetFilters={handleResetFilters}
          busyId={busyId}
        />
      </main>

      <Footer />

      <ProductModal
        productId={selectedProductId}
        onClose={() => setSelectedProductId(null)}
        onAddToCart={handleAddToCart}
        cartQuantity={selectedProductId ? cartMap.get(selectedProductId) || 0 : 0}
        busyId={busyId}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        summary={cartSummary}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
        busyId={busyId}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
