document.addEventListener("DOMContentLoaded",()=>{
  let cityInput = document.getElementById("city-input");
  let btn = document.getElementById("get-weather-btn");
  let weatherInfo = document.getElementById("weather-info");
  let cityName = document.getElementById("city-name");
  let cityTemp = document.getElementById("temperature");
  let cityDescription = document.getElementById("description");
  let errorMessage = document.getElementById("error-message");  

  btn.addEventListener("click", async function(){
    const city = cityInput.value.trim();
    if(city === "") return;

    try{
      let data = await fetchWeatherData(city);
      displayWeatherData(data);
    }catch(error){
      showError(error);
    }
    
  }); 

  async function fetchWeatherData(city){
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=02ed73083a4cecd7c2807854174d11ca&units=metric`;

    const response = await fetch(url);
    if(!response.ok){
      throw new Error("City not found!");
    }
    const data = await response.json();
    return data;

  }

  function displayWeatherData(data){
    console.log(data);
    const {name, main, weather} = data;
    cityName.textContent = name;
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
    cityTemp.textContent = `Temperature : ${main.temp}`;
    cityDescription.textContent = `Description: ${weather[0].description}`;


    const weatherIcon = document.getElementById("weather-icon");

    const description = weather[0].description.toLowerCase();
    const temp = main.temp;

    if (description.includes("cloud")) {
      weatherIcon.src = "cloudy.png";
    } else if (description.includes("rain")) {
      weatherIcon.src = "rainy.png";
    } else if (description.includes("clear")) {
      weatherIcon.src = "sunny.png";
    } else if (description.includes("snow")) {
      weatherIcon.src = "snow.png";
    }else if(description.includes("smoke")){
      weatherIcon.src = "smoke.png";
    }else if (temp >= 35) {
      weatherIcon.src = "hot.png";
    } else if (temp <= 10) {
      weatherIcon.src = "cold.png";
    }else {
      weatherIcon.src = "weather.png";
    }

  }
  function displayErrorMessage(error){
    errorMessage.classList.remove("hidden");
    weatherInfo.classList.add("hidden");

  }
});