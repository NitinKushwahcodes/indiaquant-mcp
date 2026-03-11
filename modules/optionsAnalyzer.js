const YahooFinance = require("yahoo-finance2").default;

const yahooFinance = new YahooFinance({
  suppressNotices: ['yahooSurvey']
});

async function getOptionsChain(symbol){

  try{

    const base = await yahooFinance.options(symbol + ".NS");

    if(!base || !base.options || base.options.length === 0){

      return {
        symbol: symbol,
        expiry: null,
        calls: [],
        puts: [],
        message: "No options data available for this symbol"
      };

    }

    const chain = base.options[0];

    return {
      symbol: symbol,
      expiry: chain.expirationDate,
      calls: chain.calls.slice(0,5),
      puts: chain.puts.slice(0,5)
    };

  }
  catch(error){

    console.error("Options error:", error.message);

    return {
      symbol: symbol,
      expiry: null,
      calls: [],
      puts: [],
      message: "Options API unavailable"
    };

  }

}

module.exports = {
  getOptionsChain
};