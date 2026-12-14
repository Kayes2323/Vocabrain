import assert from 'node:assert/strict';
import { authErrorKey } from '../lib/auth-errors';

let passed = 0;
const test = (name: string, fn: () => void) => { try { fn(); passed++; console.log('PASS', name); } catch (e) { console.error('FAIL', name, e); process.exitCode = 1; } };
const key = (code: string) => authErrorKey({ code });

test('every sign-in failure maps to a message a student can act on', () => {
  assert.equal(key('auth/operation-not-allowed'), 'auth.errors.notEnabled', 'method switched off in Firebase');
  assert.equal(key('auth/unauthorized-domain'), 'auth.errors.domain', 'the web address is not on the Firebase allow-list');
  assert.equal(key('auth/operation-not-supported-in-this-environment'), 'auth.errors.environment', 'in-app browsers');
  assert.equal(key('auth/web-storage-unsupported'), 'auth.errors.environment');
  assert.equal(key('auth/popup-blocked'), 'auth.errors.popupBlocked');
  assert.equal(key('auth/network-request-failed'), 'auth.errors.network');
  assert.equal(key('auth/invalid-credential'), 'auth.errors.credentials');
  assert.equal(key('something-new'), 'auth.errors.generic', 'unknown codes never show raw Firebase text');
  assert.equal(authErrorKey(new Error('x')), 'auth.errors.generic');
});

console.log(`\n${passed} passed`);
