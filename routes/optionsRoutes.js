const express = require("express");

const router = express.Router();

const { getOptionsChain } =
  require("../modules/optionsAnalyzer");

router.get("/:symbol", async (req,res)=>{

  const symbol = req.params.symbol;

  const result = await getOptionsChain(symbol);

  if(!result){
    return res.status(500).json({
      error:"Options fetch failed"
    });
  }

  res.json(result);

});

module.exports = router;