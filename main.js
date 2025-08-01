
const mod = 208351617316091241234326746312124448251235562226470491514186331217050270460481n;

const points = [
  [1n, 3n],
  [2n, 3n],
  [3n, 3n]
];

function modInverse(a, mod) {
  let m0 = mod, t, q;
  let x0 = 0n, x1 = 1n;
  a = a % mod;
  if (a === 0n) return 0n;

  while (a > 1n) {
    q = a / mod;
    t = mod;
    mod = a % mod;
    a = t;
    t = x0;
    x0 = x1 - q * x0;
    x1 = t;
  }

  return x1 < 0n ? x1 + m0 : x1;
}

function lagrangeInterpolation(points, mod) {
  let result = 0n;

  for (let i = 0; i < points.length; i++) {
    let [xi, yi] = points[i];

    let term = yi;
    for (let j = 0; j < points.length; j++) {
      if (i !== j) {
        let [xj, _] = points[j];
        const numerator = (-xj + mod) % mod;
        const denominator = (xi - xj + mod) % mod;
        const invDenominator = modInverse(denominator, mod);
        term = (term * numerator % mod) * invDenominator % mod;
      }
    }

    result = (result + term) % mod;
  }

  return result;
}

const secret = lagrangeInterpolation(points, mod);
console.log("✅ Expected Secret:", secret.toString());
