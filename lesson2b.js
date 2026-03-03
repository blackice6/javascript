// comparison operators
// They usually evaluate to a boolean data type
let number1 = 5
let number2 = 10
let number3 = 20

console.log(number1 == number2)
console.log(number1 >= number2)
console.log(number1 <= number2)
console.log(number1 > number2)
console.log(number1 < number2)
console.log(number1 != number2)

// tripple equal sign - to mean that it should be equal to without any difference
// Logical operators used to evaluate between two conditions
// Logical AND (&&) - evaluates to true if both conditions are true

console.log((number1 < number2) && (number2 > number1))

//Logic OR (||), - gives true if one of the condition is met

console.log((number1 < number2) || (number2 < number1))

//Logic statement NOT (!)- used to negate a condition
console.log(!(number1 < number2))