let arr = [];

for (let i = 0; i < 3; i++) {
  let name = prompt("Enter a name:");
  arr.push(name);
}

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
