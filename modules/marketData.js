const YahooFinance = require("yahoo-finance2").default;

const yahooFinance = new YahooFinance({
  suppressNotices: ['yahooSurvey']
});

async function getLivePrice(symbol) {

  try {

    const data = await yahooFinance.quote(symbol + ".NS");

    return {
      symbol: symbol,
      price: data.regularMarketPrice,
      change: data.regularMarketChangePercent
    };

  } 
  catch (error) {

    console.error("Market data error:", error.message);

    return null;

  }

}

module.exports = {
  getLivePrice
};