import "./styles/style.css"

// Function which takes location and returns weather data

const getLocation = function(location){
    const urlEncodedLocation = encodeURIComponent(location);
    getWeatherData(urlEncodedLocation);
}

const getWeatherData = function(location){
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=hours&elements=datetime,temp,humidity,windspeed,visibility,uvindex`;

    fetch(url)
        .then((response) => {
            if(response.ok){
                return response.json();
            } else {
                throw new Error(response.status);
            }
    })
        .then((data) => {
            const unit = getUnit(url);
            extractData(data, unit);
        })
        .catch((rejected) => {
            return rejected;
        });   
}

const toggleContainer = document.querySelector(`[data-unit-container]`);
toggleContainer.addEventListener('click', (e) => {
  if (e.target.dataset.toggle === "celsius") {
    convertToCelsius();
  } else {
    convertToFahrenheit();
  }
});

const convertToCelsius = function(){
  const weatherInfoElementArray = document.querySelectorAll(`[data-weather-info]`)
  weatherInfoElementArray.forEach(element => {
    const selectedElement = document.querySelector(`[data-weather-info=${element.dataset.weatherInfo}]`);
    const elementValue = selectedElement.textContent;
    const strippedNumber = stripDegreeSymbol(elementValue);
    const celsiusValue = roundValue((strippedNumber -32) / (9/5));
    const meteoroligicalString = generateMeteoroligicalString(element.dataset.weatherInfo, celsiusValue, "metric");
    updateValueOfElement(element.dataset.weatherInfo, meteoroligicalString);
  })
}

const convertToFahrenheit = function(){
  const weatherInfoElementArray = document.querySelectorAll(`[data-weather-info]`)
  weatherInfoElementArray.forEach(element => {
    const selectedElement = document.querySelector(`[data-weather-info=${element.dataset.weatherInfo}]`);
    const elementValue = selectedElement.textContent;
    //const elementValue = "40\u00B0C";
    const strippedNumber = stripDegreeSymbol(elementValue);
    const fahrenheitValue = roundValue((strippedNumber * 9/5) + 32);
    const meteoroligicalString = generateMeteoroligicalString(element.dataset.weatherInfo, fahrenheitValue, "us");
    updateValueOfElement(element.dataset.weatherInfo, meteoroligicalString);
  })
}

const stripDegreeSymbol = function(unstrippedValue){
  const strippedNumber = unstrippedValue.match(/\d+/);
  return strippedNumber[0];
}

const roundValue = function(undroundedValue){
  const roundedValue = Math.round(undroundedValue);
  return roundedValue;
}

const extractData = function(data, unit){
    // For first day in data extract: temp, humidity, windspeed, visibility, uvindex.
    const keywordArray = ["temp", "humidity", "windspeed", "visibility", "uvindex"];
    
    /* 
        Here I could call a function in order to get unit for each keyword, and pass that to updateValueOfElement.
    */ 

    keywordArray.forEach((keyword) => {
        const roundedValue = roundValue(data.days[0][keyword]);
        const string = generateMeteoroligicalString(keyword, roundedValue, unit);
        updateValueOfElement(keyword, string);
    })
}

const generateMeteoroligicalString = function(keyword, keywordValue, unit){
  if(unit === "metric"){
    switch(keyword){
      case "temp":
        return `${keywordValue}\u00B0C`;
      case "humidity":
        return `${keywordValue}%`;
      case "windspeed":
        return `${keywordValue} km/h`;
      case "visibility":
        return `${keywordValue} km`;
      case "uvindex":
        return `${keywordValue} UV`
    }
  } else if(unit === "us"){
      switch(keyword){
        case "temp":
          return `${keywordValue}\u00B0F`;
        case "humidity":
          return `${keywordValue}%`;
        case "windspeed":
          return `${keywordValue} mph`;
        case "visibility":
          return `${keywordValue} miles`;
        case "uvindex":
          return `${keywordValue} UV`;
      }   
    }
}

const updateValueOfElement = function(keyword, weatherValue){
  const temperatureElement = document.querySelector(`[data-weather-info=${keyword}]`);
  temperatureElement.textContent = weatherValue;

}

const getUnit = function(url){
  const regex = /unitGroup=([a-z]+)/gi;
  const found = url.match(regex);
  const unit = found[0].replace("unitGroup=", "");
  return unit;
}

getLocation("Toronto, Ontario");