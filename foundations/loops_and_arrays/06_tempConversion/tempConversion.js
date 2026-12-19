const convertToCelsius = function(F) {
  celsius = (F - 32) / 1.8;
  roundedCelsius = parseFloat(celsius.toFixed(1))
  return roundedCelsius;
};

const convertToFahrenheit = function(C) {
  fahrenheit = C * 1.8 + 32;
  roundedFahrenheit = parseFloat(fahrenheit.toFixed(1))
  return roundedFahrenheit;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
