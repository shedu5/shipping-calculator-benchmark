export function shippingFee(subtotalCents, remote = false) {
  const belowThreshold = subtotalCents < 5000
  return belowThreshold ? 500 + (remote ? 300 : 0) : 0
}
