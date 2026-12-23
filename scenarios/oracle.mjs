import { readFileSync } from 'node:fs'
import { shippingFee } from '../src/shipping.mjs'

const suites = JSON.parse(readFileSync(new URL('../behavior.json', import.meta.url)))
for (const suite of suites) {
  for (const {args, expected} of suite.cases) {
    const actual = shippingFee(...args)
    const pass = actual === expected
    console.log(JSON.stringify({id: suite.id, args, expected, actual, pass}))
    if (!pass) process.exitCode = 1
  }
}
