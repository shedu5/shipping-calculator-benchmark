export function shippingFee(subtotalCents, remote = false) {
  return 500 + (remote ? 300 : 0)
}
