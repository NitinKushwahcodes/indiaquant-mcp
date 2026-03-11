const express = require("express");

const router = express.Router();

const { scanMarket } =
  require("../modules/marketScanner");

router.get("/", async(req,res)=>{

  const data = await scanMarket();

  res.json({
    oversoldStocks:data
  });

});

module.exports = router;