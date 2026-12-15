export const inventory = [
  { stock: 'LQ-4821', vehicle: '2023 BMW X5 xDrive40i', vin: '5UXCR6C0XP9N42187', days: 67, cost: '$54,820', recon: '$2,140', market: '$58,900', status: 'Recon', risk: '$4,280', tone: 'danger' },
  { stock: 'LQ-4792', vehicle: '2022 Ford F-150 Lariat', vin: '1FTFW1E84NFA27391', days: 44, cost: '$42,150', recon: '$1,080', market: '$47,200', status: 'Front-Line', risk: '$1,740', tone: 'warning' },
  { stock: 'LQ-4834', vehicle: '2024 Audi Q5 Premium', vin: 'WA1B4AFY7R2018452', days: 18, cost: '$39,600', recon: '$820', market: '$44,100', status: 'Photography', risk: '$320', tone: 'good' },
  { stock: 'LQ-4765', vehicle: '2021 Toyota Tacoma TRD', vin: '3TMCZ5AN4MM213874', days: 52, cost: '$31,900', recon: '$3,240', market: '$35,700', status: 'Parts Pending', risk: '$2,910', tone: 'danger' },
  { stock: 'LQ-4852', vehicle: '2023 Mercedes-Benz GLC 300', vin: 'W1NKM4HB2PV118402', days: 9, cost: '$41,250', recon: '$450', market: '$45,800', status: 'Inspection', risk: '$180', tone: 'good' },
];
export const actions = [
  { title: 'Escalate parts order for LQ-4765', detail: 'Toyota Tacoma has been Parts Pending for 8 days', dept: 'Recon', priority: 'High', owner: 'Marcus Lee', due: 'Today', source: 'Recon intelligence' },
  { title: 'Recover declined brake service', detail: '3 customers with $2,840 in open opportunity', dept: 'Service', priority: 'High', owner: 'Ava Martinez', due: 'Today', source: 'Service recovery' },
  { title: 'Review BMW X5 pricing', detail: '67 days in inventory, 6% above local market', dept: 'Used Cars', priority: 'Medium', owner: 'James Wilson', due: 'Tomorrow', source: 'Aging inventory' },
  { title: 'Complete delivery documents', detail: 'Two deals waiting on signed trade forms', dept: 'Sales', priority: 'Medium', owner: 'Sofia Chen', due: 'Dec 04', source: 'Deal pipeline' },
];
export const nav = [
  { label: 'Overview', href: '/dashboard', icon: 'LayoutDashboard' }, { label: 'AI Operations', href: '/dashboard/ai', icon: 'Sparkles' },
  { label: 'Inventory', href: '/dashboard/inventory', icon: 'CarFront' }, { label: 'Recon', href: '/dashboard/recon', icon: 'Wrench' },
  { label: 'Service Drive', href: '/dashboard/service', icon: 'HeartHandshake' }, { label: 'CRM Lead Activity', href: '/dashboard/deals', icon: 'GitBranch' },
  { label: 'Action Center', href: '/dashboard/actions', icon: 'CircleCheck' }, { label: 'Analytics', href: '/dashboard/analytics', icon: 'ChartNoAxesCombined' },
  { label: 'Value Tracker', href: '/dashboard/value', icon: 'ChartNoAxesCombined' },
];
