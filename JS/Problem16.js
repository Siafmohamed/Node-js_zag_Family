let arr = [];

for (let i = 0; i < 5; i++) {
  let num = prompt();
  arr.push(Number(num));
}

console.log(Math.max(...arr));
console.log(Math.min(...arr));
