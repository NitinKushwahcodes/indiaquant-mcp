function normalCDF(x) {

  return (1 + Math.erf(x / Math.sqrt(2))) / 2;

}

function calculateGreeks(S, K, T, r, sigma){

  const d1 =
    (Math.log(S/K) + (r + sigma*sigma/2)*T) /
    (sigma * Math.sqrt(T));

  const d2 = d1 - sigma*Math.sqrt(T);

  const delta = normalCDF(d1);

  const gamma =
    Math.exp(-d1*d1/2) /
    (S * sigma * Math.sqrt(2*Math.PI*T));

  const theta =
    -(S*sigma*Math.exp(-d1*d1/2)) /
    (2*Math.sqrt(2*Math.PI*T));

  const vega =
    S * Math.sqrt(T) *
    Math.exp(-d1*d1/2) /
    Math.sqrt(2*Math.PI);

  return {
    delta,
    gamma,
    theta,
    vega
  };

}

module.exports = {
  calculateGreeks
};