import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [quote, setQuote] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState({ usd: "", eur: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch weather details
  const handleWeather = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await axios.get("http://127.0.0.1:3001/api/weather");
      setWeather(res.data);
    } catch (err) {
      setError("Unable to load weather data.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch motivational quote
  const handleQuote = async () => {
    setError("");
    try {
      const res = await axios.get("http://127.0.0.1:3001/api/quote");
      setQuote(res.data.quote);
    } catch (err) {
      setError("Unable to fetch quote.");
    }
  };

  // Convert INR to USD/EUR
  const handleConvert = async () => {
    setError("");
    if (!amount) {
      setError("Please enter an amount in INR.");
      return;
    }
    try {
      const res = await axios.get(
        `http://127.0.0.1:3001/api/currency?amount=${amount}`
      );
      setResult(res.data);
    } catch (err) {
      setError("Currency conversion failed.");
    }
  };

  return (
    <div className="app-container">
      <h1>InfoHub</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="section">
        <h2>Weather</h2>
        <button onClick={handleWeather}>Get Weather</button>
        {loading && <p>Loading...</p>}
        {weather && (
          <p>
            Temperature: {weather.temperature}°C | Windspeed:{" "}
            {weather.windspeed} m/s
          </p>
        )}
      </div>

      <div className="section">
        <h2>Currency Converter</h2>
        <input
          type="number"
          placeholder="Amount in INR"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={handleConvert}>Convert</button>
        {result.usd && (
          <p>
            USD: {result.usd} | EUR: {result.eur}
          </p>
        )}
      </div>

      <div className="section">
        <h2>Motivational Quote</h2>
        <button onClick={handleQuote}>Get Quote</button>
        {quote && <p>"{quote}"</p>}
      </div>
    </div>
  );
}

export default App;
