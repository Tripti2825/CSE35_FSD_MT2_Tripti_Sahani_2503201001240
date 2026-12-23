const express = require("express");
const { fetchProductById } = require("../services/productService");
const {
  getCartItems,
  addOrIncrementItem,
  updateItemQuantity,
  removeItem,
  clearCart,
  getCartSummary,
} = require("../data/cartStore");

const router = express.Router();

// GET /cart - Show all items in cart
router.get("/", (req, res) => {
  const items = getCartItems();
  res.json({
    items,
    summary: getCartSummary(),
  });
});

// GET /cart/summary - Cart summary
router.get("/summary", (req, res) => {
  res.json(getCartSummary());
});

// POST /cart - Add item to cart
router.post("/", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ error: "productId is required" });
    }

    const product = await fetchProductById(productId);
    if (!product) {
      return res.status(404).json({ error: `Product ${productId} not found` });
    }

    const item = addOrIncrementItem(product, quantity);
    res.status(201).json({
      message: "Item added to cart",
      item,
      items: getCartItems(),
      summary: getCartSummary(),
    });
  } catch (error) {
    console.error("Error adding item to cart:", error.message);
    res.status(500).json({ error: "Failed to add item to cart" });
  }
});

// PUT /cart/:id - Update item quantity
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  if (quantity === undefined || quantity === null) {
    return res.status(400).json({ error: "quantity is required" });
  }

  const result = updateItemQuantity(id, quantity);
  if (!result.found) {
    return res.status(404).json({ error: `Cart item ${id} not found` });
  }

  res.json({
    message: result.removed ? "Item removed from cart" : "Quantity updated",
    item: result.item,
    items: getCartItems(),
    summary: getCartSummary(),
  });
});

// DELETE /cart/:id - Delete single item from cart
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const removed = removeItem(id);

  if (!removed) {
    return res.status(404).json({ error: `Cart item ${id} not found` });
  }

  res.json({
    message: "Item removed from cart",
    removed,
    items: getCartItems(),
    summary: getCartSummary(),
  });
});

// DELETE /cart/ - Delete entire cart
router.delete("/", (req, res) => {
  const clearedCount = clearCart();
  res.json({
    message: "Cart cleared",
    clearedCount,
    items: [],
    summary: getCartSummary(),
  });
});

module.exports = router;
