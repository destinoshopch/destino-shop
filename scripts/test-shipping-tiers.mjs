function postPacEconomyChf(grams) {
  const SHIPPING_MAX_GRAMS = 40_000;
  if (grams <= 0) return 0;
  if (grams > SHIPPING_MAX_GRAMS) return null;
  if (grams <= 2_000) return 9;
  if (grams <= 10_000) return 12;
  if (grams <= 30_000) return 21;
  if (grams <= 32_000) return 30;
  return 33;
}

function isShippingWeightAllowed(grams) {
  return grams > 0 && grams <= 40_000;
}

const CRAVO = 7;
const ARROZ = 5000;

const cases = [
  ["1 Cravo 7 g", CRAVO, 9],
  ["1 Arroz 5 kg", ARROZ, 12],
  ["2 Arroz + 1 Cravo", 2 * ARROZ + CRAVO, 21],
  ["6 Arroz + 1 Cravo", 6 * ARROZ + CRAVO, 30],
  ["7 Arroz 5 kg", 7 * ARROZ, 33],
  ["8 Arroz 5 kg", 8 * ARROZ, 33],
];

let failed = false;
for (const [name, grams, expected] of cases) {
  const got = postPacEconomyChf(grams);
  if (got !== expected) {
    console.error(`FAIL ${name}: expected CHF ${expected}, got ${got} (${grams} g)`);
    failed = true;
  } else {
    console.log(`OK ${name} → CHF ${got}`);
  }
}

const over = 9 * ARROZ;
const rate = postPacEconomyChf(over);
if (rate !== null || isShippingWeightAllowed(over)) {
  console.error(`FAIL 9 Arroz: expected no rate / not allowed, got rate=${rate} allowed=${isShippingWeightAllowed(over)}`);
  failed = true;
} else {
  console.log("OK 9 Arroz → aviso, sem finalizar");
}

if (postPacEconomyChf(40_000) !== 33 || !isShippingWeightAllowed(40_000)) {
  console.error("FAIL exactly 40 kg must be CHF 33 and allowed");
  failed = true;
} else {
  console.log("OK exactly 40 kg → CHF 33, checkout permitido");
}

process.exit(failed ? 1 : 0);