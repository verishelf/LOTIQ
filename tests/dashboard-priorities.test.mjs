import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDashboardPriorities } from '../lib/dashboard-priorities.ts';

const now = new Date('2026-12-13T12:00:00');
const empty = { inventory: [], opportunities: [], actions: [] };

test('includes inventory at 45 days or at material estimated profit risk, but excludes completed units', () => {
  const items = buildDashboardPriorities({
    ...empty,
    inventory: [
      { id: '44', stock: 'A-44', vehicle: 'SUV', days: 44, status: 'Recon', profit_risk: 0 },
      { id: '45', stock: 'A-45', vehicle: 'Sedan', days: 45, status: 'Recon', profit_risk: 0 },
      { id: 'risk', stock: 'A-R', vehicle: 'Coupe', days: 12, status: 'Front line', profit_risk: 5000 },
      { id: 'sold', stock: 'A-S', vehicle: 'Truck', days: 120, status: 'Sold', profit_risk: 9000 },
    ],
  }, now);
  assert.deepEqual(items.map(item => item.id), ['inventory-risk', 'inventory-45']);
  assert.equal(items[0].level, 'high');
  assert.equal(items[1].level, 'watch');
});

test('queues open opportunities without a recorded touch or with a touch at least seven days old', () => {
  const items = buildDashboardPriorities({
    ...empty,
    opportunities: [
      { id: 'fresh', customer_name: 'Fresh', vehicle: null, opportunity: 'Review', amount: 100, status: 'Open', last_contact_at: '2026-12-10T09:00:00Z' },
      { id: 'stale', customer_name: 'Stale', vehicle: 'SUV', opportunity: 'Brakes', amount: 800, status: 'Open', last_contact_at: '2026-12-06T09:00:00Z' },
      { id: 'untouched', customer_name: 'Untouched', vehicle: null, opportunity: null, amount: 0, status: 'Pending', last_contact_at: null },
      { id: 'closed', customer_name: 'Closed', vehicle: null, opportunity: null, amount: 900, status: 'Closed', last_contact_at: null },
    ],
  }, now);
  assert.deepEqual(items.map(item => item.id), ['service-untouched', 'service-stale']);
  assert.equal(items[0].level, 'high');
});

test('includes only past-due open actions; due-today and completed actions do not appear', () => {
  const items = buildDashboardPriorities({
    ...empty,
    actions: [
      { id: 'late', title: 'Late task', detail: null, department: 'Recon', priority: 'High', owner: null, due_date: '2026-12-11', status: 'Open' },
      { id: 'today', title: 'Due today', detail: null, department: null, priority: 'Low', owner: null, due_date: '2026-12-13', status: 'Open' },
      { id: 'done', title: 'Done', detail: null, department: null, priority: 'High', owner: null, due_date: '2026-12-01', status: 'Completed' },
    ],
  }, now);
  assert.equal(items.length, 1);
  assert.equal(items[0].id, 'action-late');
  assert.match(items[0].detail, /2 days overdue/);
});

test('ranks overdue actions by urgency ahead of lower aged-inventory watch items', () => {
  const items = buildDashboardPriorities({
    inventory: [{ id: 'aged', stock: 'A-1', vehicle: 'SUV', days: 45, status: 'Recon', profit_risk: 0 }],
    opportunities: [],
    actions: [{ id: 'late', title: 'Late task', detail: null, department: null, priority: 'High', owner: 'A', due_date: '2026-12-01', status: 'Open' }],
  }, now);
  assert.deepEqual(items.map(item => item.id), ['action-late', 'inventory-aged']);
});
