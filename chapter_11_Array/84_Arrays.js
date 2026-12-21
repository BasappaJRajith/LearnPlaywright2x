//creating array
let browser = ['chrome', 'firefox', 'safari'];

//Array constructor
let score = new Array(3);// created empty array with constructor
score[0] = 1;
score[1] = 1;
score[2] = 1;
let score2 = new Array(1, 2, 3);
console.log(score);
console.log(score2);

let number = new Array(100, 200, 300, 400);
console.log(number);

let test = Array.of(10, 20, 30, 40, 50);
console.log(test);

let char = Array.from("Hello");
console.log(char);