// In-memory cart storage for the Express backend.
// Each item stores: { id, title, price, thumbnail, brand, category, stock, discountPercentage, quantity }
let cartItems = [];

function getCartItems() {
  return cartItems;
}

function findCartItem(productId) {
  return cartItems.find((item) => item.id === Number(productId));
}

function addOrIncrementItem(product, quantity = 1) {
  const existing = findCartItem(product.id);
  const qtyToAdd = Math.max(1, Number(quantity) || 1);

  if (existing) {
    const nextQty = existing.quantity + qtyToAdd;
    existing.quantity = product.stock ? Math.min(nextQty, product.stock) : nextQty;
    return existing;
  }

  const newItem = {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    brand: product.brand || "Alder & Co.",
    category: product.category,
    stock: product.stock,
    discountPercentage: product.discountPercentage || 0,
    quantity: product.stock ? Math.min(qtyToAdd, product.stock) : qtyToAdd,
  };

  cartItems.push(newItem);
  return newItem;
}

function updateItemQuantity(productId, quantity) {
  const index = cartItems.findIndex((item) => item.id === Number(productId));
  if (index === -1) {
    return { found: false, removed: false, item: null };
  }

  const parsedQty = Number(quantity);
  if (Number.isNaN(parsedQty) || parsedQty <= 0) {
    const [removedItem] = cartItems.splice(index, 1);
    return { found: true, removed: true, item: removedItem };
  }

  const item = cartItems[index];
  item.quantity = item.stock ? Math.min(parsedQty, item.stock) : parsedQty;
  return { found: true, removed: false, item };
}

function removeItem(productId) {
  const index = cartItems.findIndex((item) => item.id === Number(productId));
  if (index === -1) {
    return null;
  }
  const [removed] = cartItems.splice(index, 1);
  return removed;
}

function clearCart() {
  const count = cartItems.length;
  cartItems = [];
  return count;
}

function getCartSummary() {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const uniqueItems = cartItems.length;
  const subtotal = Number(
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );
  const shipping = subtotal === 0 ? 0 : subtotal >= 75 ? 0 : 7.99;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = Number((subtotal + shipping + tax).toFixed(2));

  return {
    totalItems,
    uniqueItems,
    subtotal,
    shipping,
    freeShippingThreshold: 75,
    tax,
    total,
  };
}

module.exports = {
  getCartItems,
  findCartItem,
  addOrIncrementItem,
  updateItemQuantity,
  removeItem,
  clearCart,
  getCartSummary,
};
