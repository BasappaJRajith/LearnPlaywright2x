let firstname = "Prom";
let fullname = `Hi ${firstname} Dutta`;

console.log(fullname);

let env = "staging";
env = "prod";
const userid = "1234";
const apiurl = `https://api-${env}.tekion.com/user/${userid}`;
console.log(apiurl);


const rowIndex = 3;
const columnsName = "email";
await page.locator(`[data-row="${rowIndex}"] [data-col="${columnsName}"]`).click();
