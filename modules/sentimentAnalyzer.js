const axios = require("axios");

const API_KEY = "07d4c6af790c45319d2d051a4a0a91e4";

async function analyzeSentiment(symbol) {

  try {

    const url =
      `https://newsapi.org/v2/everything?q=${symbol}&pageSize=5&apiKey=${API_KEY}`;

    const response = await axios.get(url, { timeout: 5000 });

    const articles = response.data.articles || [];

    return {
      symbol: symbol,
      sentiment_score: articles.length > 0 ? 60 : 50,
      headlines: articles.map(a => a.title)
    };

  }
  catch (error) {

    console.error("Sentiment error:", error.message);

    return {
      symbol,
      sentiment_score: 50,
      headlines: []
    };

  }

}

module.exports = {
  analyzeSentiment
};