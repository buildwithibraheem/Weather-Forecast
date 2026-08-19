function checkWeather() {

const cityRef = document.querySelector("#cityName");
const cityName = cityRef.value;
const weatherRef = document.querySelector("#weather");
weatherRef.innerHTML = "Loading...";


    fetch(
        `https://p2pclouds.up.railway.app/v1/learn/weather?city=${cityName}`
    )

    .then((data) => {
        return data.json();
    })

    .then((data) => {

        console.log(data);

  const temp = data.current.temp_c;
const humidity = data.current.humidity;
const pressure = data.current.pressure_mb;
const prediction = data.current.condition.text;
const locationName = data.location.name;
const locationRegion = data.location.region;


        weatherRef.innerHTML = `
        
        📍 Location:
        ${locationName}, ${locationRegion}

        <br><br>

        🌡️ Temperature:
        ${temp} ℃

        <br>

        💧 Humidity:
        ${humidity} %

        <br>

        🌬️ Air Pressure:
        ${pressure} hPa

        <br>

        🌤️ Weather:
        ${prediction}
        
        `;

    })

    .catch((error) => {

        console.log(error);
 weatherRef.innerHTML = "Something Went Wrong";

    });

}

