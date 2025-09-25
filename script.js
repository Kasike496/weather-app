const apikey = "ae500f7a66f45a3aadc349dddda7a684"; // put your OpenWeatherMap API key here

const tempElement = document.getElementById("temp");
const descElement = document.getElementById("desc");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const iconElement = document.getElementById("icon");

async function getWeather() {
    const cityName = document.getElementById("cityinput").value; // match HTML id

    if (!cityName) {
        alert("Please enter a city!");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        console.log(data); // debug

        tempElement.textContent = Math.round(data.main.temp) + "°C";
        descElement.textContent = data.weather[0].description;
        humidityElement.textContent = data.main.humidity + "%";
        windElement.textContent = Math.round(data.wind.speed) + " km/h";

        const iconCode = data.weather[0].icon;
        iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        iconElement.alt = data.weather[0].description;

    } catch (error) {
        alert(error.message);
    }
}
