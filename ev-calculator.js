const EventEmitter = require("events");
const calculator = new EventEmitter();

calculator.on("add", (a, b) => {
  console.log("Addition: ", a + b);
});

calculator.on("subtract", (a, b) => {
  console.log("Subtract: ", a - b);
});

calculator.on("multiply", (a, b) => {
  console.log("Multiplication: ", a * b);
});

calculator.on("divide", (a, b) => {
  if (b === 0) {
    console.log("Cannot divide by zero");
  } else {
    console.log("Division: ", a / b);
  }
});

//Trigger the events
calculator.emit("add", 10, 5);
calculator.emit("subtract", 10, 5);
calculator.emit("multiply", 10, 5);
calculator.emit("divide", 10, 5);
