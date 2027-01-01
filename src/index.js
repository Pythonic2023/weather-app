import "./styles/style.css"
import { metricToUs, usToMetric } from "./conversion.js"
import { getLocalStorage, addLocalStorage } from "./localstorage.js";

const locationForm = document.querySelector(`[data-location="form"]`);
locationForm.addEventListener("submit", (event) => {
  event.preventDefault()
  const location = document.querySelector(`[data-location="input"]`).value;
  getLocation(location);
})


const getLocation = function(location){
    const urlEncodedLocation = encodeURIComponent(location);
    checkUnitKey(urlEncodedLocation);
}

const checkUnitKey = function(location){
      if(getLocalStorage("unitKey") === null){
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?include=hours&elements=datetime,temp,humidity,windspeed,visibility,uvindex`;
      getWeatherData(url);
    } else {
      const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${getLocalStorage("unitKey")}&include=hours&elements=datetime,temp,humidity,windspeed,visibility,uvindex`;
      getWeatherData(url);
    }
}

const getWeatherData = function(url){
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
            console.log(data)

            extractData(data, unit);
        })
        .catch((rejected) => {
          console.log(rejected)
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

(function populateLocalStorageUnit(){
  if(!getLocalStorage("unitKey")) addLocalStorage("us");
})();

const convertValues = function(unit){
  const weatherInfoElementArray = document.querySelectorAll(`[data-weather-info]`)
  weatherInfoElementArray.forEach(element => {
    const selectedElement = document.querySelector(`[data-weather-info=${element.dataset.weatherInfo}]`);
    if(selectedElement.dataset.weatherInfo === "location") return;
    const elementValue = selectedElement.textContent;
    const strippedNumber = stripDegreeSymbol(elementValue);
    
    let conversionValue;
    let unitKey = getLocalStorage("unitKey");
    console.log(unitKey)

    if(unitKey != null){
      if(unit === "us" && unitKey !== "us"){
        conversionValue = roundValue(metricToUs(element.dataset.weatherInfo, strippedNumber));
      } else if(unit === "metric" && unitKey !== "metric"){
        conversionValue = roundValue(usToMetric(element.dataset.weatherInfo, strippedNumber));
      } else {
        return;
      }
    }

    const meteoroligicalString = generateMeteoroligicalString(element.dataset.weatherInfo, conversionValue, unit);
    updateValueOfElement(element.dataset.weatherInfo, meteoroligicalString);
  })
  addLocalStorage(unit)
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
    const keywordArray = 
      [
        "temp",
        "humidity",
        "windspeed",
        "visibility", 
        "uvindex", 
        "location",
        "time",
      ];
    
    keywordArray.forEach((keyword) => {
      if(keyword !== "location" && keyword !== "time"){
        const roundedValue = roundValue(data.days[0][keyword]);
        const string = generateMeteoroligicalString(keyword, roundedValue, unit);
        updateValueOfElement(keyword, string);
      } else if(keyword === "location"){
        updateValueOfElement(keyword, data.address);
      } else if(keyword === "time"){
        let hourIncrement = 1;
        document.querySelectorAll(`[data-weather-info=${keyword}]`).forEach((element) => {
          const hourNow = new Date().getHours();
          let nextHour = hourNow + hourIncrement;
          var suffix = nextHour >= 12 ? "PM":"AM"; 
          let hour = ((nextHour + 11) % 12 + 1) + suffix;
          element.textContent = hour;
          element.nextElementSibling.textContent = generateMeteoroligicalString("temp", roundValue(data.days[0].hours[nextHour].temp), unit);
          hourIncrement++;
          console.log(data.days[0].hours.length)
        });
      }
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
    if(found !== null){
      const unit = found[0].replace("unitGroup=", "");
      return unit;
    } else {
      return "us"
    }
}
}

//getLocation("Toronto, Ontario");
