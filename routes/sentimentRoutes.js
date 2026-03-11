const express = require("express");

const router = express.Router();

const {
  analyzeSentiment
} = require("../modules/sentimentAnalyzer");

router.get("/:symbol", async (req, res) => {

  const symbol = req.params.symbol;

  const result = await analyzeSentiment(symbol);

  res.json(result);

});

module.exports = router;