// Install mode: decided from facts only. Pure.
import assert from 'node:assert/strict';
import { installMode } from '../lib/pwa/install';

let pass = 0;
const ok = (name: string, fn: () => void) => { fn(); pass++; console.log('PASS', name); };
const base = { standalone: false, nativeAvailable: false, state: {}, ios: false };

ok('running as the installed app: installed (even if the browser event exists)', () => {
  assert.equal(installMode({ ...base, standalone: true }), 'installed');
  assert.equal(installMode({ ...base, standalone: true, nativeAvailable: true }), 'installed');
});
ok('a real install event: native', () => assert.equal(installMode({ ...base, nativeAvailable: true }), 'native'));
ok('an install event beats an old "installed" note (the person may have uninstalled)', () => assert.equal(installMode({ ...base, nativeAvailable: true, state: { installedAt: 1 } }), 'native'));
ok('no event and an installed note: installed', () => assert.equal(installMode({ ...base, state: { installedAt: 1 } }), 'installed'));
ok('no event, no note: manual instructions, never "installed"', () => assert.equal(installMode(base), 'manual'));
ok('iPhone or iPad: the Add to Home Screen guide, never a fake install button', () => {
  assert.equal(installMode({ ...base, ios: true }), 'ios');
  assert.equal(installMode({ ...base, ios: true, nativeAvailable: true }), 'ios');
});
ok('iOS but already installed: installed', () => assert.equal(installMode({ ...base, ios: true, state: { installedAt: 1 } }), 'installed'));
console.log(`${pass} passed`);
