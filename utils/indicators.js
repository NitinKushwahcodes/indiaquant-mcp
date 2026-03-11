const { RSI } = require("technicalindicators");

function calculateRSI(closePrices) {

  const rsi = RSI.calculate({
    values: closePrices,
    period: 14
  });

  if (!rsi || rsi.length === 0) {
    return 50;
  }

  return rsi[rsi.length - 1];

}

module.exports = {
  calculateRSI
};