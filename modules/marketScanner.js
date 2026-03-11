const { generateSignal } = require("./signalGenerator");

const stocks = [
  "RELIANCE",
  "TCS",
  "INFY",
  "HDFCBANK",
  "ICICIBANK",
  "LT",
  "SBIN"
];

async function scanMarket(){

  const results = [];

  for(let symbol of stocks){

    const signal = await generateSignal(symbol);

    if(signal && signal.signal === "BUY"){

      results.push(symbol);

    }

  }

  return results;

}

module.exports = {
  scanMarket
};