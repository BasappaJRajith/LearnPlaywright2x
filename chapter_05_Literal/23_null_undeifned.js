// 23_null_undefined.js
// Difference between null and undefined in JavaScript (Simple Explanation)

// ------------------------------------------------------------
// 1) undefined
// ------------------------------------------------------------
// "undefined" means: a variable exists, but no value has been assigned yet.
// JavaScript gives this automatically.

let a;
console.log("a =", a);                 // undefined
console.log("typeof a =", typeof a);   // "undefined"

function greet(name) {
  console.log("name =", name);         // undefined if no argument is passed
}
greet(); // name is undefined

// Accessing a missing object property also gives undefined
const user = { firstName: "John" };
console.log("user.age =", user.age);   // undefined (property does not exist)

console.log("----------------------------");

// ------------------------------------------------------------
// 2) null
// ------------------------------------------------------------
// "null" means: intentionally empty / no value.
// The programmer sets this on purpose.

let b = null;
console.log("b =", b);                 // null
console.log("typeof b =", typeof b);   // "object" (a known JavaScript quirk)

let selectedUser = null; // means "no user selected right now"
console.log("selectedUser =", selectedUser);

console.log("----------------------------");

// ------------------------------------------------------------
// 3) Key Differences (Quick Summary)
// ------------------------------------------------------------
// undefined -> "not assigned yet" (default by JavaScript)
// null      -> "empty on purpose" (set by developer)

console.log("undefined == null  :", undefined == null);   // true  (loose equality)
console.log("undefined === null :", undefined === null);  // false (strict equality)

console.log("----------------------------");

// ------------------------------------------------------------
// 4) Practical Example
// ------------------------------------------------------------
let middleName;        // undefined: we don't know / not provided yet
let nickname = null;   // null: we know there is no nickname (intentionally empty)

console.log("middleName =", middleName);
console.log("nickname =", nickname);

// Checking values safely
if (middleName === undefined) {
  console.log("middleName is undefined (not assigned).");
}

if (nickname === null) {
  console.log("nickname is null (intentionally empty).");
}

// A common check for both null and undefined:
let value = null;
if (value == null) {
  console.log("value is null or undefined (loose check).");
}
