
let day =  document.getElementById("day");
let month =  document.getElementById("month");
let year =  document.getElementById("year");


// // Get the values from the input fields
// let birthDay = parseInt(day.value, 10);
// let birthMonth = parseInt(month.value, 10) - 1; // Months start from 0 in JavaScript
// let birthYear = parseInt(year.value, 10);

// // Create a Date object for the birth date
// let birthDate = new Date(birthYear, birthMonth, birthDay);

// // Create a Date object for today's date
// let today = new Date();

let birthDate = new Date(
    year.value,
    month.value - 1,
    day.value
);

let today = new Date();

// Calculate the age
let ageYears = today.getFullYear() - birthDate.getFullYear();
let ageMonths = today.getMonth() - birthDate.getMonth();
let ageDays = today.getDate() - birthDate.getDate();