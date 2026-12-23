export function shippingFee(subtotalCents, remote = false) {
  if (subtotalCents >= 5000) return 0
  return 500 + (remote ? 300 : 0)
}
