let arr = [5, -1, 3, 4, -1, 9];
let j = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] != -1) {
        arr[j] = arr[i];
        j++;
    }
}

while (j < arr.length) {
    arr[j] = -1;
    j++;
}
console.log(arr);