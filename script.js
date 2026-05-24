async function getWeather() {
    let city = document.getElementById("city").value ;

    if (city === "") {
        alert("Enter city name!");
        return;
    }

    let apiKey = "0e3360a616b59c02bbbf79812e4b892e";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);

        if (!response.ok) {
            document.getElementById("weatherResult").innerHTML =
                "❌ API Error (check key or wait)";
            return;
        }

        let data = await response.json();

        console.log(data);
        if (data.cod == "404") {
            document.getElementById("weatherResult").innerHTML =
                "❌ City not found!";
            return;
        }

        let temp = data.main.temp;
        let weather = data.weather[0].description;
        let cityName = data.name;

        document.getElementById("weatherResult").innerHTML =
            `📍 ${cityName} <br>
             🌡 Temperature: ${temp}°C <br>
             ☁ Weather: ${weather}`;

    } catch (error) {
        console.log(error);
        document.getElementById("weatherResult").innerHTML =
            "⚠️ Network error!";
    }
}