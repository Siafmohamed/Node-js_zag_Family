let arr = [];

for (let i = 0; i < 5; i++) {
    let number = Number(prompt("Enter a number:"));
    arr.push(number);
}

let newArr = arr.map(num => num * 2);

console.log("New array:", newArr);