const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export function getProducts({ limit = 30, skip = 0, category = "" } = {}) {
  const params = new URLSearchParams({ limit, skip });
  if (category) {
    params.set("category", category);
  }
  return request(`/products?${params.toString()}`);
}

export function getProductById(id) {
  return request(`/products/${id}`);
}

export function searchProducts(query) {
  return request(`/products/search?q=${encodeURIComponent(query)}`);
}

export function getCart() {
  return request("/cart");
}

export function getCartSummary() {
  return request("/cart/summary");
}

export function addToCart(productId, quantity = 1) {
  return request("/cart", {
    method: "POST",
    body: JSON.stringify({ productId, quantity }),
  });
}

export function updateCartQuantity(id, quantity) {
  return request(`/cart/${id}`, {
    method: "PUT",
    body: JSON.stringify({ quantity }),
  });
}

export function deleteCartItem(id) {
  return request(`/cart/${id}`, {
    method: "DELETE",
  });
}

export function clearCart() {
  return request("/cart/", {
    method: "DELETE",
  });
}
