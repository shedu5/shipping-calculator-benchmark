export function shippingFee(subtotalCents, remote = false) {
  const standard = subtotalCents >= 5000 ? 0 : 500
  const surcharge = remote ? 300 : 0
  return standard + surcharge
}
