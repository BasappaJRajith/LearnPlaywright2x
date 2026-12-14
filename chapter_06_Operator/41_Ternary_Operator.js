let raja_age = 18;
let raj_will_goa = raja_age > 18 ? "Raj will go goa" : "No Goa";
console.log(raj_will_goa);

let a = 10;
a += 10;

let actualStatusCode = 200;
let expectedStatusCode = 200;
let testResults = actualStatusCode === expectedStatusCode ? "Pass" : "Fail";
console.log(testResults);

let environment = "staging";
let basrUrl = environment === "prod"
    ? "https://api.example.com"
    : "https://staging.example.com";

console.log(basrUrl);

let isCI = true;
let browserMode = isCI ? "headless" : "headed";

console.log(browserMode);

let responseTime = 850;
let sla = 1000;
let slaStatus = responseTime <= sla ? "With In SLA" : "SLA breached";
console.log(`Response: ${responseTime}ms - ${slaStatus}`);

//Nested Ternary is multiple conditions.

let ageOfPromo = 26;
let is_promo_goa = ageOfPromo > 26 ? "he will go" : "else he will not go ";
console.log(is_promo_goa);

let ageOf_p = 45;
let is_pr = ageOf_p > 18 ? (ageOf_p > 26 ? "Drink" : "No Drink") : "No Goa"
console.log(is_pr);

let statusCode = 400;
let category =
    statusCode < 300 ? "Success" :
        statusCode < 400 ? "Redirect" :
            statusCode < 500 ? "Client Error" : "Server Error";
console.log(`Status ${statusCode} : ${category} `);


// Greatest Number

