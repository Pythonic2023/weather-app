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
            console.log(data);
            const unit = getUnit(url);
            extractData(data, unit);
        })
        .catch((rejected) => {
            return rejected;
        });   
}

const myObject = {
  "queryCost": 1,
  "latitude": 43.6487,
  "longitude": -79.3855,
  "resolvedAddress": "Toronto, ON, Canada",
  "address": "Toronto, Ontario",
  "timezone": "America/Toronto",
  "tzoffset": -5,
  "days": [
    {
      "datetime": "2026-12-23",
      "temp": 8.3,
      "humidity": 80.2,
      "windspeed": 27.5,
      "visibility": 11.4,
      "uvindex": 2,
      "hours": [
        {
          "datetime": "00:00:00",
          "temp": 7.2,
          "humidity": 69.8,
          "windspeed": 18.2,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "01:00:00",
          "temp": 7.1,
          "humidity": 70.69,
          "windspeed": 16.4,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "02:00:00",
          "temp": 6.3,
          "humidity": 73.81,
          "windspeed": 16.4,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "03:00:00",
          "temp": 6.7,
          "humidity": 72.98,
          "windspeed": 18.2,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "04:00:00",
          "temp": 6.7,
          "humidity": 72.05,
          "windspeed": 18.3,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "05:00:00",
          "temp": 6.8,
          "humidity": 71.46,
          "windspeed": 20.4,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "06:00:00",
          "temp": 6.6,
          "humidity": 72.63,
          "windspeed": 16.5,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "07:00:00",
          "temp": 6.7,
          "humidity": 71.43,
          "windspeed": 18.3,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "08:00:00",
          "temp": 6,
          "humidity": 75.3,
          "windspeed": 20.4,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "09:00:00",
          "temp": 6.7,
          "humidity": 70.24,
          "windspeed": 18.3,
          "visibility": 14,
          "uvindex": 0
        },
        {
          "datetime": "10:00:00",
          "temp": 7.6,
          "humidity": 65.87,
          "windspeed": 22.2,
          "visibility": 14,
          "uvindex": 1
        },
        {
          "datetime": "11:00:00",
          "temp": 7.8,
          "humidity": 62.39,
          "windspeed": 27.5,
          "visibility": 14,
          "uvindex": 1
        },
        {
          "datetime": "12:00:00",
          "temp": 8.6,
          "humidity": 72.63,
          "windspeed": 15.5,
          "visibility": 19.8,
          "uvindex": 2
        },
        {
          "datetime": "13:00:00",
          "temp": 8.6,
          "humidity": 77.22,
          "windspeed": 16.3,
          "visibility": 15.1,
          "uvindex": 1
        },
        {
          "datetime": "14:00:00",
          "temp": 8.6,
          "humidity": 83.63,
          "windspeed": 16,
          "visibility": 8.1,
          "uvindex": 0
        },
        {
          "datetime": "15:00:00",
          "temp": 9,
          "humidity": 88.97,
          "windspeed": 16,
          "visibility": 4.6,
          "uvindex": 0
        },
        {
          "datetime": "16:00:00",
          "temp": 9.1,
          "humidity": 92.06,
          "windspeed": 17.4,
          "visibility": 5.4,
          "uvindex": 0
        },
        {
          "datetime": "17:00:00",
          "temp": 9.4,
          "humidity": 93.47,
          "windspeed": 18.9,
          "visibility": 7.2,
          "uvindex": 0
        },
        {
          "datetime": "18:00:00",
          "temp": 9.8,
          "humidity": 94.3,
          "windspeed": 19.5,
          "visibility": 7.8,
          "uvindex": 0
        },
        {
          "datetime": "19:00:00",
          "temp": 9.9,
          "humidity": 95.18,
          "windspeed": 19.2,
          "visibility": 7.6,
          "uvindex": 0
        },
        {
          "datetime": "20:00:00",
          "temp": 10.1,
          "humidity": 95.51,
          "windspeed": 19.4,
          "visibility": 6.6,
          "uvindex": 0
        },
        {
          "datetime": "21:00:00",
          "temp": 10.4,
          "humidity": 95.02,
          "windspeed": 20.3,
          "visibility": 6.1,
          "uvindex": 0
        },
        {
          "datetime": "22:00:00",
          "temp": 10.9,
          "humidity": 94.07,
          "windspeed": 20.9,
          "visibility": 7.7,
          "uvindex": 0
        },
        {
          "datetime": "23:00:00",
          "temp": 11.5,
          "humidity": 93.22,
          "windspeed": 21,
          "visibility": 10,
          "uvindex": 0
        }
      ]
    },
    {
      "datetime": "2026-12-24",
      "temp": 6.7,
      "humidity": 75.9,
      "windspeed": 34.9,
      "visibility": 16.5,
      "uvindex": 2,
      "hours": [
        {
          "datetime": "00:00:00",
          "temp": 11.8,
          "humidity": 93.08,
          "windspeed": 20.7,
          "visibility": 11.1,
          "uvindex": 0
        },
        {
          "datetime": "01:00:00",
          "temp": 11.7,
          "humidity": 93.61,
          "windspeed": 20.8,
          "visibility": 11.1,
          "uvindex": 0
        },
        {
          "datetime": "02:00:00",
          "temp": 11.8,
          "humidity": 93.77,
          "windspeed": 21.7,
          "visibility": 11.3,
          "uvindex": 0
        },
        {
          "datetime": "03:00:00",
          "temp": 12.2,
          "humidity": 93.27,
          "windspeed": 22.8,
          "visibility": 12.1,
          "uvindex": 0
        },
        {
          "datetime": "04:00:00",
          "temp": 12.3,
          "humidity": 92.65,
          "windspeed": 24,
          "visibility": 12.9,
          "uvindex": 0
        },
        {
          "datetime": "05:00:00",
          "temp": 12.5,
          "humidity": 92.17,
          "windspeed": 25.4,
          "visibility": 11.9,
          "uvindex": 0
        },
        {
          "datetime": "06:00:00",
          "temp": 12.6,
          "humidity": 92.24,
          "windspeed": 26.8,
          "visibility": 9.7,
          "uvindex": 0
        },
        {
          "datetime": "07:00:00",
          "temp": 12.4,
          "humidity": 90.51,
          "windspeed": 27.7,
          "visibility": 10.1,
          "uvindex": 0
        },
        {
          "datetime": "08:00:00",
          "temp": 11.2,
          "humidity": 84.35,
          "windspeed": 28.4,
          "visibility": 12.7,
          "uvindex": 0
        },
        {
          "datetime": "09:00:00",
          "temp": 9.6,
          "humidity": 76.84,
          "windspeed": 29,
          "visibility": 13.8,
          "uvindex": 0
        },
        {
          "datetime": "10:00:00",
          "temp": 8.3,
          "humidity": 71.27,
          "windspeed": 30.4,
          "visibility": 14.7,
          "uvindex": 1
        },
        {
          "datetime": "11:00:00",
          "temp": 7.1,
          "humidity": 67.41,
          "windspeed": 32.9,
          "visibility": 17.8,
          "uvindex": 2
        },
        {
          "datetime": "12:00:00",
          "temp": 5.9,
          "humidity": 64.76,
          "windspeed": 34.4,
          "visibility": 19.7,
          "uvindex": 2
        },
        {
          "datetime": "13:00:00",
          "temp": 4.9,
          "humidity": 63.56,
          "windspeed": 34.7,
          "visibility": 19.9,
          "uvindex": 2
        },
        {
          "datetime": "14:00:00",
          "temp": 4.3,
          "humidity": 63.77,
          "windspeed": 34.9,
          "visibility": 20.5,
          "uvindex": 2
        },
        {
          "datetime": "15:00:00",
          "temp": 3.6,
          "humidity": 64.58,
          "windspeed": 34.4,
          "visibility": 20.5,
          "uvindex": 1
        },
        {
          "datetime": "16:00:00",
          "temp": 2.7,
          "humidity": 65.45,
          "windspeed": 33,
          "visibility": 19.8,
          "uvindex": 1
        },
        {
          "datetime": "17:00:00",
          "temp": 2,
          "humidity": 65.69,
          "windspeed": 31.5,
          "visibility": 20.1,
          "uvindex": 0
        },
        {
          "datetime": "18:00:00",
          "temp": 1.6,
          "humidity": 65.66,
          "windspeed": 30,
          "visibility": 19.3,
          "uvindex": 0
        },
        {
          "datetime": "19:00:00",
          "temp": 1.2,
          "humidity": 65.85,
          "windspeed": 28.7,
          "visibility": 18.2,
          "uvindex": 0
        },
        {
          "datetime": "20:00:00",
          "temp": 0.7,
          "humidity": 66.07,
          "windspeed": 27.8,
          "visibility": 20.5,
          "uvindex": 0
        },
        {
          "datetime": "21:00:00",
          "temp": 0.3,
          "humidity": 66.1,
          "windspeed": 26.9,
          "visibility": 22.9,
          "uvindex": 0
        },
        {
          "datetime": "22:00:00",
          "temp": -0.1,
          "humidity": 65.19,
          "windspeed": 25.3,
          "visibility": 22.7,
          "uvindex": 0
        },
        {
          "datetime": "23:00:00",
          "temp": -0.4,
          "humidity": 63.73,
          "windspeed": 24.5,
          "visibility": 21.8,
          "uvindex": 0
        }
      ]
    },
    {
      "datetime": "2026-12-25",
      "temp": -1.3,
      "humidity": 63,
      "windspeed": 37.5,
      "visibility": 19.9,
      "uvindex": 3
    },
    {
      "datetime": "2026-12-26",
      "temp": 2.8,
      "humidity": 66.2,
      "windspeed": 27,
      "visibility": 19.6,
      "uvindex": 2
    },
    {
      "datetime": "2026-12-27",
      "temp": 2.1,
      "humidity": 79,
      "windspeed": 11.8,
      "visibility": 24.1,
      "uvindex": 2
    },
    {
      "datetime": "2026-12-28",
      "temp": 0.8,
      "humidity": 72.8,
      "windspeed": 16.2,
      "visibility": 24.1,
      "uvindex": 3
    },
    {
      "datetime": "2026-12-29",
      "temp": -1.1,
      "humidity": 69.7,
      "windspeed": 20.1,
      "visibility": 24.1,
      "uvindex": 2
    },
    {
      "datetime": "2026-12-30",
      "temp": -1.9,
      "humidity": 72.2,
      "windspeed": 21.3,
      "visibility": 24.1,
      "uvindex": 2
    }
  ]
}

//getLocation("Toronto, Ontario");

const extractData = function(data, unit){
    // For first day in data extract: temp, humidity, windspeed, visibility, uvindex.
    let temperatureCharacter = ""

    if(unit != null){
        console.log(unit)
        switch(unit){
            case "metric":
                temperatureCharacter = "\u00B0C";
                break;
            case "us":
                temperatureCharacter = "\u00B0F";
                break;
        }
    } else {
        temperatureCharacter = "\u00B0F";
    }

    const keywordArray = ["temp", "humidity", "windspeed", "visibility", "uvindex"];
    keywordArray.forEach((keyword) => {
        updateValueOfElement(keyword, data.days[0][keyword], temperatureCharacter);
    })
}

const updateValueOfElement = function(keyword, weatherValue, temperatureCharacter){
  const temperatureElement = document.querySelector(`[data-weather-info=${keyword}]`);
  switch(keyword){
    case "temp":
        temperatureElement.textContent = weatherValue + temperatureCharacter;
        break;
    case "Humidity":

    default:
        temperatureElement.textContent = weatherValue;
  }
}


const getUnit = function(url){
  const regex = /unitGroup=([a-z]+)/gi;
  const found = url.match(regex);
  const unit = found[0].replace("unitGroup=", "");
  return unit;
}

extractData(myObject, "metric");