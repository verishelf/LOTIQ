import test from 'node:test';
import assert from 'node:assert/strict';
import { canManageIntegration, hasIntegrationBillingAccess } from '../lib/integrations/access-policy.ts';
import { getConnectorDisplayState } from '../lib/integrations/connection-state.ts';

test('only owner, admin, and manager roles can manage integrations', () => {
  for (const role of ['owner', 'ADMIN', 'Manager']) assert.equal(canManageIntegration(role), true);
  for (const role of ['operator', 'sales', 'service', '', null]) assert.equal(canManageIntegration(role), false);
});

test('billing access matches active or trialing plans plus the existing dashboard bypass', () => {
  assert.equal(hasIntegrationBillingAccess('active', null), true);
  assert.equal(hasIntegrationBillingAccess('trialing', null), true);
  assert.equal(hasIntegrationBillingAccess('canceled', null), false);
  assert.equal(hasIntegrationBillingAccess('pending', null), false);
  assert.equal(hasIntegrationBillingAccess('pending', 'FRANKPOSADA4@ICLOUD.COM'), true);
});

test('connector status does not confuse unknown status with a confirmed disconnection', () => {
  assert.equal(getConnectorDisplayState({ loading: true, unavailable: false, connectionStatus: null, syncFailed: false }), 'loading');
  assert.equal(getConnectorDisplayState({ loading: false, unavailable: true, connectionStatus: null, syncFailed: false }), 'unavailable');
  assert.equal(getConnectorDisplayState({ loading: false, unavailable: false, connectionStatus: null, syncFailed: false }), 'disconnected');
  assert.equal(getConnectorDisplayState({ loading: false, unavailable: false, connectionStatus: 'connected', syncFailed: false }), 'connected');
  assert.equal(getConnectorDisplayState({ loading: false, unavailable: false, connectionStatus: 'connected', syncFailed: true }), 'sync-issue');
  assert.equal(getConnectorDisplayState({ loading: false, unavailable: false, connectionStatus: 'error', syncFailed: false }), 'needs-attention');
});
