// question 1

let productname= "laptop";
let price= 999.99;
let inStock = true;

console.log(`product name: ${productname}, price: ${price}, inStock: ${inStock}`);


// Question 2: 
// Remainder when 27 is divided by 4
console.log(27 % 4);

// Square of 12 using exponentiation operator
console.log(12 ** 2);

// Incrementing 8 by 1 using ++
let a = 8;
a++;
console.log(a);

// Decrementing 15 by 2 using -=
let b = 15;
b -= 2;
console.log(b);

// question 3



let firstName = "alex";
let lastName = "SMITH";

// Concatenate with a space
let fullName = firstName + " " + lastName;

// Convert to proper case (first letter uppercase, rest lowercase)
let properCaseName =
  fullName.charAt(0).toUpperCase() + fullName.slice(1).toLowerCase();

// Find total length
let nameLength = properCaseName.length;


console.log(properCaseName);
console.log(nameLength);


// question 4


let temperature = 25;

if (temperature > 30) {
  console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
  console.log("Pleasant day");
} else {
  console.log("Cold day");
}

// Question 5: Comparison Operators

console.log(15 === "15"); // strictly equal
console.log(20 > 15 && 20 < 25); // greater than 15 AND less than 25
console.log(10 !== 10 || 5 > 3); // not equal OR greater than


// Question 6: Array Manipulation - Basics

let colors = ["red", "green", "blue"];

colors.push("yellow");      // add to end
colors.shift();             // remove first
colors.splice(1, 0, "purple"); // insert at index 1

console.log(colors);
console.log(colors.length);


// Question 7: Array Manipulation - splice()

let fruits = ["apple", "banana", "cherry", "date", "elderberry"];

// Remove "cherry"
fruits.splice(2, 1);

// Replace "date" with "dragonfruit"
fruits.splice(2, 1, "dragonfruit");

// Extract middle 3 elements
let middleFruits = fruits.splice(1, 3);

console.log(fruits);
console.log(middleFruits);


// Question 8: for Loop - Number Sequence

let sum = 0;

for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;
  if (i === 8) break;
  console.log(i);
  sum += i;
}

console.log("Sum:", sum);


// Question 9: Nested for Loop - Pattern

for (let i = 1; i <= 5; i++) {
  let stars = "";
  for (let j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
}


// Question 10: String Methods - Search and Extract

let text = "The quick brown fox jumps over the lazy dog";

console.log(text.indexOf("fox"));
console.log(text.slice(10, 19)); // "brown fox"
console.log(text.includes("dog"));
console.log(text.charAt(10));


// Question 11: String Replacement

let sentence = "I love JavaScript and JavaScript is awesome";

console.log(sentence.replace("JavaScript", "coding"));
console.log(sentence.replaceAll("JavaScript", "JS"));
console.log(sentence.replace("awesome", "AWESOME"));


// Question 12: Number Rounding and Formatting

let num = 123.456789;

console.log(num.toFixed(2));
console.log(Math.round(num));
console.log(Math.floor(num));
console.log(Math.ceil(num));
console.log(num.toFixed(4));


// Question 13: Random Number Generation

console.log(Math.floor(Math.random() * 100) + 1);
console.log(Math.random().toFixed(3));
console.log(Math.floor(Math.random() * (75 - 50 + 1)) + 50);


// Question 14: Type Conversion

console.log(Number("123"));
console.log(parseFloat("45.67"));
console.log(String(789));
console.log(typeof Boolean("true"));


// Question 15: Date and Time Operations

let now = new Date();

console.log(now.getFullYear());
console.log(now.getMonth());
console.log(now.getDate());
console.log(now.getHours());

let formattedDate = `${now.getFullYear()}-${String(
  now.getMonth() + 1
).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

console.log(formattedDate);

let christmas = new Date(2024, 11, 25);
console.log(christmas);


// Question 16: Function - Basic Calculator

function calculate(a, b, operator) {
  if (operator === "/" && b === 0) {
    return "Error: Division by zero";
  }

  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return a / b;
    default:
      return "Invalid operator";
  }
}


// Question 17: Function - Local vs Global Variables

let globalCounter = 0;

function incrementCounter() {
  let globalCounter = 0; // local
  globalCounter++;
  window.globalCounter++;
  console.log("Local:", globalCounter);
  console.log("Global:", window.globalCounter);
}

incrementCounter();
incrementCounter();


// Question 18: switch Statement - Day of Week

function getDayName(day) {
  switch (day) {
    case 0:
      return "Sunday";
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    default:
      return "Invalid day";
  }
}


// Question 19: while Loop - Countdown

let count = 10;

while (count >= 1) {
  console.log(count);
  count--;
}
console.log("Blast off!");

let factorial = 1;
let n = 5;

while (n > 0) {
  factorial *= n;
  n--;
}

console.log("Factorial:", factorial);


// Question 20: do...while Loop - User Input Simulation

let enteredPassword = "";
let attempts = 0;

do {
  attempts++;
  if (attempts === 3) enteredPassword = "secret123";
} while (enteredPassword !== "secret123" && attempts < 5);

console.log("Attempts:", attempts);


// Question 21: Array Methods with for Loop

let numbers = [12, 45, 78, 23, 56, 89, 34];

// Max value
let max = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) max = numbers[i];
}
console.log(max);

// Average
let total = 0;
for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}
console.log(total / numbers.length);

// Numbers greater than 50
let above50 = [];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 50) above50.push(numbers[i]);
}
console.log(above50);

// Reverse array manually
let reversed = [];
for (let i = numbers.length - 1; i >= 0; i--) {
  reversed.push(numbers[i]);
}
console.log(reversed);


// Question 22: Event Handling Simulation

function handleClick() {
  let input = document.getElementById("username");
  let greeting = document.getElementById("greeting");

  if (input.value.trim() === "") {
    alert("Username cannot be empty");
  } else {
    greeting.textContent = `Welcome, ${input.value}!`;
    input.value = "";
  }
}


// Question 23: Form Validation Function

function validateForm(email, password) {
    if (!email.includes("@")) {
      return "Error: Invalid email";
    }
    if (password.length < 8) {
      return "Error: Password must be at least 8 characters";
    }
    return true;
  }
  
  // Test cases
  console.log(validateForm("test@example.com", "password123"));
  console.log(validateForm("testexample.com", "password123"));
  console.log(validateForm("test@example.com", "pass"));
  
  
  // Question 24: Temperature Converter
  
  function convertTemperature(temp, unit) {
    let result;
  
    if (unit === "C") {
      result = (temp * 9) / 5 + 32;
    } else if (unit === "F") {
      result = ((temp - 32) * 5) / 9;
    } else {
      return "Invalid unit";
    }
  
    return result.toFixed(1);
  }
  
  // Test cases
  console.log(convertTemperature(25, "C"));
  console.log(convertTemperature(77, "F"));
  
  
  // Question 25: Shopping Cart Array Operations
  
  let cart = [];
  
  function addItem(name, price) {
    cart.push({ name, price });
  }
  
  function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
  }
  
  function calculateTotal() {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }
  
  function applyDiscount(percent) {
    let total = calculateTotal();
    return total - (total * percent) / 100;
  }
  
  function listItems() {
    return cart.map(item => item.name);
  }
  
  // Test cases
  addItem("Laptop", 1000);
  addItem("Mouse", 50);
  addItem("Keyboard", 150);
  
  console.log(cart);
  console.log(listItems());
  console.log(calculateTotal());
  console.log(applyDiscount(10));
  
  removeItem("Mouse");
  console.log(cart);
  