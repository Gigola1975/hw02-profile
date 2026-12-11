
// profile.js - my profile card

const firstName = "Giorgi";
const city = "Tbilisi";
const profession = "Future Developer";

let age = 51;
let sessionsDone = 1;

const isStudent = true;

// Update changing values
age = 52;
sessionsDone = sessionsDone + 1;

// Print profile card
console.log(`
--- MY PROFILE ---
Name: ${firstName}
Age: ${age}
City: ${city}
Profession: ${profession}
Student: ${isStudent}
Sessions completed: ${sessionsDone}
`);

// Print data types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
