const express = require("express");
const app = express();

app.use(express.json());

const students = [];

app.get("/", (req, res) => {
  res.send("Hello there");
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  students.push(req.body);

  res.status(201).json({
    message: "Student added",
    student: req.body,
  });
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
