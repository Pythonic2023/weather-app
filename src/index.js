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
            console.log(data)
            return data;
        })
        .catch((rejected) => {
            console.error(rejected);
            return rejected;
        });   
}

//getLocation("Toronto, Ontario");

const extractData = function(data){
    // For first day in data extract: temp, humidity, windspeed, visibility, uvindex.
    const keywordArray = ["temp", "humidity", "windspeed", "visibility", "uvindex"];
    keywordArray.forEach((keyword) => {
        console.log(`${keyword} ${data.days[0][keyword]}`);
        updateValueOfElement(keyword, data.days[0][keyword]);
    })
}

const updateValueOfElement = function(keyword, weatherValue){
  const temperatureElement = document.querySelector(`[data-weather-info=${keyword}]`);
  temperatureElement.textContent = weatherValue;
}


const getUnitGroup = function(){
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&include=hours&elements=datetime,temp,humidity,windspeed,visibility,uvindex`;
  const re = /unitGroup=([a-z]+)/gi;
  const found = url.match(re);
  console.log(found);
}

getUnitGroup();