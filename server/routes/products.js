const express = require("express");
const {
  fetchAllProducts,
  fetchProductById,
  searchProducts,
} = require("../services/productService");

const router = express.Router();

// GET /products - Get all products
router.get("/", async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 30;
    const skip = Number(req.query.skip) || 0;
    const category = req.query.category || "";

    const data = await fetchAllProducts({ limit, skip, category });
    res.json(data);
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(502).json({ error: "Failed to fetch products from source" });
  }
});

// GET /products/search?q=phone - Search products (must be defined before /:id)
router.get("/search", async (req, res) => {
  try {
    const q = (req.query.q || "").trim();
    if (!q) {
      const data = await fetchAllProducts({ limit: 30, skip: 0 });
      return res.json(data);
    }

    const data = await searchProducts(q);
    res.json(data);
  } catch (error) {
    console.error("Error searching products:", error.message);
    res.status(502).json({ error: "Failed to search products" });
  }
});

// GET /products/:id - Get product by id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await fetchProductById(id);

    if (!product) {
      return res.status(404).json({ error: `Product ${id} not found` });
    }

    res.json(product);
  } catch (error) {
    console.error(`Error fetching product ${req.params.id}:`, error.message);
    res.status(502).json({ error: "Failed to fetch product details" });
  }
});

module.exports = router;
