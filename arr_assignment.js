 // Declare empty array
  // var studentNames = [];

  // // Add student names
  // studentNames.push("Masood", "Saheer", "Muntizar");

  // // Print on browser
  // document.write("Student Names: " + studentNames);

  // Create an empty array using Array constructor (object notation)
  var studentName = new Array();

  // Add student names into the array using push() method
  studentName.push("Khan");    // adds "Ali" to array
  studentName.push("Ahmed");   // adds "Sara" to array

  
  // Display the array data on browser
  // When array is printed, values are shown separated by commas
  document.write("Student Names: " + studentName);

    // 3. Declare and initialize a strings array
  var fruits = ["Apple", "Banana", "Mango"]; 
  // Array containing only string values

  // 4. Declare and initialize a numbers array
  var numbers = [10, 20, 30, 40]; 
  // Array containing only numbers

  // 5. Declare and initialize a boolean array
  var flags = [true, false, true]; 
  // Array containing true/false values

  // 6. Declare and initialize a mixed array
  var mixed = ["Ali", 25, true, "Student"]; 
  // Array containing different data types (string, number, boolean)

  // Print all arrays on browser
  document.write("Strings Array: " + fruits + "<br>");
  document.write("Numbers Array: " + numbers + "<br>");
  document.write("Boolean Array: " + flags + "<br>");
  document.write("Mixed Array: " + mixed);