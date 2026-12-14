let testCasesPercentage = 1;
if (testCasesPercentage === 100) {
    console.log("🟢 Green Build");
} else if (testCasesPercentage === 90 || testCasesPercentage <= 99) {
    console.log("🟡 Stable — Investigate failures")
} else if (testCasesPercentage === 70 || testCasesPercentage <= 89) {
    console.log("🟠 Unstable");
} else if (testCasesPercentage < 70) {
    console.log("🔴 Broken Build - Block deployment")
} else {
    console.log("Invalid Percentage");
}