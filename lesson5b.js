// Arrow functions with parameters


const greet =(name) =>{
    console.log("Hello "+ name + " How have you been? I trust that you are good.")
}

greet("james");
greet ("joseph");



// Example 2
console.log("=================")
// below is a function to find the area of a circle
 const pi = 3.142
const circlearea = (pi, radius) =>{
    let area = pi * radius * radius
    console.log("The area of the circle is: " + area + "cm\u00B2")
}

circlearea(pi, 7)
circlearea(pi, 28)

console.log("=================")
// come up with your own example of an arrow function that utilises 3 parameters.
const calculateBMI = (weight, height,) => {
    bmi = weight / (height * height);
    console.log("Your BMI is: " + bmi + "kg/m\u00B2");
}

calculateBMI(70, 6.2)
calculateBMI(80, 5.8)