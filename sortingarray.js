// Array to store student scores
var scores = [];

// Ask user how many students
var n = +prompt("Enter number of students");

// Input scores
for (var i = 0; i < n; i++) {
    var score = +prompt("Enter score of student " + (i + 1) + ":");
    scores.push(score);
}

// Before sorting
document.write("Original Scores: " + scores + "<br>");

// Sort in ascending order
scores.sort(function(a, b) {
    return a - b;
});

// After sorting
document.write("Sorted Scores (Ascending): " + scores + "<br>");