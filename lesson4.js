// functions with parameters.
// parameters are values that get passed as arguments when we invoke a function.
// they help us to create functions that can be reusable through out a program.

function greeting(name){
    console.log("Hello", name, ", How have you been?")
}

greeting("Elvis Sankale")
greeting("John maina")

console.log("==================")
// Below is a function with parameters to calculate the sum of two numbers
function addition(number1, number2){
    sum = number1 + number2
    console.log("The sum of the numbers is:", sum)
}

addition(45, 60)
console.log("==========")
// by use of a function that accepts parameters, calculate the area of a triangle whose base is 20cm and height is 12cm
function multiplication(base, height){
    area =(base * height)/2
    console.log("The area of the triangle is:",area,"cm²")
}
multiplication(20, 12)

console.log("==========")
// Find the simple interest given the principle as 50000, rate as 5% and time as 8 years.
function simpleinterest(p, r, t){
    interest = (p * r*t)/100
    console.log("the simple interest is:",interest)
}
simpleinterest(50000, 5, 8)