let browser = ["Chrome", "Firefox", "Edge", "Safari", "Opera"];
console.log(browser.length);
console.log(browser);

browser.pop();
console.log(browser);

let removed = browser.shift();
console.log(browser);
console.log(removed);

for (let i = 0; browser.length > i; i++) {
    console.log(browser[i]);
    if (browser[i] === "Opera") {
        console.log("Opera is not supported in selenium");
    }
}