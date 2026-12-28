import "./styles/style.css"
import { metricToUs, usToMetric } from "./conversion.js"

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
    convertValues("metric");
  } else {
    convertValues("us");
  }
});

const convertValues = function(unit){
  const weatherInfoElementArray = document.querySelectorAll(`[data-weather-info]`)
  weatherInfoElementArray.forEach(element => {
    const selectedElement = document.querySelector(`[data-weather-info=${element.dataset.weatherInfo}]`);
    const elementValue = selectedElement.textContent;
    const strippedNumber = stripDegreeSymbol(elementValue);
    
    let conversionValue;
    
    if(unit === "us"){
      conversionValue = roundValue(metricToUs(element.dataset.weatherInfo, strippedNumber));
    } else {
      conversionValue = roundValue(usToMetric(element.dataset.weatherInfo, strippedNumber));
    }

    const meteoroligicalString = generateMeteoroligicalString(element.dataset.weatherInfo, conversionValue, unit);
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