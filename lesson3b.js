//while loop
//below is a simple syntax for while loop
//initialize of a variable
//while key word
//condition to be checked
//body of while loop
//incriment/decrement

let num = 0
while (num <=10){
    console.log("the new number is: ", num)
    num++
}

let num1 = [10, 20, 30];
let double = num1.map(num1 => num1*2)
console.log("number is: ", num1," and new number is: ", double)

//Another example
const users = [
{ id: 1, name: 'Andrew', email: 'andrew@gmail.com' },
{ id: 2, name: 'Bob', email: 'bob@gmail.com' },
{ id: 3, name: 'Charlie', email: 'charlie@gmail.com' }
];
// Extract only the names into a simple string array
const userNames = users.map(user => user.name);
console.log(userNames);
// Output: ["Andrew", "Bob", "Charlie"]

//Task: Write a for loop to print all odd numbers from 1 to 19. Task: Write a for loop to count down from 10 to 1 and print the numbers in the console.