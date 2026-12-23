const express = require("express");
const cors = require("cors");
const productsRouter = require("./routes/products");
const cartRouter = require("./routes/cart");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/products", productsRouter);
app.use("/cart", cartRouter);

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
