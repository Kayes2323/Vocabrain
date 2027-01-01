import assert from 'node:assert/strict';
import { annualSaving, formatPremiumPrice, isPremiumPlan } from '../lib/premium-pricing';
assert.equal(formatPremiumPrice('monthly'), '$4.99');
assert.equal(formatPremiumPrice('yearly'), '$39.99');
assert.equal(annualSaving, 33);
for (const value of [undefined, null, {}, '__proto__', 'constructor', 'free']) assert.equal(isPremiumPlan(value), false);
assert.equal(isPremiumPlan('monthly'), true);
assert.equal(isPremiumPlan('yearly'), true);
console.log('Premium pricing checks passed');
