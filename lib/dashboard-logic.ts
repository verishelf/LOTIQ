export const RECON_STAGES = [
  'Acquired',
  'In recon',
  'Inspection',
  'Parts Pending',
  'Repair',
  'Photography',
  'Front line',
  'Sold',
  'Other',
] as const;

export const SERVICE_WORKFLOW_STAGES = [
  'Scheduled',
  'Checked in',
  'In progress',
  'Waiting',
  'Ready',
  'Complete',
] as const;

type ServiceJob = { status: string; payment_status: string };

export function getReconStage(status: string | null | undefined): (typeof RECON_STAGES)[number] {
  const value = (status || '').trim().toLowerCase().replace(/[_-]+/g, ' ');
  if (/parts|waiting parts/.test(value)) return 'Parts Pending';
  if (/inspection|inspect/.test(value)) return 'Inspection';
  if (/repair/.test(value)) return 'Repair';
  if (/photograph|photography|photo/.test(value)) return 'Photography';
  if (/front line|frontline|ready for sale/.test(value)) return 'Front line';
  if (/sold|delivered|complete/.test(value)) return 'Sold';
  if (/acquired|acquisition|intake/.test(value)) return 'Acquired';
  if (/recon|recondition/.test(value)) return 'In recon';
  return 'Other';
}

export function buildServiceWorkflowMetrics<T extends ServiceJob>(jobs: readonly T[]) {
  const readyJobs = jobs.filter(job => job.status === 'Ready');
  const stages = SERVICE_WORKFLOW_STAGES.map(status => ({
    status,
    count: jobs.filter(job => job.status === status).length,
  }));
  return {
    activeCount: jobs.filter(job => job.status !== 'Ready' && job.status !== 'Complete').length,
    readyCount: readyJobs.length,
    paidReadyCount: readyJobs.filter(job => job.payment_status === 'Paid').length,
    unpaidReadyCount: readyJobs.filter(job => job.payment_status !== 'Paid').length,
    stages,
  };
}
