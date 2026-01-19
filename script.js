function tmpConvert(){
    let celsius = parseFloat(document.getElementById("celsius").value);
    let fahrenheit = (celsius * 9/5) + 32;
    document.getElementById("fahrenheit").value = fahrenheit.toFixed(2);
}

function weightConvert(){
    let kg = parseFloat(document.getElementById("kilo").value);
    let pounds = kg * 2.20462;
    document.getElementById("pounds").value = pounds;
}

function distanceConvert(){
    let km = parseFloat(document.getElementById("km").value);
    let miles = km * 0.621371;
    document.getElementById("miles").value = miles.toFixed(2);
}