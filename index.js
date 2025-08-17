
// LOOPS

// Get negative numbers count
const arr1 = [1, -10, 8, 3, -2, -4, -5];
function findNegativeNumbersCount(arr) {
    let count = 0;
    for (let x = 0; x < arr.length; x++) {
        if (arr[x] < 0) {
            count += 1;
        }
    }
    return count;
}
console.log(findNegativeNumbersCount(arr1)); // 4

// get index of the given element
const arr2 = [1, 10, 8, 3, 2, -4, -5];
function findIndexOfTheElement(arr, x) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === x) {
            return i;
        }
    }
    return -1
}
console.log(findIndexOfTheElement(arr2, 8)); // 2

// Maximum and Minimum number finding
const arr3 = [1, 23, 8, 87, -2, -4, -5];
function findMaximumNumber(arr) {
    let largest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            // if (arr[i] < largest) { // To get minimum number 
            largest = arr[i]
        }
    }
    return largest;
}

console.log(findMaximumNumber(arr3)); // 87

// Get the second largest number
const arr4 = [1, 23, 8, 89, -2, -4, -5, 2, 90, 87, 3, 90];

function findSecondLargetsNumber(arr) {
    if (arr.length < 2) {
        console.log("At least two numbers required")
    }

    let firstLargetNumber = -Infinity;
    let secondLargetNumber = -Infinity;

    for (let x = 0; x < arr.length; x++) {
        if (arr[x] > firstLargetNumber) {
            secondLargetNumber = firstLargetNumber;
            firstLargetNumber = arr[x]
        }
        else if (arr[x] > secondLargetNumber && arr[x] !== firstLargetNumber) {
            secondLargetNumber = arr[x]
        }
    }

    return secondLargetNumber
}

console.log(findSecondLargetsNumber(arr4)) // 89


// Loop In Loop -> nested loop

for (let i = 0; i <= 3; i++) {
    for (let j = 0; j <= i; j++) {
        console.log("i = " + i + " " + "j = " + j)
    }
}

// i = 0 j = 0
// i = 1 j = 0
// i = 1 j = 1
// i = 2 j = 0
// i = 2 j = 1
// i = 2 j = 2
// i = 3 j = 0
// i = 3 j = 1
// i = 3 j = 2
// i = 3 j = 3

for (let i = 5; i > 0; i--) {
    for (let j = 0; j <= i; j++) {
        console.log(i + "" + j)
    }
}

// 50
// 51
// 52
// 53
// 54
// 55
// 40
// 41
// 42
// 43
// 44
// 30
// 31
// 32
// 33
// 20
// 21
// 22
// 10
// 11

// Star Pattern

let n = 5;

for (i = 0; i < n; i++) {
    let row = ""
    for (j = 0; j < n; j++) {
        row += "* "
    }
    console.log(row)
}

// * * * * *
// * * * * *
// * * * * *
// * * * * *
// * * * * *


for (i = 0; i < n; i++) {
    let row = ""
    for (j = 0; j <= i; j++) {
        row += "* "
    }
    console.log(row)
}

// *
// * *
// * * *
// * * * *
// * * * * *


for (i = 0; i < n; i++) {
    let row = ""
    for (j = 0; j <= i; j++) {
        row += j + " "
    }
    console.log(row)
}

// 0
// 0 1
// 0 1 2
// 0 1 2 3
// 0 1 2 3 4


for (i = 0; i < n; i++) {
    let row = ""
    for (j = 0; j <= i; j++) {
        row += j + 1 + " "
    }
    console.log(row)
}

// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5


for (i = 0; i < n; i++) {
    let row = ""
    for (j = 0; j <= i; j++) {
        row += i + 1 + " "
    }
    console.log(row)
}

// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5


for (i = n; i > 0; i--) {
    let row = ""
    for (j = 0; j < i; j++) {
        row += (j + 1) + " "
    }
    console.log(row)
}

// 1 2 3 4 5
// 1 2 3 4
// 1 2 3
// 1 2
// 1

for (i = 0; i < n; i++) {
    let row = ""
    for (j = 0; j < n - i; j++) {
        row += "*" + " "
    }
    console.log(row)
}

// * * * * *
// * * * *
// * * *
// * *
// *


for (i = 0; i < n; i++) {
    let row = ""
    for (j = 0; j < n; j++) {
        if (j + 1 >= n - i) {
            row += j + 1 + " "
        } else {
            row += " " + " "
        }
    }
    console.log(row)
}

// 5
// 4 5
// 3 4 5
// 2 3 4 5
// 1 2 3 4 5

for (i = 0; i < n; i++) {
    let row = "";

    for (j = 0; j < n - (i + 1); j++) {
        row += " " + " "
    }

    for (k = 0; k < i + 1; k++) {
        row += "*" + " "
    }

    console.log(row)
}

//         *
//       * *
//     * * *
//   * * * *
// * * * * *


for (i = 0; i < n; i++) {
    let row = ""
    let toggle = 1;
    for (j = 0; j < (i + 1); j++) {
        row += toggle + " "
        if (toggle === 1) {
            toggle = 0
        } else {
            toggle = 1
        }
    }
    console.log(row)
}

// 1
// 1 0
// 1 0 1
// 1 0 1 0
// 1 0 1 0 1

/** Find Digits count from the given number */

let num = 238096;
// let num = -234;
// let num = 0;

function countDigits(num) {
    if (num === 0) return 1;

    // conver negitive numbers to positive
    num = Math.abs(num);
    count = 0;
    while (num > 0) {
        num = Math.floor(num / 10);
        count += 1;
    }

    return count;
}

console.log(countDigits(num)); // 6

/** Palindrome 121 === 121 true */

function isPalindrome(x) {
    if (x <= 0) return false;

    let xCopy = x;
    let reverse = 0;

    while (x > 0) {
        let rem = x % 10; // get last digit reminder
        reverse = (reverse * 10) + rem; // adding last digit to reverse 
        x = Math.floor(x / 10) // removing last digit
    }

    return reverse === xCopy; // compare with 
}

console.log(isPalindrome(121)); // true
console.log(isPalindrome(0)); // false
console.log(isPalindrome(-121)); // false


/** Reverse the number */

function reverseNum(x) {
    let nCopy = x;
    x = Math.abs(x);
    let rev = 0;

    while (x > 0) {
        let rem = x % 10;
        rev = (rev * 10) + rem;
        x = Math.floor(x / 10);
    }

    let limit = Math.pow(2, 31);

    if (rev < -limit || rev > limit) return 0;

    return nCopy < 0 ? -rev : rev;
}

console.log(reverseNum(-12345)); // -54321
console.log(reverseNum(12345)); // 54321
console.log(reverseNum(999999999999999999999999)); // 0
console.log(reverseNum(-999999999999999999999999)); // 0

/** Recursion */

function sum(n) {
    if (n === 0) return 0;
    return n + sum(n - 1);
}

console.log(sum(5)); // 15

const arr5 = [5, 3, 1, 0, 2, 4]
function sumOfArray(n) {
    if (n === 0) return arr5[0];
    return arr5[n] + sumOfArray(n-1)
}

console.log(sumOfArray(arr5.length - 1)) // 15

function factorial(n) {
    if (n === 1) return 1;
    return n * factorial(n - 1)
}

console.log(factorial(5)) // 120