# Weather Dashboard

A modern, responsive weather application that provides real-time weather information for cities worldwide.

## Features

- 🌤️ Real-time weather data
- 📍 Current location weather
- 🌡️ Temperature, humidity, wind speed, pressure
- 📱 Responsive design for all devices
- ⚡ Fast and smooth user experience
  ## Setup Instructions

### 1. Get OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to your API keys section
4. Copy your API key

### 2. Configure the App

1. Open `script.js`
2. Replace the `apiKey` value with your actual API key:
   ```javascript
   const apiKey = 'YOUR_ACTUAL_API_KEY_HERE';
   ```

### 3. Run the App

You can run the app in several ways:

#### Option 1: Local Server (Recommended)
```bash
cd "weather app"
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.
If the page does not open, make sure:
- the terminal is running in the `weather app` folder
- the server command is still active
- you are using `http://localhost:8000` exactly
- your browser is not blocking local file access

#### Option 2: Direct File Opening
Simply open `index.html` in your web browser.

**Note:** Some browsers may block API requests when opening HTML files directly. Using a local server is recommended.

## API Key Issues

If you see "Invalid API key" error:
- Make sure you've replaced the placeholder API key with your actual key
- Check that your API key is active and has the correct permissions
- Free API keys have rate limits (60 calls/minute, 1,000,000 calls/month)

## Technologies Used

- HTML5
- CSS3 (with responsive design)
- JavaScript (ES6+)
- OpenWeatherMap API

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
