// Difference: Single ('') and double ("") quotes are plain strings (mostly interchangeable),
// while backticks (``) are template literals that support ${} interpolation and multi-line strings.

const name = "Vishal";

// Single quote string
const single = 'Hello, ' + name;
console.log(single);

// Double quote string
const double = "Hello, " + name;
console.log(double);

// Backtick (template literal) - easy interpolation and multi-line support
const backtick = `Hello, ${name}
Welcome to JavaScript!`;
console.log(backtick);
