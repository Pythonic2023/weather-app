export { metricToUs, usToMetric }

let metricToUs = function(element, strippedNumber){
    switch(element){
        case "temp":
            return (strippedNumber * (9/5)) + 32;
        case "windspeed":
            return strippedNumber * 0.6213711922;
        case "visibility":
            return strippedNumber * 0.6213711922;
        default:
            return strippedNumber;
    }
}

let usToMetric = function(element, strippedNumber){
    switch(element){
        case "temp":
            return (strippedNumber - 32) * 5/9;
        case "windspeed":
            return strippedNumber * 1.60934387;
        case "visibility":
            return strippedNumber * 1.60934387;
        default:
            return strippedNumber;
    }
}