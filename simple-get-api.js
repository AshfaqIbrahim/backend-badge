const express = require("express");
const app = express();

const students = [
  { name: "Ashfaq", age: 23 },
  { name: "Shahid", age: 22 },
  { name: "Mahroof", age: 22 },
];

app.get("/", (req, res) => {
  res.send("Hey there");
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
