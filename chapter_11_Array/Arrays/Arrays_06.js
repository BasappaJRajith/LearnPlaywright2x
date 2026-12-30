let browser = ['chrome', 'firefox', 'safari', 'opera', 'edge'];
console.log(browser.length);
console.log(browser);

browser.pop();
console.log(browser);

let remove = browser.shift();
console.log(browser);
console.log(remove);

for (let i = 0; i < browser.length; i++) {
    if (browser[i] === "opera") {
        console.log("Opera is not supported by selenium");
    }
}
