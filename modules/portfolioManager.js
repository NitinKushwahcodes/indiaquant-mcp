const db = require("../db/database");

const YahooFinance = require("yahoo-finance2").default;

const yahooFinance = new YahooFinance({
  suppressNotices: ['yahooSurvey']
});

function placeTrade(symbol, qty, price) {

  return new Promise((resolve, reject) => {

    const query = `
      INSERT INTO portfolio (symbol, qty, buy_price)
      VALUES (?, ?, ?)
    `;

    db.run(query, [symbol, qty, price], function(err) {

      if (err) {
        reject(err);
      } else {
        resolve({ order_id: this.lastID });
      }

    });

  });

}

async function getPortfolioPnL() {

  return new Promise((resolve, reject) => {

    db.all(`SELECT * FROM portfolio`, async (err, rows) => {

      if (err) {
        reject(err);
      }

      let results = [];
      let totalPnL = 0;

      for (let position of rows) {

        const quote = await yahooFinance.quote(position.symbol + ".NS");

        const currentPrice = quote.regularMarketPrice;

        const pnl =
          (currentPrice - position.buy_price) * position.qty;

        totalPnL += pnl;

        results.push({
          symbol: position.symbol,
          qty: position.qty,
          buy_price: position.buy_price,
          current_price: currentPrice,
          pnl: pnl
        });

      }

      resolve({
        positions: results,
        totalPnL: totalPnL
      });

    });

  });

}

module.exports = {
  placeTrade,
  getPortfolioPnL
};