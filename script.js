 const apiKey = "1e254f3bc7943dd587ca9c26c08c318e"; 
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherBox = document.getElementById("weather-box");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value;
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      alert("City not found");
      return;
    }

    document.getElementById("city-name").innerText = data.name;
    document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
    document.getElementById("desc").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";

    weatherBox.style.display = "block";
  } catch (error) {
    alert("Something went wrong");
  }
}