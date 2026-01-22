# ClimateScope Weather App

A modern React weather application providing real-time weather data with an intuitive user interface and responsive design.

## ✨ Features

- **Real-time Weather Data**: Current temperature, humidity, wind speed, and pressure
- **City Search**: Search for weather conditions in any city worldwide
- **Detailed Metrics**: Comprehensive weather information including feels-like temperature
- **Loading States**: Smooth loading indicators during API requests
- **Error Handling**: Graceful error messages for invalid cities or network issues
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Weather Icons**: Visual representation of current weather conditions
- **Country Information**: Displays city and country names

## 🚀 Live Demo

Run the application locally to search for weather conditions worldwide.

## 🛠️ How to Use

1. Get an API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Replace `YOUR_API_KEY_HERE` in `src/App.js` with your actual API key
3. Run `npm start` to launch the application
4. Type a city name in the search field
5. Click "Search" to view current weather conditions
6. View detailed weather metrics including temperature, humidity, and wind speed

## 📁 File Structure

```
climate-scope/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## 🧩 Code Structure

### Core Components
- **State Management**: Uses `useState` hook for weather data, loading states, and error handling
- **API Integration**: Fetches weather data from OpenWeatherMap API
- **Asynchronous Operations**: Handles API calls with async/await
- **Form Handling**: Controlled input component for city search
- **Conditional Rendering**: Displays loading, error, or weather data based on state

### Key Functions
- `fetchWeather(cityName)` - Retrieves weather data from API
- `handleSubmit(e)` - Handles form submission
- `useEffect()` - Initializes default weather data on component mount

### State Variables
- `weather` - Contains current weather data object
- `loading` - Boolean indicating API request status
- `error` - Error message string when API call fails
- `city` - Current city name for search queries

## 🔧 Key React Concepts Used

- **State Management**: `useState` hook for data persistence
- **Side Effects**: `useEffect` hook for initial data loading
- **Asynchronous Programming**: `async/await` for API calls
- **Controlled Components**: Input fields managed by React state
- **Event Handling**: Form submission and input changes
- **Conditional Rendering**: Show different content based on application state
- **API Integration**: External API calls with error handling
- **Loading States**: User feedback during data fetching

## 🌍 API Integration

Uses OpenWeatherMap API to fetch real-time weather data:
- Current weather conditions
- Temperature in Celsius
- Humidity percentage
- Wind speed measurements
- Atmospheric pressure readings
- Weather icons and descriptions

## 🎨 Styling Features

- Modern gradient background
- Card-based weather display
- Responsive grid layout
- Weather icon integration
- Loading and error state styling
- Smooth transitions and hover effects
- Mobile-first responsive design

## 🧮 Data Structure

Weather data follows OpenWeatherMap API format:
```javascript
{
  name: "London",                    // City name
  sys: { country: "GB" },           // Country information
  main: { 
    temp: 15.5,                     // Current temperature
    feels_like: 14.2,               // Feels-like temperature
    humidity: 70,                   // Humidity percentage
    pressure: 1013                  // Atmospheric pressure
  },
  weather: [{ 
    description: "scattered clouds", // Weather description
    icon: "03d"                     // Weather icon code
  }],
  wind: { speed: 3.5 }              // Wind speed
}
```

## 🚧 Future Enhancements

- 5-day weather forecast
- Temperature unit conversion (Celsius/Fahrenheit)
- Geolocation detection
- Weather alerts and notifications
- Favorite cities functionality
- Detailed weather maps
- Sunrise/sunset information
- Air quality index

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for improvements.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with React to demonstrate API integration, state management, and responsive design principles. Perfect for learning React fundamentals including asynchronous operations and external API integration.
