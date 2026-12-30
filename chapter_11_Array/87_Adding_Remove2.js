let arr = [1, 2, 3];
arr.push(4, 5, 6);

console.log(arr);


//splice remove element from the array
arr.splice(1, 1)
console.log(arr);

arr.splice(1, 2, 10);
console.log(arr);

arr.splice(1, 0, 100);
console.log(arr);