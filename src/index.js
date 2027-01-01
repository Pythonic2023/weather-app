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

//getLocation("Toronto, Ontario");

const object = {
    "queryCost": 1,
    "latitude": 43.6487,
    "longitude": -79.3855,
    "resolvedAddress": "Toronto, ON, Canada",
    "address": "Toronto, Ontario",
    "timezone": "America/Toronto",
    "tzoffset": -5,
    "days": [
        {
            "datetime": "2027-01-01",
            "temp": 36.8,
            "humidity": 82.6,
            "windspeed": 11.3,
            "visibility": 8.5,
            "uvindex": 2,
            "hours": [
                {
                    "datetime": "00:00:00",
                    "temp": 37.2,
                    "humidity": 77.62,
                    "windspeed": 11.3,
                    "visibility": 8.7,
                    "uvindex": 0
                },
                {
                    "datetime": "01:00:00",
                    "temp": 37.5,
                    "humidity": 76.63,
                    "windspeed": 6.9,
                    "visibility": 8.7,
                    "uvindex": 0
                },
                {
                    "datetime": "02:00:00",
                    "temp": 37.2,
                    "humidity": 75.02,
                    "windspeed": 6.9,
                    "visibility": 8.7,
                    "uvindex": 0
                },
                {
                    "datetime": "03:00:00",
                    "temp": 36.3,
                    "humidity": 83.34,
                    "windspeed": 2.3,
                    "visibility": 8.7,
                    "uvindex": 0
                },
                {
                    "datetime": "04:00:00",
                    "temp": 37.7,
                    "humidity": 78.97,
                    "windspeed": 0.1,
                    "visibility": 8.7,
                    "uvindex": 0
                },
                {
                    "datetime": "05:00:00",
                    "temp": 39.1,
                    "humidity": 74.84,
                    "windspeed": 9.1,
                    "visibility": 8.7,
                    "uvindex": 0
                },
                {
                    "datetime": "06:00:00",
                    "temp": 38.5,
                    "humidity": 72.62,
                    "windspeed": 10.2,
                    "visibility": 8.7,
                    "uvindex": 0
                },
                {
                    "datetime": "07:00:00",
                    "temp": 35.3,
                    "humidity": 82.01,
                    "windspeed": 6.7,
                    "visibility": 12,
                    "uvindex": 0
                },
                {
                    "datetime": "08:00:00",
                    "temp": 35.4,
                    "humidity": 81.07,
                    "windspeed": 7,
                    "visibility": 12.2,
                    "uvindex": 0
                },
                {
                    "datetime": "09:00:00",
                    "temp": 36.1,
                    "humidity": 80,
                    "windspeed": 7.4,
                    "visibility": 12,
                    "uvindex": 1
                },
                {
                    "datetime": "10:00:00",
                    "temp": 37.6,
                    "humidity": 78.52,
                    "windspeed": 8,
                    "visibility": 11.9,
                    "uvindex": 1
                },
                {
                    "datetime": "11:00:00",
                    "temp": 38.2,
                    "humidity": 77.11,
                    "windspeed": 8.6,
                    "visibility": 11.9,
                    "uvindex": 2
                },
                {
                    "datetime": "12:00:00",
                    "temp": 38.7,
                    "humidity": 75.75,
                    "windspeed": 8.8,
                    "visibility": 12,
                    "uvindex": 2
                },
                {
                    "datetime": "13:00:00",
                    "temp": 39.2,
                    "humidity": 74.96,
                    "windspeed": 8,
                    "visibility": 12.2,
                    "uvindex": 2
                },
                {
                    "datetime": "14:00:00",
                    "temp": 38.8,
                    "humidity": 76,
                    "windspeed": 6.8,
                    "visibility": 12.4,
                    "uvindex": 1
                },
                {
                    "datetime": "15:00:00",
                    "temp": 38.2,
                    "humidity": 79.54,
                    "windspeed": 5.7,
                    "visibility": 11.2,
                    "uvindex": 1
                },
                {
                    "datetime": "16:00:00",
                    "temp": 36.7,
                    "humidity": 84.8,
                    "windspeed": 4.6,
                    "visibility": 8.3,
                    "uvindex": 0
                },
                {
                    "datetime": "17:00:00",
                    "temp": 35.9,
                    "humidity": 89.17,
                    "windspeed": 4,
                    "visibility": 5.3,
                    "uvindex": 0
                },
                {
                    "datetime": "18:00:00",
                    "temp": 35.6,
                    "humidity": 91.7,
                    "windspeed": 4.1,
                    "visibility": 3.7,
                    "uvindex": 0
                },
                {
                    "datetime": "19:00:00",
                    "temp": 35.2,
                    "humidity": 93.46,
                    "windspeed": 4.6,
                    "visibility": 3.6,
                    "uvindex": 0
                },
                {
                    "datetime": "20:00:00",
                    "temp": 35.1,
                    "humidity": 94.74,
                    "windspeed": 5.3,
                    "visibility": 3.9,
                    "uvindex": 0
                },
                {
                    "datetime": "21:00:00",
                    "temp": 34.9,
                    "humidity": 95.23,
                    "windspeed": 6.1,
                    "visibility": 3.9,
                    "uvindex": 0
                },
                {
                    "datetime": "22:00:00",
                    "temp": 34.8,
                    "humidity": 94.87,
                    "windspeed": 6.8,
                    "visibility": 3.9,
                    "uvindex": 0
                },
                {
                    "datetime": "23:00:00",
                    "temp": 34.7,
                    "humidity": 93.98,
                    "windspeed": 7.6,
                    "visibility": 3.7,
                    "uvindex": 0
                }
            ]
        },
           ]
}

extractData(object, "us");

