const apiKey = "36f1576dd063b4d84788466d57fb7638";

const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (e) => {

    if(e.key === "Enter"){
        searchBtn.click();
    }
});

locationBtn.addEventListener("click", getCurrentLocation);

async function getWeather(city){

    showLoading();

    try{

        const weatherURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const weatherResponse = await fetch(weatherURL);

        const weatherData = await weatherResponse.json();

        if(weatherData.cod != 200){
            throw new Error(weatherData.message);
        }

        displayWeather(weatherData);

        getForecast(city);

    }
    catch(error){

        showError("Location not found");

        console.log(error);
    }
    finally{

        hideLoading();
    }
}

async function getForecast(city){

    try{

        const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(forecastURL);

        const data = await response.json();

        const forecastContainer =
        document.getElementById("forecastContainer");

        forecastContainer.innerHTML = "";

        const dailyData = data.list.filter(item =>
            item.dt_txt.includes("12:00:00")
        );

        dailyData.slice(0,5).forEach(day => {

            const date = new Date(day.dt_txt);

            const card = document.createElement("div");

            card.classList.add("forecast-card");

            card.innerHTML = `
                <h4>
                    ${date.toLocaleDateString("en-US", {
                        weekday:"short"
                    })}
                </h4>

                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

                <p>${Math.round(day.main.temp)}°C</p>

                <p>${day.weather[0].main}</p>
            `;

            forecastContainer.appendChild(card);

        });

    }
    catch(error){

        console.log(error);
    }
}

function displayWeather(data){

    document.getElementById("weatherDisplay")
    .classList.remove("hidden");

    document.getElementById("errorMessage")
    .classList.add("hidden");

    document.getElementById("cityName")
    .textContent =
    `${data.name}, ${data.sys.country}`;

    document.getElementById("temp")
    .textContent =
    `${Math.round(data.main.temp)}°C`;

    document.getElementById("description")
    .textContent =
    data.weather[0].description;

    document.getElementById("humidity")
    .textContent =
    `${data.main.humidity}%`;

    document.getElementById("wind")
    .textContent =
    `${data.wind.speed} km/h`;

    document.getElementById("pressure")
    .textContent =
    `${data.main.pressure} hPa`;

    document.getElementById("feelsLike")
    .textContent =
    `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("visibility")
    .textContent =
    `${data.visibility / 1000} km`;

    document.getElementById("sunrise")
    .textContent =
    convertTime(data.sys.sunrise);

    document.getElementById("sunset")
    .textContent =
    convertTime(data.sys.sunset);

    document.getElementById("localTime")
    .textContent =
    new Date().toLocaleTimeString();

    document.getElementById("weatherIcon")
    .src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

function convertTime(timestamp){

    return new Date(timestamp * 1000)
    .toLocaleTimeString([],{
        hour:"2-digit",
        minute:"2-digit"
    });
}

function showLoading(){

    document.getElementById("loading")
    .classList.remove("hidden");
}

function hideLoading(){

    document.getElementById("loading")
    .classList.add("hidden");
}

function showError(message){

    const error =
    document.getElementById("errorMessage");

    error.classList.remove("hidden");

    error.textContent = message;
}

function getCurrentLocation(){

    if(!navigator.geolocation){

        showError("Geolocation not supported");

        return;
    }

    navigator.geolocation.getCurrentPosition(

        async position => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try{

                showLoading();

                const url =
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

                const response = await fetch(url);

                const data = await response.json();

                displayWeather(data);

                getForecast(data.name);

            }
            catch(error){

                showError("Unable to fetch location");

                console.log(error);
            }
            finally{

                hideLoading();
            }
        },

        error => {

            showError("Location permission denied");
        }
    );
}