// API Configuration
const API_KEY = "5e72257e50d69b0c7bba5ca803583a77";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// html visual elements (views)
const cityInputView = document.getElementById("cityInput");
const searchBtnView = document.getElementById("searchBtn");
const weatherResultView = document.getElementById("weatherResult");
const errorMessageView = document.getElementById("errorMessage");
const loadingView = document.getElementById("loading");

// html visual elements for weather display (views)
const cityNameView = document.getElementById("cityName");
const weatherIconView = document.getElementById("weatherIcon");
const temperatureView = document.getElementById("temperature");
const descriptionView = document.getElementById("description");
const feelsLikeView = document.getElementById("feelsLike");
const humidityView = document.getElementById("humidity");
const windSpeedView = document.getElementById("windSpeed");
const pressureView = document.getElementById("pressure");
const visibilityView = document.getElementById("visibility");
const cloudinessView = document.getElementById("cloudiness");
const suggestionView = document.getElementById("suggestion");

// Input event listeners
searchBtnView.addEventListener("click", handleSearch);
// when user presses key, (event) => definition of the event => when user presses enter, call the handleSearch function
cityInputView.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        handleSearch();
    }
});

/**
 * Main function to handle search
 */
async function handleSearch() {
    const city = cityInputView.value.trim();
    // Validate input
    if (!city) {
        showError("Please enter a city name");
        return;
    }
    hideAllMessages(); // Hide previous results and errors
    showLoading(); // Show loading state

    // try to fetch the weather data from the API, handle the errors if any
    try {
        const weatherData = await fetchWeatherData(city); // request the weather data from the API
        displayWeather(weatherData); // display the weather data on the page
    } catch (error) {
        // Show specific error messages based on error type
        if (error.message === "Invalid API key") {
            showError("Invalid API key. Please check your API key or wait a few minutes for it to activate.");
        } else if (error.message === "City not found") {
            showError("Wrong city name");
        } else if (error.message === "Network error" || error.message.includes("fetch")) {
            showError("Network error. Please check your internet connection.");
        } else {
            showError(error.message);
        }
        console.error("Error fetching weather:", error);
    } finally {
        hideLoading(); // hide the loading state whatever happens
    }
}

/**
 * Fetch weather data from API
 */
async function fetchWeatherData(city) {
    // build the URL for the API request
    const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    // Log the URL without exposing the full API key (for debugging)
    console.log("Making API request to:", API_URL);
    console.log("City:", city);
    console.log("API Key length:", API_KEY.length);
    console.log("GET request url:", url);
    console.log("Olenka is having fun with this project!");

    let response; // response from the API
    try {
        response = await fetch(url); // fetch() is a standart function that performs requests to the API
    } catch (fetchError) {
        // Handle network errors, if the fetch() function fails, we throw our own error to handle it in the catch block
        console.error("Fetch error:", fetchError);
        throw new Error("Network error"); // we throw our own error to handle it in the catch block, if the fetch() function fails
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({})); // we try covert data from server response to JSON, if it fails, we return an empty object
        console.error("API Error Response:", {
            status: response.status,
            statusText: response.statusText,
            errorData: errorData
        });

        // Log specific error message from API if available
        if (errorData.message) {
            console.error("API Error Message:", errorData.message);
        }

        if (response.status === 404) {
            throw new Error("City not found");
        } else if (response.status === 401 || response.status === 403) {
            console.error("API Authentication failed.");
            throw new Error("Invalid API key");
        } else {
            throw new Error(`API error: ${response.status}`);
        }
    }

    let data;
    try {
        data = await response.json();
    } catch (jsonError) {
        console.error("JSON parsing error:", jsonError);
        throw new Error("Invalid response format from server");
    }

    console.log("API request successful!");
    console.log("Data:", data);
    return data;
}

/**
 * Display weather data on the page
 */
function displayWeather(data) {
    // Extract data from API response
    const city = data.name;
    const country = data.sys.country;
    const temp = Math.round(data.main.temp);
    const feelsLikeTemp = Math.round(data.main.feels_like);
    const desc = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const hum = data.main.humidity;
    const wind = data.wind.speed;
    const press = data.main.pressure;
    const vis = data.visibility ? (data.visibility / 1000).toFixed(1) : "N/A";
    const clouds = data.clouds ? data.clouds.all : "N/A";

    // Update visual elements with the data
    cityNameView.textContent = `${city}, ${country}`;
    weatherIconView.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`; // set the source of the weather icon
    weatherIconView.alt = desc;
    temperatureView.textContent = `${temp}°C`;
    descriptionView.textContent = desc;
    feelsLikeView.textContent = `${feelsLikeTemp}°C`;
    humidityView.textContent = `${hum}%`;
    windSpeedView.textContent = `${(wind * 3.6).toFixed(1)} km/h`;
    pressureView.textContent = `${press} hPa`;
    visibilityView.textContent = vis !== "N/A" ? `${vis} km` : "N/A";
    cloudinessView.textContent = clouds !== "N/A" ? `${clouds}%` : "N/A";
    suggestionView.textContent = generateSuggestion(data);

    // Show weather result
    weatherResultView.classList.remove("hidden"); // make the weather data blocks visible
}

/**
 * Show error message
 */
function showError(message) {
    errorMessageView.textContent = `❌ ${message}`;
    errorMessageView.classList.remove("hidden");

    // Auto-hide error after 5 seconds
    setTimeout(() => {
        errorMessageView.classList.add("hidden");
    }, 5000);
}

/**
 * Show loading indicator
 */
function showLoading() {
    loadingView.classList.remove("hidden");
    searchBtnView.disabled = true;
}

/**
 * Hide loading indicator
 */
function hideLoading() {
    loadingView.classList.add("hidden");
    searchBtnView.disabled = false;
}

/**
 * Hide all messages (error and weather result)
 */
function hideAllMessages() {
    errorMessageView.classList.add("hidden");
    weatherResultView.classList.add("hidden");
}
