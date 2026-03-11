const express = require("express");

const router = express.Router();

const { getLivePrice } = require("../modules/marketData");

router.get("/price/:symbol", async (req, res) => {

  const symbol = req.params.symbol;

  const data = await getLivePrice(symbol);

  if (!data) {
    return res.status(500).json({ error: "Failed to fetch data" });
  }

  res.json(data);

});

module.exports = router;