export function shippingFee(subtotalCents, remote = false) {
  const rate = remote ? 800 : 500
  return subtotalCents < 5000 ? rate : rate - 500
}
