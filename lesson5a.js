// Arrow function
// This is a function that was introduced in the ECMA script 6 and they give us the latest/modern way of defining functions in compact mannar.
// At times the arrow function can be said to be anonymous functions why? This is because they use the names of the variables they are contained in.


const sayhello = () => {
    console.log("This is an arrow function.")
}

sayhello();

console.log("====================")
// create an arrow function that is able to find the products of three numbers.
const multiplyThree = (a, b, c) => {
  return a * b * c;
};
console.log(multiplyThree(2, 4, 8))