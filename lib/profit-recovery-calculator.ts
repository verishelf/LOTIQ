export type CalculatorInputs = {
  dealershipType: 'Franchise' | 'Independent' | 'Dealer group';
  monthlyDeliveries: number;
  rooftops: number;
  usedVehiclesPerMonth: number;
  averageDaysToFrontline: number;
  averageGrossPerUsedVehicle: number;
  vehiclesOverAgingTarget: number;
  declinedServiceOpportunities: number;
  serviceRecoveryRate: number;
  averageRepairOrderValue: number;
};

export type CalculatorResults = {
  reconOpportunity: number;
  agingOpportunity: number;
  serviceOpportunity: number;
  totalMonthlyOpportunity: number;
  annualOpportunity: number;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const numberValue = (value: unknown, fallback = 0) => {
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export function calculateProfitRecovery(inputs: CalculatorInputs): CalculatorResults {
  const usedVehicles = clamp(numberValue(inputs.usedVehiclesPerMonth), 1, 5000);
  const averageGross = clamp(numberValue(inputs.averageGrossPerUsedVehicle), 250, 50000);
  const agingUnits = clamp(numberValue(inputs.vehiclesOverAgingTarget), 0, 5000);
  const declinedService = clamp(numberValue(inputs.declinedServiceOpportunities), 0, 50000);
  const recoveryRate = clamp(numberValue(inputs.serviceRecoveryRate), 0.01, 0.25);
  const repairOrder = clamp(numberValue(inputs.averageRepairOrderValue), 50, 20000);

  const reconOpportunity = Math.min(2000000, usedVehicles * averageGross * 0.015);
  const agingOpportunity = Math.min(2000000, agingUnits * averageGross * 0.2 * 0.1);
  const serviceOpportunity = Math.min(1000000, declinedService * recoveryRate * repairOrder);
  const totalMonthlyOpportunity = reconOpportunity + agingOpportunity + serviceOpportunity;

  return {
    reconOpportunity,
    agingOpportunity,
    serviceOpportunity,
    totalMonthlyOpportunity,
    annualOpportunity: totalMonthlyOpportunity * 12,
  };
}

export function roundOpportunity(value: number): number {
  if (value < 10000) return Math.round(value / 500) * 500;
  if (value < 100000) return Math.round(value / 1000) * 1000;
  return Math.round(value / 5000) * 5000;
}

export function normalizeCalculatorInputs(raw: Record<string, unknown>): CalculatorInputs {
  const dealershipType = raw.dealershipType === 'Independent' || raw.dealershipType === 'Dealer group' ? raw.dealershipType : 'Franchise';
  return {
    dealershipType,
    monthlyDeliveries: clamp(numberValue(raw.monthlyDeliveries, 120), 1, 5000),
    rooftops: clamp(numberValue(raw.rooftops, 1), 1, 250),
    usedVehiclesPerMonth: clamp(numberValue(raw.usedVehiclesPerMonth, 80), 1, 5000),
    averageDaysToFrontline: clamp(numberValue(raw.averageDaysToFrontline, 12), 1, 180),
    averageGrossPerUsedVehicle: clamp(numberValue(raw.averageGrossPerUsedVehicle, 3000), 250, 50000),
    vehiclesOverAgingTarget: clamp(numberValue(raw.vehiclesOverAgingTarget, 15), 0, 5000),
    declinedServiceOpportunities: clamp(numberValue(raw.declinedServiceOpportunities, 100), 0, 50000),
    serviceRecoveryRate: clamp(numberValue(raw.serviceRecoveryRate, 0.08), 0.01, 0.25),
    averageRepairOrderValue: clamp(numberValue(raw.averageRepairOrderValue, 450), 50, 20000),
  };
}
