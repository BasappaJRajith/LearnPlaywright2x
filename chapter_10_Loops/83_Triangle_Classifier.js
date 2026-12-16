// let sideA = 10;
// let sideB = 10;
// let sideC = 10;

// if (sideA === sideB === sideC) {
//     console.log("equilateral ");
// } else if (sideA !== sideB || sideA !== sideC || sideB !== sideC) {
//     console.log("scalene");
// } else if (sideA === sideB || sideB === sideC || sideC === sideA) {
//     console.log("isosceles");
// }

// Triangle Classifier:

// Write a program that classifies a triangle based on its side lengths.
// Given three input values representing the lengths of the sides, 
// determine if the triangle is equilateral (all sides are equal), 
// isosceles (exactly two sides are equal), 
// or scalene (no sides are equal).
// Use an if-else statement to classify the triangle.


let a = 150, b = 15, c = 5;

if (a === b && b === c && c === a) {
    console.log("Equilateral (all sides are equal)");
} else if (a === b && b === a || b === c && c === b || a === c && c === a) {
    console.log("isosceles (exactly two sides are equal),");
} else if (a !== b && a !== c && b !== c) {
    console.log("scalene (no sides are equal).");

}


