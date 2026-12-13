import test from 'node:test';
import assert from 'node:assert/strict';
import { isConfirmedLeadCaptureResponse } from '../lib/lead-capture.ts';

test('counts only an explicitly confirmed saved lead as captured', () => {
  assert.equal(isConfirmedLeadCaptureResponse({ ok: true, captured: true }), true);
  assert.equal(isConfirmedLeadCaptureResponse({ ok: true, captured: false }), false);
  assert.equal(isConfirmedLeadCaptureResponse({ ok: true }), false);
  assert.equal(isConfirmedLeadCaptureResponse(null), false);
});
