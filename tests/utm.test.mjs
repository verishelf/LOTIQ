import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSafeUtmParams,
  getUtmAttribution,
  sanitizeUtmValue,
  serializeSafeUtmParams,
  withUtmAttribution,
} from '../lib/utm.ts';

test('accepts short campaign slugs and rejects contact details or malformed values', () => {
  assert.equal(sanitizeUtmValue('dealer_recon_us'), 'dealer_recon_us');
  assert.equal(sanitizeUtmValue('sales@example.com'), null);
  assert.equal(sanitizeUtmValue('+1 (555) 123-4567'), null);
  assert.equal(sanitizeUtmValue('12345678'), null);
  assert.equal(sanitizeUtmValue('free form value'), null);
});

test('extracts only safe standard UTM parameters', () => {
  assert.deepEqual(getSafeUtmParams('?utm_source=linkedin&utm_medium=social&utm_campaign=dealer_recon&gclid=private-token'), {
    utm_source: 'linkedin',
    utm_medium: 'social',
    utm_campaign: 'dealer_recon',
  });
});

test('prefers first-touch campaign parameters after internal navigation drops the query string', () => {
  assert.deepEqual(getUtmAttribution('', '?utm_source=google&utm_medium=cpc&utm_campaign=dealer_recon_us'), {
    utm_source: 'google',
    utm_medium: 'cpc',
    utm_campaign: 'dealer_recon_us',
  });
});

test('uses current URL attribution when no stored campaign values exist', () => {
  assert.equal(
    serializeSafeUtmParams('?utm_source=linkedin&utm_medium=social&utm_campaign=dealer_recon'),
    'utm_source=linkedin&utm_medium=social&utm_campaign=dealer_recon',
  );
});

test('adds sanitized attribution to an internal CTA without forwarding other parameters', () => {
  assert.equal(
    withUtmAttribution('/demo', '?utm_source=linkedin&utm_medium=social&email=buyer%40example.com', '?utm_source=google&utm_medium=cpc&utm_campaign=dealer_recon_us'),
    '/demo?utm_source=google&utm_medium=cpc&utm_campaign=dealer_recon_us',
  );
});
