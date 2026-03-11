const express = require("express");

const router = express.Router();

const { getSectorHeatmap } =
  require("../modules/sectorHeatmap");

router.get("/", async(req,res)=>{

  const data = await getSectorHeatmap();

  res.json(data);

});

module.exports = router;