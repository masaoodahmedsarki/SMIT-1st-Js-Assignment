  // Declare and initialize array with education qualifications
  var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

  // Display heading
  document.write("<h2>Qualifications:</h2>");

  // Loop through array to show each qualification with numbering
  for (var i = 0; i < qualifications.length; i++) {
    document.write((i +1) + ") " + qualifications[i] + "<br>");
  }