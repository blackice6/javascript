// Traditional Function
const sayHello = function() {
  console.log("Hello, world!");
};

// Arrow Function
const sayHelloArrow = () => {
  console.log("Hello, world!");
};

sayHelloArrow(); // Output: Hello, world!

// With parentheses
const square = (num) => {
  return num * num;
};

// Without parentheses (perfectly valid)
const double = num => {
  return num * 2;
};

const addNumbers = (a, b) => {
  return a + b;
};

// Implicit return
const multiply = (x, y) => x * y;

console.log(multiply(4, 5)); // Output: 20

// mathUtils.js
export const pi = 3.14159;

export const add = (a, b) => a + b;

export const subtract = (a, b) => a - b;

// User.js
class User {
  constructor(name) {
    this.name = name;
  }
}

export default User;

