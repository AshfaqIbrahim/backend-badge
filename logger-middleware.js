const express = require("express");
const app = express();

app.use(express.json());

const students = [
  { name: "Ashfaq", age: 23 },
  { name: "Shahid", age: 22 },
  { name: "Mahroof", age: 22 },
];

const logger = (req, res, next) => {
  console.log(req.method);
  console.log(req.url);
};

app.get("/students", logger, (req, res) => {
  res.json(students);
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
