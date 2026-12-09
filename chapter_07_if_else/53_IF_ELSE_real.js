let userName = "Dev";
let password = "secure123";
let isAccountLocked = true;

if ((userName === "Dev" && password === "secure123") && !isAccountLocked) {
    console.log("Allowed to enter");
} else {
    console.log("Not allowed to enter");
}