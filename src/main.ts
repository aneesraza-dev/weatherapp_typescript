

const formdata = document.querySelector<HTMLFormElement>("#weatherForm");

formdata?.addEventListener("submit", async function (e) {
  e.preventDefault();
  const cityinput = document.querySelector<HTMLInputElement>("#cityInput")!;
  const cityname = document.querySelector<HTMLElement>("#cityNameDisplay")!;
  const citytemp = document.querySelector<HTMLElement>("#temperatureDisplay")!;
  const citycondition = document.querySelector<HTMLElement>("#conditionDisplay")!;
  const citywind = document.querySelector<HTMLElement>("#windsDisplay")!;



  const city = cityinput.value;


  const apiresponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
  const apiresponsedata = await apiresponse.json();

  if (apiresponsedata.results.length < 1) {
    cityname.textContent = "City Not Found";
    citytemp.textContent = "";
    citycondition.textContent = "";
    citywind.textContent = "";
    return;
  }
  const latitude = apiresponsedata.results[0].latitude;
  const longitude = apiresponsedata.results[0].longitude;
  
  
  
  const cityweather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m`);
   const cityweatherdata = await cityweather.json();
   
   
   
  console.log(cityweatherdata.current.temperature_2m);
  
  cityname.textContent = apiresponsedata.results[0].name;
  citytemp.textContent = cityweatherdata.current.temperature_2m;
  citycondition.textContent = cityweatherdata.current.weather_code;
  citywind.textContent = cityweatherdata.current.wind_speed_10m;
  
  
  
  
  
  
  




});
