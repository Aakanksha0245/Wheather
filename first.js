const button = document.getElementById('searchBtn');

button.addEventListener('click', () => {
    const place = document.getElementById('location').value.trim();

    if (place === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=f3624c6f50914ccdb82154638260602&q=${place}&aqi=yes`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            if (data.error) {
                alert("API Error: " + data.error.message);
                return;
            }

            updateWeather(data);
        })
        .catch(error => {
            console.log("Network Error:", error);
            alert("Network error. Check internet connection.");
        });
});

function updateWeather(data) {
    document.getElementById('cityName').innerText =
        data.location.name + ", " + data.location.country;

    document.getElementById('date').innerText =
        new Date(data.location.localtime).toDateString();

    document.getElementById('temperature').innerText =
        data.current.temp_c + "°C";

    document.getElementById('weatherDesc').innerText =
        data.current.condition.text;

    document.getElementById('humidity').innerText =
        data.current.humidity + "%";

    document.getElementById('windSpeed').innerText =
        data.current.wind_kph + " km/h";
}
