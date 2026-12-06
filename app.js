
// BMI Calculator
// For Weight And Age

let weight = +prompt("Enter your weight:");
let age = +prompt("Enter your age:");

if ((weight >= 75 && weight <= 80) && (age >= 18 && age <= 50)) {
    alert("Your Are Healthy");
}
else if ((weight >= 81 && age <= 30)) {
    alert("Your Not Healthy");
}
else if ((weight < 80 && age < 18)) {
    alert("You Are Great");
}
else if (weight > 80 && age > 30) {
    alert("Please Take Care Of Your Health");
}
else {
    alert("Error! Please write Again Properly");
}