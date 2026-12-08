// =   Assignment
// ==  Loose comparison  (type coercion happens)
// === Strict comparison (type coercion does NOT happen)

let a = 10;
console.log(a = 20); // 20 -> assignment, not comparison
console.log(a);      // 20

// Basic loose vs strict
console.log(42 == "42");   // true
console.log(42 === "42");  // false

console.log(0 == "");      // true
console.log(0 === "");     // false

console.log(false == 0);   // true
console.log(false === 0);  // false

// null and undefined
console.log(null == undefined);  // true
console.log(null === undefined); // false
console.log(null == 0);          // false
console.log(undefined == 0);     // false

// null and relational operators (null becomes 0 here)
console.log(null > 0);   // false
console.log(null >= 0);  // true
console.log(null == 0);  // false

// NaN is never equal to anything, not even itself
console.log(NaN == NaN);   // false
console.log(NaN === NaN);  // false
console.log(NaN != NaN);   // true

// Arrays and objects get converted to primitive values
console.log([] == "");       // true
console.log([] == 0);        // true
console.log([] == false);    // true
console.log([] == ![]);      // true
console.log([0] == false);   // true
console.log([1] == true);    // true
console.log("" == 0);        // true
console.log(" " == 0);       // true
console.log("" == false);    // true

// String vs String, String vs Number
console.log("2" > "10");   // true  (string comparison, char by char)
console.log("2" > 10);     // false (number comparison)

// Objects are compared by reference, not by value
console.log({} == {});   // false


let obj1 = {};
let obj2 = obj1;
console.log(obj1 == obj2);   // true
console.log(obj1 === obj2);  // true
