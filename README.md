# Weather Explorer 🌤️

A beautiful and modern weather tracking website that allows users to search for current weather information by city name.

## Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature, feels-like temperature, humidity, wind speed, pressure, visibility, and cloudiness
- 💡 Weather-based suggestions with funny tips based on current conditions
- 🎨 Modern, responsive design with smooth animations
- ⚠️ Error handling for invalid city names and network errors
- 📱 Mobile-friendly interface
- 🌍 Supports cities worldwide

## Setup Instructions

### 1. Get a Free API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the "API keys" section
4. Generate a new API key (it's free for up to 60 calls per minute)

### 2. Configure the API Key

1. Open `weather.js`
2. Find the line: `const API_KEY = "YOUR_API_KEY";`
3. Replace `"YOUR_API_KEY"` with your actual API key:
   ```javascript
   const API_KEY = "your-actual-api-key-here";
   ```

### 3. Run the Application

Simply open `index.html` in your web browser. No build process or server required!

## Usage

1. Enter a city name in the search box
2. Click the "Search" button or press Enter
3. View the weather information displayed on the screen, including:
   - Current temperature and weather description
   - Feels-like temperature
   - Humidity, wind speed, pressure, visibility, and cloudiness
   - A fun weather-based suggestion

If you enter an invalid city name, you'll see an error message: "Wrong city name"

## File Structure

```
Weather/
├── index.html        # Main HTML structure
├── styles.css        # Styling and animations
├── weather.js        # Main JavaScript logic and API integration
├── suggestions.js    # Weather-based suggestion generator
└── README.md         # This file
```

## Activity Diagram

The following diagram shows the simplified flow of the application:

```mermaid
flowchart TD
    Start([Start]) --> Input[1. City input]
    Input --> Check{2. Check input}
    
    Check -->|Wrong| Error[Show error message]
    Error --> End([End])
    
    Check -->|Correct| Loading[3. Show loading]
    Loading --> Fetch[4. Request weather API]
    
    Fetch --> Success{5. API request<br/>successful?}
    
    Success -->|No| Error
    Success -->|Yes| Display[6. Display weather data]
    
    Display --> Suggestion[7. Generate suggestion]
    Suggestion --> HideLoading[8. Hide loading]
    HideLoading --> End
    
    style Start fill:#90EE90
    style End fill:#FFB6C1
    style Fetch fill:#87CEEB
    style Display fill:#87CEEB
    style Error fill:#FFA07A
```

### How It Works

The Weather Explorer application follows a straightforward flow that ensures users receive accurate weather information while handling potential errors gracefully.

**Step 1: City Input** - The process begins when a user enters a city name into the search field. This can be triggered by clicking the search button or pressing the Enter key.

**Step 2: Input Validation** - Before making any API calls, the application validates the user's input. If the input field is empty or invalid, the application immediately shows an error message and stops the process. This prevents unnecessary API requests and provides instant feedback to the user.

**Step 3: Loading State** - When the input is valid, the application displays a loading indicator to inform the user that their request is being processed. The search button is disabled during this time to prevent multiple simultaneous requests.

**Step 4: API Request** - The application constructs a request to the OpenWeatherMap API using the provided city name. This is an asynchronous operation that fetches current weather data from the external service.

**Step 5: Success Check** - After the API responds, the application checks whether the request was successful. If the city was not found, the API key is invalid, or a network error occurred, the application routes to the error handling path and displays an appropriate error message.

**Step 6: Display Weather Data** - When the API request succeeds, the application extracts the weather information (temperature, humidity, wind speed, pressure, visibility, cloudiness) and updates all the visual elements on the page to display this data to the user.

**Step 7: Generate Suggestion** - To add a personal touch, the application generates a fun, context-aware suggestion based on the current weather conditions. This suggestion helps users understand what activities might be suitable for the current weather.

**Step 8: Hide Loading** - Finally, the loading indicator is hidden, and the search button is re-enabled, allowing users to search for another city. The process completes, and the user can see all the weather information displayed in an organized, visually appealing format.

Throughout this flow, error handling ensures that users always receive clear feedback, whether their request succeeds or fails. The application prioritizes user experience by providing immediate validation feedback and clear error messages when something goes wrong.

## Code Logic

### Main Functions

**`handleSearch()`** - Main entry point triggered by user input. Validates the city name, shows loading state, calls `fetchWeatherData()`, and handles errors with try-catch blocks. Uses conditional statements to display specific error messages based on error type.

**`fetchWeatherData(city)`** - Asynchronous function that builds the API URL, makes a fetch request, and handles response validation. Contains nested conditionals checking response status (404, 401/403) and uses try-catch for network and JSON parsing errors.

**`displayWeather(data)`** - Extracts weather data from the API response and updates all DOM view elements. Performs data transformations (rounding temperatures, converting wind speed to km/h, converting visibility to kilometers).

**`generateSuggestion(data)`** - Analyzes weather conditions using multiple if-else statements checking temperature ranges, weather descriptions, and wind speed. Builds an array of suggestions and returns a random one using `Math.floor(Math.random())`.

### Supporting Functions

**`showError(message)`** - Displays error messages and auto-hides them after 5 seconds using `setTimeout()`.

**`showLoading()` / `hideLoading()`** - Toggle loading indicator visibility and button state.

**`hideAllMessages()`** - Hides both error messages and weather results.

### Conditionals & Logic

- **Input validation**: `if (!city)` checks for empty input
- **Error handling**: Multiple `if-else` chains check error types and HTTP status codes
- **Temperature checks**: Nested `if-else` statements categorize weather by temperature ranges (< 5°C, < 15°C, > 25°C, > 30°C)
- **Weather conditions**: `if` statements with `includes()` method check for rain, snow, wind, sun, clouds
- **Ternary operators**: Used for conditional value assignment (e.g., `vis !== "N/A" ? ... : "N/A"`)

### Event Listeners

- Click event on search button triggers `handleSearch()`
- Keypress event on input field checks for Enter key before calling `handleSearch()`

## Technologies Used

- HTML5
- CSS3 (with animations and gradients)
- JavaScript (ES6+)
- OpenWeatherMap API

## Browser Support

Works on all modern browsers that support:
- Fetch API
- CSS Grid
- CSS Flexbox
- ES6+ JavaScript

## License

Free to use and modify as needed.
