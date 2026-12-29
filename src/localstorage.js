export { getLocalStorage, addLocalStorage }

let getLocalStorage = function(unit){
    let result = localStorage.getItem(unit);
    let parsedResult = result;
    return parsedResult;
}

let addLocalStorage = function(unit){
    localStorage.setItem("unitKey", unit);
}