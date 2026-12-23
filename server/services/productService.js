const DUMMYJSON_BASE = "https://dummyjson.com/products";

/**
 * Fetches all products from DummyJSON (limit=100 so catalog browsing and filtering feel complete).
 */
async function fetchAllProducts({ limit = 30, skip = 0, category = "" } = {}) {
  const url = category
    ? `${DUMMYJSON_BASE}/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`
    : `${DUMMYJSON_BASE}?limit=${limit}&skip=${skip}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`DummyJSON responded with status ${response.status}`);
  }
  return response.json();
}

/**
 * Fetches a single product by ID from DummyJSON.
 */
async function fetchProductById(id) {
  const response = await fetch(`${DUMMYJSON_BASE}/${encodeURIComponent(id)}`);
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`DummyJSON responded with status ${response.status}`);
  }
  return response.json();
}

/**
 * Searches products on DummyJSON by query string.
 */
async function searchProducts(query) {
  const url = `${DUMMYJSON_BASE}/search?q=${encodeURIComponent(query)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`DummyJSON responded with status ${response.status}`);
  }
  return response.json();
}

module.exports = {
  fetchAllProducts,
  fetchProductById,
  searchProducts,
};
