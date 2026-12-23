# Alder & Co. — Full-Stack Shopping Cart Application

A responsive shopping cart web application built from scratch using a **React** frontend (Vite) and an **Express** backend. All product data is fetched by the Express server from `https://dummyjson.com/products`; the React client communicates exclusively with the Express API.

## Project Structure

```text
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/client.js    # Express API wrapper
│   │   ├── components/      # Modular UI components
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── server/                  # Express backend
│   ├── data/cartStore.js    # In-memory cart state & summary logic
│   ├── routes/
│   │   ├── products.js      # Product endpoints
│   │   └── cart.js          # Cart endpoints
│   ├── services/productService.js
│   ├── index.js
│   └── package.json
└── screenshot/              # Application output screenshots
```

## Backend API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/products` | Get all products (supports `limit`, `skip`, `category`) |
| `GET` | `/products/:id` | Get single product by ID |
| `GET` | `/products/search?q=phone` | Search products by keyword |
| `POST` | `/cart` | Add item to cart (`{ productId, quantity }`) |
| `GET` | `/cart` | Show all cart items and summary |
| `PUT` | `/cart/:id` | Update item quantity (`{ quantity }`) |
| `DELETE` | `/cart/:id` | Delete a specific item from cart |
| `DELETE` | `/cart/` | Clear the entire cart |
| `GET` | `/cart/summary` | Get cart totals (items, subtotal, shipping, tax, total) |

## Running Locally

### 1. Start the Express Server
```bash
cd server
npm install
npm start
```
The server runs at `http://localhost:5000`.

### 2. Start the React Frontend
```bash
cd client
npm install
npm run dev
```
The frontend runs at `http://localhost:5173`.
