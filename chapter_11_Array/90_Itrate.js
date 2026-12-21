//Iterate - Go from  one to another

let tests = ["login", "search", "checkout"];
console.log(tests);

for (let i = 0; i < tests.length; i++) {
    console.log(tests[i]);
}

console.log("------");

//for of (cleanest for value)
for (test of tests) {
    console.log(tests)
}

console.log("------");

tests.forEach((test, index) => {
    console.log(test, index);
});

console.log("------");

let students = ["methis", "senthil", "ajay", "rahul"];

for (let student in students) {
    console.log(student, " -> ", students[student]); //s
}

console.log("------");