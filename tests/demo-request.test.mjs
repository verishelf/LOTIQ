import test from 'node:test';
import assert from 'node:assert/strict';
import { getDemoDashboardDestination } from '../lib/demo-request.ts';

test('a saved walkthrough request opens the public sample dashboard', () => {
  assert.equal(getDemoDashboardDestination(true), '/demo/dashboard');
});

test('an unconfirmed lead capture still opens the demo with a non-PII notice flag', () => {
  assert.equal(getDemoDashboardDestination(false), '/demo/dashboard?lead_capture=unavailable');
  assert.doesNotMatch(getDemoDashboardDestination(false), /@|email|name=/i);
});
