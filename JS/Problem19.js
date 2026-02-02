let arr = [];

for (let i = 0; i < 5; i++) {
    let number = Number(prompt("Enter a number:"));
    arr.push(number);
}

let sum = arr.reduce((total, num) => total + num, 0);

console.log("Sum:", sum);