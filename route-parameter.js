const express = require("express");
const app = express();
app.use(express.json());

const products = [
  { id: 1, name: "Mouse" },
  { id: 2, name: "Keyboard" },
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => (p.id = req.params.id));

  res.json(product);
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
