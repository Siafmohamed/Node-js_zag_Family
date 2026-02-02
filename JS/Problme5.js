let arr = [] ; 
for (let i = 0; i < 5; i++) {
  let num = prompt(`Enter the ${i} number`);
  arr.push(Number(num));
}

const result = arr.filter((num) => num > 6); 
console.log(result);
