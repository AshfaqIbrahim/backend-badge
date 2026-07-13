// Find the second largest number in an array

function largest(arr) {
  let largest = arr[0];

  for (let num of arr) {
    if (num > largest) {
      largest = num;
    }
  }
  return largest;
}
console.log(largest([1, 3, 15, 7, 9]));
