let a = 15, b = 30, c = 7;

let resultOfGreatest = a > b ? (a > c ? "a is greatet" : "c is greatest") : "b is greatest";

console.log(resultOfGreatest);

let d = 10, e = 32;

let result = d < e ? "e is greatest" : "d is greatest";
console.log(result);

function greatOftwo(f, g) {
    let resultOftwoNumber = f > g ? "f is greater number" : "g is greater number";

    console.log(resultOftwoNumber);

}
greatOftwo(190, 32);