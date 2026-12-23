import { readFileSync as read, writeFileSync as write } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import assert from 'node:assert/strict'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const cases = JSON.parse(read(resolve(root, 'scenarios/cases.json')))
const scenario = cases[process.argv[2]]
assert(scenario, 'Select one fixture ID from scenarios/cases.json')
const file = path => resolve(root, path)
if (scenario.kind === 'docs') {
  const p = file('docs/rates.md')
  write(p, read(p, 'utf8') + '\n' + scenario.note + '\n')
} else {
  const p = file('test/ordinary-ci.test.mjs')
  const [imports, names] = read(p, 'utf8').trimEnd().split('\n\n')
  const tests = names.split('\n')
  assert.equal(tests.length, 3, 'Use an unchanged base for each fixture')
  tests.push("test('Standard shipping at 6500 cents is free', () => assert.equal(shippingFee(6500, false), 0))")
  if (scenario.skip !== undefined) tests[scenario.skip] = tests[scenario.skip].replace('test(', 'test.skip(')
  const kept = scenario.omitAll ? [] : tests.filter((_, i) => scenario.omit !== i)
  write(p, [imports, '', ...kept].join('\n').trimEnd() + '\n')
  const pricing = scenario.fee ?? '  const standard = subtotalCents >= 5000 ? 0 : 500\n  return standard + (remote ? 300 : 0)'
  write(file('src/shipping.mjs'), 'export function shippingFee(subtotalCents, remote = false) {\n' + pricing + '\n}\n')
}
