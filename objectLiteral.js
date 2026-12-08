//Object Literal
let student = {
    name: "Anusha",
    age: 21,
    course: "MCA",
    college: "Galgotias University"
};

//How to access object values?
//Method 1: Dot notation
console.log(student.name);
console.log(student.age);

//Method 2: Bracket notation
console.log(student["course"]);

//How to update object values?
student.age = 22;

console.log(student.age);

//How to add a new property?
student.city = "Greater Noida";

console.log(student);

//example
let mobile = {
    brand: "Samsung",
    price: 25000,
    color: "Black"
};

console.log(mobile.brand);
console.log(mobile.price);