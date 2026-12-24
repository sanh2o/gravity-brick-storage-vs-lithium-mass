export function gravityWhPerKg(heightM, eff = 1.0) {
  return (9.80665 * heightM * eff) / 3600;
}
export function tonnesForKwh(kwh, heightM = 100, eff = 0.85) {
  const whKg = gravityWhPerKg(heightM, eff);
  return (kwh * 1000) / (whKg * 1000);
}
