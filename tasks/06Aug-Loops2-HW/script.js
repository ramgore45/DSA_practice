//*** WHILE LOOP TASK

// This script prompts the user to enter numbers until a negative number is entered,
// let input = 0;
// let sum = 0;

// while (input >= 0) {
//     sum += Number(input);
//     input = prompt("Enter a number negative number to stop:");
// }

// alert("The sum is: " + sum);

// GUESSING GAME TASK

// let guess = 0;
// let num = 4;
// let attempts = 0;

// while (guess != num) {
//     guess = prompt("Guess a number between 1 and 10:");
//     if (Number(guess) < num) {
//         alert("Too low!");
//     } else if (Number(guess) > num) {
//         alert("Too high!");
//     }
//     attempts++;
// }

// alert("Congratulations! You've guessed the number " + num + " in " + attempts + " attempts.");


// *** DoWHILE LOOP TASK

// This script prompts the user to enter a password until the correct one is entered.
// let input;
// let password = '12345';
// attempts = 0;

// do {
//     input = prompt("Enter your password:");
//     attempts++;
// }while (input !== password);
// alert("Welcome! You've entered the correct password after " + attempts + " attempts.");

// EVEN NUMBER SUM TASK
// let input = prompt("Enter your even number");
// let evenArray = [];
// let evenSum = 0;
// do {
//     evenSum += Number(input);
//     input = prompt("Enter your even number");
// } while (input !== '0' && input >= 0 && Number(input) % 2 === 0);

// alert("The sum of even numbers is: " + evenSum);

// *** Break Loop Task
// let arrOfNumbers = [10, 20, 300, 400, 100, 200, 7, 8, 9, 10];
// let index = 0;

// for (let i=0; i < arrOfNumbers.length; i++) {
//     if (arrOfNumbers[i] === 100) {
//         index = i;
//         console.log("Found 100 at index: " + index);
//         break;
//         console.log("This line will not execute because of the break statement.");
//     }else {
//         console.log("checkoing current number is: " + arrOfNumbers[i]);
//     }
// }

// let input = prompt("Create string using char, to stop it enter stop:");
// let result = "";
// while (input != 'stop'){
//     result += ` ${input}`;
//     input = prompt("Create string using char, to stop it enter stop:");
// }
// alert("Your created string is: " + result);

// *** Continue Loop Task
// This script iterates through an array of numbers and skips even numbers using continue statement.
// let arrOfNumbers2 = [1,2,3,4,5,6,7,8,9,10];
// for (let i=0; i < arrOfNumbers2.length; i++) {
//     if (arrOfNumbers2[i] % 2 == 0) {
//         continue; // Skip even number
//         console.log("This line will not execute because of the continue statement. It skips to the next iteration.");
//     }
//     console.log("Odd number: " + arrOfNumbers2[i]);
// }

// let str = "Hello, World!, this is a test string.";
// for( let i = 0; i < str.length; i++) {
//     if (str[i] === ' ') {
//         continue; // Skip space
//         console.log("This line will not execute because of the continue statement. It skips to the next iteration.");
//     }
//     console.log(str[i]); // Print characters except space
// }


// *** nested for loop task

const matrix = [
    [1, 2],
    [3, 4],
    [5, 6]
];
for( let i=0; i<matrix.length; i++){
    let row = matrix[i];
    console.log("Row " + row + ":");
    for(let j=0; j<row.length; j++){
        console.log("Element at index " + j + ": " + row[j]);
    }
}

const students = [
    ["John", "Math", 85],
    ["Sara", "Science", 92],
    ["Tom", "Math", 77]
  ];

for(let i=0; i<students.length; i++){
    let student = students[i];
    if(student[2] >= 80) {
        console.log("Student: " + student[0] + ", Subject: " + student[1] + ", Marks: " + student[2]);
    }
}
  



