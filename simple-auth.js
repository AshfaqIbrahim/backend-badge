const express = require("express");
const app = express();

const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "unauthorized!",
    });
  }
  next();
};

app.get("/profile", auth, (req, res) => {
  res.send("Welcome");
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
