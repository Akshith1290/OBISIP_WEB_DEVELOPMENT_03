function convertTemp() {
  const temp = parseFloat(document.getElementById("tempInput").value);
  const unit = document.getElementById("unitSelect").value;
  const resultField = document.getElementById("result");

  if (isNaN(temp)) {
    resultField.value = "Enter a valid number";
    return;
  }

  let result = 0;
  let convertedUnit = "";

  if (unit === "fahrenheit") {
    result = (temp - 32) * 5 / 9;
    convertedUnit = "°C";
  } else if (unit === "celsius") {
    result = (temp * 9 / 5) + 32;
    convertedUnit = "°F";
  } else if (unit === "kelvin") {
    result = temp - 273.15;
    convertedUnit = "°C";
  }

  resultField.value = result.toFixed(4) + " " + convertedUnit;
}
