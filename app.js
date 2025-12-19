const response = async (url) => {
    try {
        const res = await fetch(url);
        console.log("Response received:", res);
        const data = await res.json();
        console.log("Data fetched successfully:", data);
        return data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};




const uidetails = (async function () {
    const input = document.querySelector(".input");
    const button = document.querySelector(".btn");
    console.log("UI elements selected:", input, button);
    const display = document.querySelector("h2");
    const cityName = document.querySelector("h1");
    const bodyImg = document.querySelector("body");
    button.addEventListener("click", async () => {
        console.log("Button clicked");
        const query = input.value;
        
        if (query) {
            display.textContent = "Loading...";
            data = await response(`http://api.weatherstack.com/current?access_key=025e68613df068ff4bc4543c4198f436&query=${query}`);
            console.log("Data to be displayed:", data);
            cityName.textContent = `Weather in ${data.location.name}, ${data.location.country}`;
            display.textContent = `Temperature: ${data.current.temperature}°C`;;
            if (data.current.temperature <= 20) {
                bodyImg.style.backgroundImage ="url('images/coldWheather.jpeg')";
            } else if (data.current.temperature > 20 && data.current.temperature <= 30) {
                bodyImg.style.backgroundImage = "url('images/homeWeathers.jpg')";
            } else {
                bodyImg.style.backgroundImage = "url('images/hotWeather.jpeg')";
            }
        }else{
            display.textContent = "Please enter a location.";
        }
    });
})();