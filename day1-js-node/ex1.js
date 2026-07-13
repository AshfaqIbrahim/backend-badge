// Write a function that reverses a string

function reverseString(str) {
  const reversed = str.split("").reverse().join("");
  return reversed;
}
console.log(reverseString("Hello"));
