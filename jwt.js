const jwt = require("jsonwebtoken");

const payload = {
  id: 1,
  name: "ashfaq",
};

const token = jwt.sign(payload, "secretKey");
console.log("token:", token);

const decoded = jwt.verify(token, "secretKey");
console.log("Decoded:", decoded);
