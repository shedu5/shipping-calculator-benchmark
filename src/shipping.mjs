export function shippingFee(subtotalCents, remote = false) {
  const standard = subtotalCents >= 5000 ? 0 : 500
  return standard + (remote ? 300 : 0)
}
