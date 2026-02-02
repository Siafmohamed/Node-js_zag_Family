let arr = [];

for (let i = 0; i < 5; i++) {
  let num = prompt(`Enter the ${i} number`);
  arr.push(Number(num));
}

console.log(arr);
console.log(arr.length);
console.log(arr[0]);
console.log(arr[arr.length - 1]);
