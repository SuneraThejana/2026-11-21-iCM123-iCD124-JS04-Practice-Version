
const apiKey = "c1ccaf4e2d504208a9951600262111";

const apiUrl =
    "https://api.weatherapi.com/v1/current.json?key";

const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const weatherInfo = document.getElementById("weatherInfo");

const errorMessage = document.getElementById("errorMessage");


// Function to retrieve weather information

async function getWeather(city) {

    errorMessage.textContent = "Loading...";

    weatherInfo.hidden = true;

    try {

        // Create the API request URL

        const url =
            `${apiUrl}?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;

        // Send a request to WeatherAPI.com

        const response = await fetch(url);

        // Convert the response into a JavaScript object

        const data = await response.json();

        // Check for API errors

        if (!response.ok) {

            throw new Error(
                data.error?.message || "Unable to get weather"
            );

        }

        console.log(data);


        // Display city name

        document.getElementById("cityName").textContent =
            data.location.name;


        // Display country

        document.getElementById("country").textContent =
            data.location.country;


        // Display temperature

        document.getElementById("temperature").textContent =
            Math.round(data.current.temp_c) + "°C";


        // Display weather condition

        document.getElementById("condition").textContent =
            data.current.condition.text;


        // Display weather icon

        document.getElementById("weatherIcon").src =
            new URL(
                data.current.condition.icon,
                "https://www.weatherapi.com"
            ).href;


        // Display humidity

        document.getElementById("humidity").textContent =
            data.current.humidity + "%";


        // Display wind speed

        document.getElementById("windSpeed").textContent =
            data.current.wind_kph + " km/h";


        // Display feels-like temperature

        document.getElementById("feelsLike").textContent =
            Math.round(data.current.feelslike_c) + "°C";


        // Display UV index

        document.getElementById("uvIndex").textContent =
            data.current.uv;


        // Show weather information

        weatherInfo.hidden = false;

        errorMessage.textContent = "";


    } catch (error) {

        errorMessage.textContent = error.message;

        weatherInfo.hidden = true;

    }

}


// Function to search for a city

function searchWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        errorMessage.textContent =
            "Please enter a city name!";

        return;

    }

    getWeather(city);

}


// Search when the button is clicked

searchBtn.addEventListener("click", searchWeather);


// Search when the Enter key is pressed

cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchWeather();

    }

});


// Display Colombo weather when the website opens

getWeather("Colombo");
