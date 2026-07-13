// Implement a simple calculator using functions: (add, subtract, multiply, divide)

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (a % 2 == 0) {
    return "Error: You cannot divide the number with zero";
  }
  return a / b;
}
