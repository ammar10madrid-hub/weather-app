const searchField = document.getElementById('search-city');
const searchBtn = document.getElementById('search-btn');
const image = document.getElementById('image');
const tempurator = document.getElementById('tempurator');
const cityElement = document.getElementById('city');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
let defaultCity = 'Constantine';

searchBtn.addEventListener('click', search);
searchField.addEventListener('keydown', function(event) {
    if (event.key === "Enter") {
        getWeatherByCity(searchField.value);
    }
})

async function getWeatherByCity(city) {
    const geoUrl = 'https://geocoding-api.open-meteo.com/v1/search?name='+ city +'&count=10&language=en&format=json';
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();
    console.log(geoData)
    if (!geoData.results) {
        alert('city not found');
        return;
    } 
    const latitude = geoData.results[0].latitude;
    const longitude = geoData.results[0].longitude;

    const weatherUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + latitude + '&longitude=' + longitude + '&hourly=temperature_2m&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m'; 
    const weatherRes = await fetch(weatherUrl);
    const weather = await weatherRes.json();
    console.log(weather);
        showWeather(weather, geoData.results[0].name);
}
function showWeather(weather, cityname) {
    cityElement.textContent = cityname;
    tempurator.textContent = weather.current.temperature_2m + '°C';
    humidity.textContent = weather.current.relative_humidity_2m + '%';
    wind.textContent = weather.current.wind_speed_10m + 'Km/h';
    image.src = getIcon(weather.current.weather_code);


}
function search() {
    const cityName = searchField.value.trim();
    if (cityName === '') return;
    getWeatherByCity(cityName)
}
function getIcon (code) {
    if (code === 0) return "images/clear-day.svg";
    if (code <= 3) return "images/cloudy.svg"; 
    if (code  === 45 || code === 48) return "images/fog.svg";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "images/snow.svg";
    if (code >= 51 && code <= 82) return "images/rain.svg";
    if (code >= 95) return "images/thunderstorms-rain.svg";
    return "images/cloudy.svg";
}
getWeatherByCity(defaultCity);

