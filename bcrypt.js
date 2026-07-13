const bcrypt = require("bcrypt");

async function hashed(password) {
  const hashed = await bcrypt.hash(password, 10);
  console.log("password: ", password);
  console.log("HashedPassword: ", hashed);
}
hashed("123456");
