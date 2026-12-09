let age = 20;

if (age > 18) {
    console.log("You are allowed to vote!");
} else {
    console.log("You are not allowed to vote!");
}

let a = 32;
if (a > 12) {
    console.log(`a = ${a} value is greater than 12`);
} else {
    console.log(`a = ${a} value is less than 12`);
}

function evenOrOdd(b) {
    if (b % 2 === 0) {
        console.log(`b is ${b} Even`);
    } else {
        console.log(`b is ${b} Odd`);
    }
}
evenOrOdd(12);