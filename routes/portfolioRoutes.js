const express = require("express");

const router = express.Router();

const {
  placeTrade,
  getPortfolioPnL
} = require("../modules/portfolioManager");

router.post("/trade", async (req, res) => {

  const { symbol, qty, price } = req.body;

  try {

    const result = await placeTrade(symbol, qty, price);

    res.json({
      status: "SUCCESS",
      order: result
    });

  } catch (error) {

    res.status(500).json({ error: "Trade failed" });

  }

});

router.get("/pnl", async (req, res) => {

  try {

    const data = await getPortfolioPnL();

    res.json(data);

  } catch (error) {

    res.status(500).json({ error: "PnL calculation failed" });

  }

});

module.exports = router;