function calculateGrade() {

    // Get student name
    let name = document.getElementById("studentName").value;

    // Get student marks
    let math = Number(document.getElementById("math").value);
    let english = Number(document.getElementById("english").value);
    let computer = Number(document.getElementById("computer").value);

    // Check input
    if (name === "" ||
        document.getElementById("math").value === "" ||
        document.getElementById("english").value === "" ||
        document.getElementById("computer").value === "") {

        alert("Please fill in all fields!");
        return;
    }

    // Validate marks
    if (math < 0 || math > 100 ||
        english < 0 || english > 100 ||
        computer < 0 || computer > 100) {

        alert("Marks must be between 0 and 100!");
        return;
    }

    // Calculate total and average
    let total = math + english + computer;
    let average = total / 3;

    // Determine grade
    let grade;

    if (average >= 70) {
        grade = "A";
    } else if (average >= 60) {
        grade = "B";
    } else if (average >= 50) {
        grade = "C";
    } else if (average >= 40) {
        grade = "D";
    } else {
        grade = "Fail";
    }

    // Display individual results
document.getElementById("result").innerHTML =
    "Student: " + name +
    "<br>Total Marks: " + total +
    "<br>Average: " + average.toFixed(2) +
    "<br>Grade: " + grade;

// Add student to results table
let table = document.getElementById("resultsTable");

let row = table.insertRow();

row.insertCell(0).textContent = name;
row.insertCell(1).textContent = total;
row.insertCell(2).textContent = average.toFixed(2);
row.insertCell(3).textContent = grade;
let actionCell = row.insertCell(4);

let deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";

deleteButton.onclick = function() {
    row.remove();
};