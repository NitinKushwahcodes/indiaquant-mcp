const express = require("express");

const router = express.Router();

const { generateSignal } = require("../modules/signalGenerator");

router.get("/:symbol", async (req, res) => {

  const symbol = req.params.symbol;

  const result = await generateSignal(symbol);

  if (!result) {
    return res.status(500).json({ error: "Signal generation failed" });
  }

  res.json(result);

});

module.exports = router;