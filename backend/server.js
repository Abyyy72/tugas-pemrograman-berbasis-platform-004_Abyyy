const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: "Keyboard Mechanical", price: 450000, stock: 10 },
  { id: 2, name: "Mouse Wireless", price: 175000, stock: 15 }
];
let nextId = 3;

app.get("/api/products", (req, res) => {
  res.json({ success: true, data: products });
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(item => item.id === Number(req.params.id));
  if (!product) return res.status(404).json({ success: false, message: "Produk tidak ditemukan" });
  res.json({ success: true, data: product });
});

app.post("/api/products", (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || price === undefined || stock === undefined) {
    return res.status(400).json({ success: false, message: "name, price, dan stock wajib diisi" });
  }

  const product = { id: nextId++, name, price: Number(price), stock: Number(stock) };
  products.push(product);
  res.status(201).json({ success: true, data: product });
});

app.put("/api/products/:id", (req, res) => {
  const index = products.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: "Produk tidak ditemukan" });

  const { name, price, stock } = req.body;
  if (!name || price === undefined || stock === undefined) {
    return res.status(400).json({ success: false, message: "name, price, dan stock wajib diisi" });
  }

  products[index] = {
    id: products[index].id,
    name,
    price: Number(price),
    stock: Number(stock)
  };

  res.json({ success: true, data: products[index] });
});

app.delete("/api/products/:id", (req, res) => {
  const index = products.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: "Produk tidak ditemukan" });

  const [deleted] = products.splice(index, 1);
  res.json({ success: true, data: deleted });
});

app.listen(PORT, () => {
  console.log("API running at http://localhost:" + PORT);
});
