const express = require("express");
const app = express();
app.use(express.json());

const products = [
  { id: 1, name: "Mouse" },
  { id: 2, name: "Keyboard" },
];

app.get("/products", (req, res) => {
  const category = req.query.category;
  res.send(category);
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
