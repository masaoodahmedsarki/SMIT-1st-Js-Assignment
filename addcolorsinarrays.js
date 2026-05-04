// Initialize array with colors
var colors = ["Red", "Green", "Blue", "Yellow"];

// Display original array
document.write("<h3>Original Colors:</h3>");
document.write(colors + "<br><br>");


// ===== a. Add color at beginning =====
var addStart = prompt("Enter a color to add at the beginning:");
colors.unshift(addStart);

document.write("<h3>After Adding Color at Start:</h3>");
document.write(colors + "<br><br>");


// ===== b. Add color at end =====
var addEnd = prompt("Enter a color to add at the end:");
colors.push(addEnd);

document.write("<h3>After Adding Color at End:</h3>");
document.write(colors + "<br><br>");


// ===== c. Add two more colors at beginning =====
colors.unshift("Pink", "Orange");

document.write("<h3>After Adding 2 Colors at Beginning:</h3>");
document.write(colors + "<br><br>");


// ===== d. Delete first color =====
colors.shift();

document.write("<h3>After Deleting First Color:</h3>");
document.write(colors + "<br><br>");


// ===== e. Delete last color =====
colors.pop();

document.write("<h3>After Deleting Last Color:</h3>");
document.write(colors + "<br><br>");


// ===== f. Add color at specific index =====
var indexAdd = +prompt("At which index do you want to add a color?");
var colorName = prompt("Enter color name to add:");

colors.splice(indexAdd, 0, colorName);

document.write("<h3>After Adding Color at Specific Index:</h3>");
document.write(colors + "<br><br>");


// ===== g. Delete color(s) from specific index =====
var indexDel = +prompt("At which index do you want to delete color(s)?");
var delCount = +prompt("How many colors do you want to delete?");

colors.splice(indexDel, delCount);

document.write("<h3>After Deleting Color(s) from Specific Index:</h3>");
document.write(colors + "<br><br>");