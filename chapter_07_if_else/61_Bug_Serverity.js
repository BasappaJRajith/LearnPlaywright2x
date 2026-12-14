let Severity = 6;

if (Severity === 9 || Severity === 10) {
    console.log("Critical (block release)");
} else if (Severity === 8 || Severity === 7) {
    console.log("High");
} else if (Severity >= 4 || Severity <= 6) {
    console.log("Medium");
} else if (Severity >= 1 || Severity <= 3) {
    console.log("Low");
} else {
    console.log("Invalid score");
}