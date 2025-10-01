function displayCurrentDateTime() {
  var currentDate = new Date();
  document.write(currentDate.toString());
}
displayCurrentDateTime();

function greetUser(firstName, lastName) {
  var fullName = firstName + " " + lastName;
  console.log("Hello, " + fullName + "!");
 
}
greetUser("Ahmed", "Raza");


function addNumbers() {
  var num1 = prompt("Enter the first number:");
  var num2 = prompt("Enter the second number:");

  var number1 = parseFloat(num1);
  var number2 = parseFloat(num2);

  if (isNaN(number1) || isNaN(number2)) {
    return "Invalid input. Please enter valid numbers.";
  }

  var sum = number1 + number2;

  return sum;
}
var result = addNumbers();
alert("The sum is: " + result);


function calculator(num1, num2, operator) {
  var result; 

  if (operator === '+') {
    result = num1 + num2;
  } else if (operator === '-') {
    result = num1 - num2;
  } else if (operator === '*') {
    result = num1 * num2;
  } else if (operator === '/') {
    if (num2 !== 0) { 
      result = num1 / num2;
    } else {
      result = "Error: Division by zero";
    }
  } else {
    result = "Error: Invalid operator";
  }
  document.write("The result is: " + result); 
  return result;
}
calculator(10, 5, '+'); 
document.write("<br>"); 
calculator(20, 4, '-'); // Subtracts 4 from 20
document.write("<br>");
calculator(7, 3, '*');  // Multiplies 7 and 3
document.write("<br>");
calculator(15, 3, '/'); // Divides 15 by 3
document.write("<br>");
calculator(10, 0, '/'); // Demonstrates division by zero error
document.write("<br>");
calculator(8, 2, '%');  // Demonstrates invalid operator error


function square(number) {
  return number * number;
}


function calculateFactorial(num) {
  var result = 1;
  var i = 1;
  while (i <= num) {
    result = result * i;
    i++;
  }
  return result;
}
var number = 5;
var factorialResult = calculateFactorial(number);
console.log("The factorial of " + number + " is: " + factorialResult); 



function displayCounting(startNum, endNum) {
  for (var i = startNum; i <= endNum; i++) {
    document.write(i + "<br>");
  }
}
displayCounting(1, 5); 



function calculateHypotenuse(base, perpendicular) {
  function calculateSquare(num) {
    return num * num;
  }

  var baseSquared = calculateSquare(base);
  var perpendicularSquared = calculateSquare(perpendicular);

  var hypotenuseSquared = baseSquared + perpendicularSquared;

  var hypotenuse = Math.sqrt(hypotenuseSquared);

  return hypotenuse;
}


function calculateAreaByValue(width, height) {
    var area = width * height;
    return area;
}
function calculateAreaByVariable(width, height) {
    var area = width * height;
    return area;
}


function isPalindrome(str) {
  var cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
}
function isPalindrome(str) {
  var cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  var reversedStr = cleanedStr.split('').reverse().join('');
}
function isPalindrome(str) {
  var cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  var reversedStr = cleanedStr.split('').reverse().join('');
  return cleanedStr === reversedStr;
}


function capitalizeFirstLetterOfEachWord(str) {
  var words = str.split(' ');
}
function capitalizeFirstLetterOfEachWord(str) {
  var words = str.split(' ');
  var i;

  for (i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
}
function capitalizeFirstLetterOfEachWord(str) {
  var words = str.split(' ');
  var i;

  for (i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return words.join(' ');
}



function findLongestWord(str) {
  var words = str.split(' ');
}
function findLongestWord(str) {
  var words = str.split(' ');
  var maxLength = 0;
  var longestWord = '';
}
function findLongestWord(str) {
  var words = str.split(' ');
  var maxLength = 0;
  var longestWord = '';

  for (var i = 0; i < words.length; i++) {
    if (words[i].length > maxLength) {
      maxLength = words[i].length;
      longestWord = words[i];
    }
  }
}
function findLongestWord(str) {
  var words = str.split(' ');
  var maxLength = 0;
  var longestWord = '';

  for (var i = 0; i < words.length; i++) {
    if (words[i].length > maxLength) {
      maxLength = words[i].length;
      longestWord = words[i];
    }
  }
  return longestWord;
}



function countOccurrences(str, char) {
  var count = 0;
}
function countOccurrences(str, char) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
  }
  return count;
}
function countOccurrences(str, char) {
  var count = 0;
  var lowerChar = char.toLowerCase(); // Convert target character to lowercase once
  for (var i = 0; i < str.length; i++) {
    if (str[i].toLowerCase() === lowerChar) {
      count++;
    }
  }
  return count;
}



function calcCircumference(radius) {
  var circumference = 2 * Math.PI * radius;
  console.log("The circumference is " + circumference);
}
function calcArea(radius) {
  var area = Math.PI * radius * radius; // or Math.PI * Math.pow(radius, 2);
  console.log("The area is " + area);
}
// Example usage:
var sampleRadius = 5;
calcCircumference(sampleRadius);
calcArea(sampleRadius);



function power(a, b) {
  // Using Math.pow to calculate a raised to the power of b
  return Math.pow(a, b);
}
// Example usage:
console.log("2 raised to the power of 3:", power(2, 3)); // Expected output: 8
console.log("5 raised to the power of 0:", power(5, 0)); // Expected output: 1
console.log("10 raised to the power of 2:", power(10, 2)); // Expected output: 100



function isLeapYear(year) {
    // A year is a leap year if it is divisible by 4
    // AND (it is NOT divisible by 100 OR it IS divisible by 400)
    var condition1 = (year % 4 === 0);
    var condition2 = (year % 100 !== 0);
    var condition3 = (year % 400 === 0);

    // Combine the conditions
    var isLeap = condition1 && (condition2 || condition3);

    return isLeap;
}



function calculateS(a, b, c) {
    return (a + b + c) / 2;
}
function calculateArea(s, a, b, c) {
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}
// Example usage with sides a=3, b=4, c=5 (a right-angled triangle)
var sideA = 3;
var sideB = 4;
var sideC = 5;

var semiPerimeter = calculateS(sideA, sideB, sideC);
var area = calculateArea(semiPerimeter, sideA, sideB, sideC);

console.log("The semi-perimeter S is: " + semiPerimeter);
console.log("The area of the triangle is: " + area);



function calculateAverage(mark1, mark2, mark3) {
    return (mark1 + mark2 + mark3) / 3;
}
function calculatePercentage(average) {
    return (average / 100) * 100; }
function mainFunction(s1, s2, s3) {
    var avg;
    var percent;

    avg = calculateAverage(s1, s2, s3);
    percent = calculatePercentage(avg);

    console.log("Average Marks: " + avg);
    console.log("Percentage: " + percent + "%");
}
// Example usage:
mainFunction(85, 90, 78);



function customIndexOf(mainString, searchChar) {
  for (var i = 0; i < mainString.length; i++) {
    // ...
  }
}
function customIndexOf(mainString, searchChar) {
  for (var i = 0; i < mainString.length; i++) {
    if (mainString[i] === searchChar) {
      return i;
    }
  }
  
}
function customIndexOf(mainString, searchChar) {
  for (var i = 0; i < mainString.length; i++) {
    if (mainString[i] === searchChar) {
      return i;
    }
  }
  return -1; // Character not found
}


function deleteVowels(sentence) {
    var result = "";
    var vowels = "aeiouAEIOU";
    // ... rest of the code
}
function deleteVowels(sentence) {
    var result = "";
    var vowels = "aeiouAEIOU";
    for (var i = 0; i < sentence.length; i++) {
        var char = sentence[i];
        if (vowels.indexOf(char) === -1) {
            result += char;
        }
    }
    return result;
}



function countSuccessiveVowels(text) {
  var count = 0;
  var vowels = "aeiouAEIOU";
  var lowerText = text.toLowerCase(); 
}
function countSuccessiveVowels(text) {
  var count = 0;
  var vowels = "aeiouAEIOU";
  var lowerText = text.toLowerCase(); 

  for (var i = 0; i < lowerText.length - 1; i++) {
    var currentChar = lowerText[i];
    var nextChar = lowerText[i + 1];

  }
  return count;
}
function countSuccessiveVowels(text) {
  var count = 0;
  var vowels = "aeiouAEIOU";
  var lowerText = text.toLowerCase(); 

  for (var i = 0; i < lowerText.length - 1; i++) {
    var currentChar = lowerText[i];
    var nextChar = lowerText[i + 1];

    if (vowels.includes(currentChar)) { // Check if current character is a vowel
      switch (nextChar) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
          count++;
          break;
      }
    }
  }
  return count;
}


function convertToMeters(km) {
    var meters = km * 1000;
    return meters;
}

function convertToFeet(km) {
    var meters = km * 1000;
    var feet = meters * 3.28084; // 1 meter = 3.28084 feet
    return feet;
}

function convertToInches(km) {
    var meters = km * 1000;
    var inches = meters * 39.3701; // 1 meter = 39.3701 inches
    return inches;
}

function convertToCentimeters(km) {
    var centimeters = km * 100000; // 1 km = 100,000 cm
    return centimeters;
}
// Simulate input (e.g., from a prompt or form)
var distanceInKm = 5; // Example distance in kilometers

console.log("Distance in Kilometers: " + distanceInKm + " km");
console.log("Distance in Meters: " + convertToMeters(distanceInKm) + " m");
console.log("Distance in Feet: " + convertToFeet(distanceInKm) + " ft");
console.log("Distance in Inches: " + convertToInches(distanceInKm) + " in");
console.log("Distance in Centimeters: " + convertToCentimeters(distanceInKm) + " cm");



function calculateOvertime(hoursWorked) {
    var overtimeRate = 12.00;
    var regularHours = 40;
    var overtimeHours;
    var overtimePay = 0;

    if (hoursWorked > regularHours) {
        overtimeHours = hoursWorked - regularHours;
        overtimePay = overtimeHours * overtimeRate;
    }

    return overtimePay;
}

var employee1Hours = 45;
var employee2Hours = 38;

var employee1OvertimePay = calculateOvertime(employee1Hours);
var employee2OvertimePay = calculateOvertime(employee2Hours);

console.log("Overtime pay for employee 1 (45 hours): Rs. " + employee1OvertimePay);
console.log("Overtime pay for employee 2 (38 hours): Rs. " + employee2OvertimePay);



var amountInHundreds = prompt("Enter amount to withdraw in hundreds:");

var totalAmount = parseInt(amountInHundreds) * 100;

var hundredNotes = Math.floor(totalAmount / 100);

var remainingAmount = totalAmount % 100;

var fiftyNotes = Math.floor(remainingAmount / 50);

remainingAmount = remainingAmount % 50;

var tenNotes = Math.floor(remainingAmount / 10);

console.log("You will have " + hundredNotes + " hundred notes, " + fiftyNotes + " fifty notes, and " + tenNotes + " ten notes.");
alert("You will have " + hundredNotes + " hundred notes, " + fiftyNotes + " fifty notes, and " + tenNotes + " ten notes.");



