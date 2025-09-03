let evanAge = 19;
let evanName = 'Evan';
let evanHeight = 172.72; //This is in CM

// Logging the datatypes of my declared variables to the console.
console.log(typeof(evanAge));
console.log(typeof(evanName));
console.log(typeof(evanHeight));

// This is arithmetic
console.log(`This is the age of Evan's siblings!Natalie: ${evanAge - 3} Eli: ${evanAge - 5}`) //Sister was born 3 years after me, and brother 5 years.

// Logical operator
if (evanAge >= 18){
    console.log("Evan can vote!")
} else {
    console.log("Evan cannot vote.")
}

// Conditional Operator
var evanHeightinInches;

//Converts my CM measurement to Inches.
evanHeight >= 1 ? evanHeightinInches = evanHeight * 0.3937008: console.log("There seems to be an issue in the current measurement of Evan's height.");

// To fixed limits the amount of numbers after my decimal. 
console.log(evanHeightinInches.toFixed(2) +' Inches')

// Here may be a time when you want to put a number to a string. 
// I convert my height in inches and age to a string.
var evanInfo = evanName + ' ' +String(evanHeightinInches.toFixed(2)) + ' ' +String(evanAge);
console.log(evanInfo);