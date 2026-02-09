const apikey = "88e7b39f7591075f747659cdfeb3adc4";

function getweather() {
    let city = document.getElementById("city").value;
    if (city === "") {
        alert("Please Enter Your City Name");
        return;
    }
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temp").innerText = "Temperature: " + data.main.temp + "°C";
            document.getElementById("weather").innerText = "Weather: " + data.weather[0].description;

        }
        )
}