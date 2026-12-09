let a = 10;
let b = 20;
console.log(`Before swap a :${a}, b :${b}`);
a = a + b;// a= 10+20=30
b = a - b;//b = 30-20=10
a = a - b;// a =30 -10 =20
console.log(`After swap a :${a}, b :${b}`);

console.log("========================================");

function swaping(c, d) {
    console.log(`Before swap c: ${c}, d: ${d}`);

    c = c + d;
    d = c - d;
    c = c - d;

    console.log(`After swaping c: ${c}, d: ${d} `)

}

swaping(100, 50);

