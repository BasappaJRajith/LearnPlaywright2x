let result;
for (i = 0; i < 10000; i++) {
     result = add(i + 1);
}
console.log("After 10000 calls:", result);