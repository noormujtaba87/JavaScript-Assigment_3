// JavaScript Assignment #3 – Operators & Expressions

// ==========================================
// Step 2: Arithmetic Operators
// ==========================================
let a = 20;
let b = 6;

console.log("--- Arithmetic Operators ---");
console.log("Addition (a + b):", a + b); // Adds two numbers
console.log("Subtraction (a - b):", a - b); // Subtracts b from a
console.log("Multiplication (a * b):", a * b); // Multiplies two numbers
console.log("Division (a / b):", a / b); // Divides a by b
console.log("Modulus (a % b):", a % b); // Gives remainder after division

// ==========================================
// Step 3: Assignment Operators
// ==========================================
let num = 10;
console.log("\n--- Assignment Operators ---");
console.log("Initial value:", num);

num += 5; // Same as: num = num + 5
console.log("After += 5:", num);

num -= 3; // Same as: num = num - 3
console.log("After -= 3:", num);

num *= 2; // Same as: num = num * 2
console.log("After *= 2:", num);

num /= 4; // Same as: num = num / 4
console.log("After /= 4:", num);

// ==========================================
// Step 4: Comparison Operators
// ==========================================
let x = 15;
let y = 10;

console.log("\n--- Comparison Operators ---");
console.log("x == y:", x == y); // Equal to (value only)
console.log("x === y:", x === y); // Strict equal to (value and type)
console.log("x != y:", x != y); // Not equal to
console.log("x > y:", x > y); // Greater than
console.log("x < y:", x < y); // Less than
console.log("x >= y:", x >= y); // Greater than or equal to
console.log("x <= y:", x <= y); // Less than or equal to

// ==========================================
// Step 5: Expressions
// ==========================================
console.log("\n--- Expressions ---");
let price = 1500;
let quantity = 3;
let totalPrice = price * quantity;
console.log("Total Price (price * quantity):", totalPrice);

let marks1 = 80;
let marks2 = 75;
let marks3 = 90;
let finalScore = marks1 + marks2 + marks3;
console.log("Final Score:", finalScore);

// ==========================================
// Step 6: Practice Task (== vs ===)
// ==========================================
console.log("\n--- Practice Task: == vs === ---");
let strNum = "10"; // String
let realNum = 10; // Number

console.log('"10" == 10 :', strNum == realNum); // true (only compares values, ignores data type)
console.log('"10" === 10 :', strNum === realNum); // false (compares both value AND data type)

// Understanding:
// Double equals (==) performs type conversion before comparing, so "10" == 10 is true.
// Triple equals (===) checks strict equality without type conversion, so "10" === 10 is false.
