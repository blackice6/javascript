//Object data type
// An object in havascript is a data type  that stores data in form of key value pairs

let person = {
    Name: "Elvis Sankale",
    Age: 70,
    IsRegistered: true
};

console.log("The details of this person is: ", person)

//First method is by use of square brackets
console.log(person["Age"])

//Second notation is by use of the dot notation (.)
console.log(person.Name)

// What is the difference between a dictionary in python, an object in javascript and a json data when dealing with APIs