// Count how many vowels are in a string

function vowCount(str) {
  let vowels = ["A", "E", "I", "O", "U", "a", "e", "i", "o", "u"];
  let count = 0;

  for (let vow of str) {
    if (vowels.includes(vow)) {
      count++;
    }
  }
  return console.log("Number of vowels: ", count);
}

vowCount("Hello world");
