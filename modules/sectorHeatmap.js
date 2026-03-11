const { getLivePrice } = require("./marketData");

const sectors = {
  IT: ["TCS","INFY","WIPRO"],
  BANK: ["HDFCBANK","ICICIBANK","SBIN"],
  ENERGY: ["RELIANCE","ONGC"]
};

async function getSectorHeatmap(){

  const result = {};

  for(let sector in sectors){

    let change = 0;

    for(let stock of sectors[sector]){

      const data = await getLivePrice(stock);

      if(data) change += data.change;

    }

    result[sector] = change / sectors[sector].length;

  }

  return result;

}

module.exports = {
  getSectorHeatmap
};