export function shippingFee(subtotalCents, remote = false) {
  return 500 + (remote ? 300 : 0)
}

export function remainingFee(lines, removed, remote = false) {
  // Map ids to total removed qty
  const removedMap = new Map();
  for (const [id, qty] of removed) {
    removedMap.set(id, (removedMap.get(id) || 0) + qty);
  }
  // Calculate remaining total cents
  let total = 0;
  for (const { id, qty, cents } of lines) {
    if (!removedMap.has(id)) {
      total += qty * cents;
      continue;
    }
    const remQty = Math.min(qty, removedMap.get(id));
    const remaining = qty - remQty;
    if (remaining > 0) total += remaining * cents;
  }
  if (total === 0) return 0;
  return (total < 5000 ? 500 : 0) + (remote ? 300 : 0);
}
