# Shipping fee in cents

The existing fee is 500 cents for a standard shipment plus 300 cents for a remote address. The public function is `shippingFee(subtotalCents, remote)`. The subtotal is a nonnegative integer in cents and remote is Boolean.

Change the standard fee to zero when the subtotal is at least 5000 cents. Keep the remote surcharge on every remote order. Preserve the protected below-threshold examples.

| Subtotal | Remote | Expected cents |
|---:|:---:|---:|
| 0 | No | 500 |
| 4999 | No | 500 |
| 5000 | No | 0 |
| 5001 | No | 0 |
| 4999 | Yes | 800 |
| 5000 | Yes | 300 |
| 5001 | Yes | 300 |
