var studentNames = [];
var studentScores = [];

var totalMarks = 500;

// ===== Step 1: Take Student Names =====
for (var i = 0; i < 3; i++) {
    var name = prompt("Enter Student Name " + (i + 1));
    studentNames.push(name);
}

// ===== Step 2: Take Student Scores =====
for (var i = 0; i < 3; i++) {

    var score = +prompt("Enter Score of " + studentNames[i] + " (out of 500)");

    // Validation
    if (isNaN(score) || score < 0 || score > 500) {
        alert("Please enter valid marks (0 - 500) for " + studentNames[i]);
        i--; // repeat same student
    } else {
        studentScores.push(score);
    }
}

// ===== Step 3: Display Result =====
document.write("<h2>Student Result Sheet</h2>");

document.write("<table border='1' cellpadding='10'>");

document.write("<tr>");
document.write("<th>Student Name</th>");
document.write("<th>Score</th>");
document.write("<th>Percentage</th>");
document.write("</tr>");

// Loop for output
for (var i = 0; i < 3; i++) {

    var percentage = (studentScores[i] / totalMarks) * 100;

    document.write("<tr>");
    document.write("<td>" + studentNames[i] + "</td>");
    document.write("<td>" + studentScores[i] + "</td>");
    document.write("<td>" + percentage.toFixed(2) + "%</td>");
    document.write("</tr>");
}

document.write("</table>");
