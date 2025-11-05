const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors({ origin: "*" }));

app.get("/api/quote", (req, res) => {
  const quotes = [
    "Believe in yourself!",
    "Keep pushing forward!",
    "Every day is a new chance to grow!",
    "Small steps every day.",
    "Mistakes are proof that you're trying."
  ];
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  res.json({ quote: randomQuote });
});

app.get("/api/weather", async (req, res) => {
  try {
    const apiUrl = "https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current_weather=true";
    const response = await axios.get(apiUrl);
    const current = response.data.current_weather;
    res.json({
      temperature: current.temperature,
      windspeed: current.windspeed,
      time: current.time
    });
  } catch (error) {
    console.log("Error fetching weather:", error.message);
    res.status(500).json({ error: "Unable to fetch weather data." });
  }
});

app.get("/api/currency", (req, res) => {
  const amount = Number(req.query.amount) || 1;
  const usdRate = 0.012;
  const eurRate = 0.011;
  const usd = (amount * usdRate).toFixed(2);
  const eur = (amount * eurRate).toFixed(2);
  res.json({ usd, eur });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
