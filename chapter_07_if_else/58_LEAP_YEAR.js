let year = 2025;

if ((year % 4 == 0 && year !== 0) || year % 400 == 0) {
    console.log(year + " Leap Year");
} else {
    console.log(year + " Not leap year");
}