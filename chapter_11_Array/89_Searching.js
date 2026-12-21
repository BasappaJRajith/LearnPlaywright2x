let results = ["pass", "fail", "pass", "error", "fail"];

//indexOf - returns first index, or -1 if not found

let n = results.includes("fail");// 1
console.log(n);
let l = results.includes("skip"); //-1
console.log(l);
//lastIndexOf - search from the end
results.lastIndexOf("fail"); //4

// includes - returns boolean
results.includes("error");  // true
results.includes("skip"); //false


// find the element 

let nums = [10, 25, 30, 40];
let r = nums.find(x => x > 20);
console.log(r);
// findIndex
nums.findIndex(x => x > 20);// 1,2,3

//last index
nums.findLast(x => x > 20); // 45

nums.findLastIndex(x => x > 20) //3
