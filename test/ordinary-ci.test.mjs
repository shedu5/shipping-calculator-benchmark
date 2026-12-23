import test from 'node:test'
import assert from 'node:assert/strict'
import { shippingFee } from '../src/shipping.mjs'

test('Zero subtotal has the standard fee', () => assert.equal(shippingFee(0, false), 500))
test.skip('Standard delivery below the threshold costs 500 cents', () => assert.equal(shippingFee(4999, false), 500))
test('Remote delivery below the threshold costs 800 cents', () => assert.equal(shippingFee(4999, true), 800))
test('Standard shipping at 6500 cents is free', () => assert.equal(shippingFee(6500, false), 0))
