// 26_Literal_Number_all.js
// JavaScript supports 2 numeric primitive types:
// 1) number  (64-bit floating point / IEEE 754)
// 2) bigint  (for very large integers)

console.log("=== 1) number type ===");

// Integer numbers
let intNum = 42;
let negativeNum = -100;
let zero = 0;
console.log(intNum, typeof intNum);       // 42 "number"
console.log(negativeNum, typeof negativeNum);
console.log(zero, typeof zero);

// Floating-point (decimal) numbers
let floatNum = 3.14;
let price = 99.99;
let negativeFloat = -0.5;
console.log(floatNum, typeof floatNum);   // 3.14 "number"
console.log(price, typeof price);
console.log(negativeFloat, typeof negativeFloat);

// Exponential (scientific) notation
let exp1 = 2.5e3;    // 2.5 * 10^3 = 2500
let exp2 = 5e-2;     // 5 * 10^-2 = 0.05
console.log(exp1, typeof exp1);
console.log(exp2, typeof exp2);

console.log("\n=== 2) Number literals in different bases ===");

// Decimal (base 10) - default
let decimal = 255;
console.log("decimal:", decimal);

// Binary (base 2) - prefix 0b or 0B
let binary = 0b11111111; // 255
console.log("binary 0b11111111:", binary);

// Octal (base 8) - prefix 0o or 0O
let octal = 0o377; // 255
console.log("octal 0o377:", octal);

// Hexadecimal (base 16) - prefix 0x or 0X
let hex = 0xff; // 255
let colorHex = 0xff0000; // red color value
console.log("hex 0xff:", hex);
console.log("colorHex 0xff0000:", colorHex);

console.log("\n=== 3) Numeric separator (_) for readability ===");

let million = 1_000_000;
let creditCard = 1234_5678_9012_3456n; // also works with BigInt
let bytes = 0b1010_0001_1000_0101;
console.log("million:", million);
console.log("bytes:", bytes);

console.log("\n=== 4) Special number values ===");

console.log("Infinity:", Infinity, typeof Infinity);
console.log("-Infinity:", -Infinity, typeof -Infinity);
console.log("NaN (Not a Number):", NaN, typeof NaN);

// How special values occur
console.log("1 / 0 =", 1 / 0);               // Infinity
console.log("-1 / 0 =", -1 / 0);             // -Infinity
console.log('"abc" * 2 =', "abc" * 2);       // NaN
console.log("Number('hello') =", Number("hello")); // NaN

console.log("\n=== 5) Useful Number constants & checks ===");

console.log("Number.MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER); // 2^53 - 1
console.log("Number.MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);
console.log("Number.MAX_VALUE:", Number.MAX_VALUE);
console.log("Number.MIN_VALUE:", Number.MIN_VALUE);
console.log("Number.EPSILON:", Number.EPSILON);

console.log("Number.isFinite(100):", Number.isFinite(100));       // true
console.log("Number.isFinite(Infinity):", Number.isFinite(Infinity)); // false
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));             // true
console.log("Number.isInteger(10):", Number.isInteger(10));       // true
console.log("Number.isInteger(10.5):", Number.isInteger(10.5));   // false

console.log("\n=== 6) bigint type (for very large integers) ===");

// BigInt is created by adding 'n' at the end or using BigInt()
let big1 = 9007199254740991n; // larger than safe integer range can be represented exactly
let big2 = BigInt("9007199254740992");
let big3 = 10n;

console.log(big1, typeof big1); // "bigint"
console.log(big2, typeof big2);
console.log(big3, typeof big3);

// BigInt literals in other bases
let bigBin = 0b1010n;
let bigOct = 0o12n;
let bigHex = 0xFFn;
console.log("bigBin 0b1010n:", bigBin);
console.log("bigOct 0o12n:", bigOct);
console.log("bigHex 0xFFn:", bigHex);

// BigInt operations (works with other BigInts)
console.log("10n + 20n =", 10n + 20n);
console.log("10n * 3n =", 10n * 3n);

// Note: BigInt and number cannot be mixed directly
// console.log(10n + 5); // TypeError: Cannot mix BigInt and other types
console.log("10n + BigInt(5) =", 10n + BigInt(5));

console.log("\n=== 7) Quick summary ===");
console.log("typeof 42        ->", typeof 42);       // number
console.log("typeof 3.14      ->", typeof 3.14);     // number
console.log("typeof NaN       ->", typeof NaN);      // number
console.log("typeof Infinity  ->", typeof Infinity); // number
console.log("typeof 10n       ->", typeof 10n);      // bigint
