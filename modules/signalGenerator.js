const YahooFinance = require("yahoo-finance2").default;
const { calculateRSI } = require("../utils/indicators");

const yahooFinance = new YahooFinance({
  suppressNotices: ['yahooSurvey']
});

async function generateSignal(symbol) {

  try {

    const now = Math.floor(Date.now() / 1000);
    const sixMonthsAgo = now - (60 * 60 * 24 * 180);

    const result = await yahooFinance.chart(symbol + ".NS", {
      period1: sixMonthsAgo,
      period2: now,
      interval: "1d"
    });

    if (!result || !result.quotes) {
      throw new Error("No chart data returned");
    }

    const closes = result.quotes
      .map(q => q.close)
      .filter(v => v !== null && v !== undefined);

    if (closes.length < 20) {
      throw new Error("Not enough data for RSI");
    }

    const rsi = calculateRSI(closes);

    let signal = "HOLD";

    if (rsi < 30) signal = "BUY";
    else if (rsi > 70) signal = "SELL";

    return {
      symbol,
      rsi,
      signal
    };

  }
  catch (error) {

    console.error("Signal error:", error.message);

    return null;

  }

}

module.exports = {
  generateSignal
};