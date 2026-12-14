let actual = "Invalid Credentials";
let expected = "Login Successful";

if (actual === "Login Successful" && expected === "Login Successful") {
    console.log("✅ Test Passed")
} else if (actual === "Invalid Credentials" && expected === "Login Successful") {
    console.log("❌ Test Failed — Expected: Login Successful, Got: Invalid Credentials")
}

let actualResult = "Login Successful";
let expectedResult = "Login Successful";

if (actualResult === expectedResult) {
    console.log("✅ Test Passed");
} else if (expectedResult !== actualResult) {
    console.log("❌ Test Failed — Expected: Login Successful, Got: Invalid Credentials");
}