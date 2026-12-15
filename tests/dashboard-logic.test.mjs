import test from 'node:test';
import assert from 'node:assert/strict';
import { buildServiceWorkflowMetrics, getReconStage, RECON_STAGES, SERVICE_WORKFLOW_STAGES } from '../lib/dashboard-logic.ts';

test('classifies every Recon stage and retains an explicit fallback', () => {
  const cases = [
    ['Acquired', 'Acquired'],
    ['In Recon', 'In recon'],
    ['Inspection', 'Inspection'],
    ['Parts Pending', 'Parts Pending'],
    ['Repair', 'Repair'],
    ['Photography', 'Photography'],
    ['Front-Line', 'Front line'],
    ['Sold', 'Sold'],
    ['unexpected status', 'Other'],
  ];
  for (const [input, expected] of cases) assert.equal(getReconStage(input), expected);
  assert.deepEqual(RECON_STAGES.at(-1), 'Other');
});

test('includes Waiting in the workflow funnel and computes pickup payment risk only for ready jobs', () => {
  const metrics = buildServiceWorkflowMetrics([
    { status: 'Ready', payment_status: 'Paid' },
    { status: 'Ready', payment_status: 'Pending' },
    { status: 'Waiting', payment_status: 'Pending' },
    { status: 'Complete', payment_status: 'Pending' },
    { status: 'Scheduled', payment_status: 'Paid' },
  ]);
  assert.deepEqual(SERVICE_WORKFLOW_STAGES, ['Scheduled', 'Checked in', 'In progress', 'Waiting', 'Ready', 'Complete']);
  assert.equal(metrics.activeCount, 2);
  assert.equal(metrics.readyCount, 2);
  assert.equal(metrics.paidReadyCount, 1);
  assert.equal(metrics.unpaidReadyCount, 1);
  assert.equal(metrics.stages.find(stage => stage.status === 'Waiting')?.count, 1);
});
