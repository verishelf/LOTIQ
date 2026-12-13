export type PriorityCategory = 'inventory' | 'service' | 'action';
export type PriorityLevel = 'urgent' | 'high' | 'watch';

export type PriorityItem = {
  id: string;
  category: PriorityCategory;
  level: PriorityLevel;
  score: number;
  title: string;
  detail: string;
  href: string;
  ageDays: number | null;
  amount: number | null;
  amountLabel: string | null;
};

type InventoryRecord = { id: string; stock: string; vehicle: string; days: number; status: string; profit_risk: number };
type ServiceOpportunityRecord = { id: string; customer_name: string; vehicle: string | null; opportunity: string | null; amount: number; status: string; last_contact_at: string | null };
type ActionRecord = { id: string; title: string; department: string | null; owner: string | null; due_date: string | null; status: string };
export type PriorityInputs = { inventory: InventoryRecord[]; opportunities: ServiceOpportunityRecord[]; actions: ActionRecord[] };

const DAY_MS = 86_400_000;
function dayNumber(value: string | Date): number | null {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return null;
    return Math.floor(Date.UTC(value.getFullYear(), value.getMonth(), value.getDate()) / DAY_MS);
  }
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (dateOnly) return Math.floor(Date.UTC(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3])) / DAY_MS);
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return Math.floor(Date.UTC(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()) / DAY_MS);
}
function ageInDays(value: string | null, today: number): number | null {
  if (!value) return null;
  const day = dayNumber(value);
  return day === null ? null : Math.max(0, today - day);
}
function money(value: number): number {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

export function buildDashboardPriorities(input: PriorityInputs, now: Date = new Date()): PriorityItem[] {
  const today = dayNumber(now);
  if (today === null) return [];
  const items: PriorityItem[] = [];

  for (const row of input.inventory) {
    if (/sold|delivered|wholesale|archived/i.test(row.status || '')) continue;
    const days = Math.max(0, Number(row.days) || 0);
    const exposure = money(row.profit_risk);
    if (days < 45 && exposure < 5_000) continue;
    const score = Math.min(100, 60 + Math.max(0, days - 45) + exposure / 1_000);
    items.push({
      id: `inventory-${row.id}`, category: 'inventory',
      level: days >= 75 || exposure >= 10_000 ? 'urgent' : days >= 60 || exposure >= 5_000 ? 'high' : 'watch',
      score,
      title: `Review ${row.stock || 'aged inventory'} pricing and next step`,
      detail: `${days} days in stock · ${row.status || 'Status not recorded'} · ${row.vehicle}`,
      href: '/dashboard/inventory', ageDays: days,
      amount: exposure || null, amountLabel: exposure ? 'Estimated profit at risk' : null,
    });
  }

  for (const row of input.opportunities) {
    if (/closed|complete|cancel|converted|resolved|won/i.test(row.status || '')) continue;
    const days = ageInDays(row.last_contact_at, today);
    if (days !== null && days < 7) continue;
    const amount = money(row.amount);
    const score = days === null ? 78 : Math.min(100, 68 + Math.max(0, days - 7) * 0.9 + amount / 2_000);
    items.push({
      id: `service-${row.id}`, category: 'service',
      level: days === null || days >= 21 || amount >= 5_000 ? 'high' : 'watch', score,
      title: `Follow up: ${row.customer_name}`,
      detail: [row.opportunity, row.vehicle, days === null ? 'No follow-up date recorded' : `Last contact ${days} days ago`].filter(Boolean).join(' · '),
      href: '/dashboard/service', ageDays: days,
      amount: amount || null, amountLabel: amount ? 'Open opportunity amount' : null,
    });
  }

  for (const row of input.actions) {
    if (/completed|closed|cancelled/i.test(row.status || '') || !row.due_date) continue;
    const dueDay = dayNumber(row.due_date);
    if (dueDay === null || dueDay >= today) continue;
    const overdueDays = today - dueDay;
    items.push({
      id: `action-${row.id}`, category: 'action',
      level: overdueDays >= 7 ? 'urgent' : 'high', score: Math.min(100, 82 + overdueDays * 2),
      title: row.title,
      detail: [row.department, row.owner ? `Owner: ${row.owner}` : 'Unassigned', `${overdueDays} day${overdueDays === 1 ? '' : 's'} overdue`].filter(Boolean).join(' · '),
      href: '/dashboard/actions', ageDays: overdueDays, amount: null, amountLabel: null,
    });
  }

  return items.sort((left, right) => right.score - left.score || (right.amount || 0) - (left.amount || 0) || left.id.localeCompare(right.id));
}
