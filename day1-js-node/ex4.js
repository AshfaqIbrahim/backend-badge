// Remove duplicate values from an array

function duplicate(arr) {
  let result = [];
  for (let num of arr) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }
  return result;
}
console.log(duplicate([1, 2, 3, 2, 4, 5, 5]));
