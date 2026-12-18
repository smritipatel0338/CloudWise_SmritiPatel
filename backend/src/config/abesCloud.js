export const CONFIG = Object.freeze({
  targetUtilization: 0.70,
  minInstances: 1,
  scaleUpDelayHours: 1,
  monthHours: 720,
  iaas: {
    small: { label: "IaaS VM Small", pricePerHour: 4, capacity: 100 },
    medium: { label: "IaaS VM Medium", pricePerHour: 8, capacity: 200 },
    large: { label: "IaaS VM Large", pricePerHour: 16, capacity: 400 }
  },
  reservedDiscount: 0.40,
  paas: { label: "PaaS app instance", pricePerHour: 6, capacity: 150 },
  saas: { label: "SaaS subscription", pricePerUser: 150 },
  onPrem: { capitalCost: 240000, amortizationMonths: 36, monthlyUpkeep: 3000, capacity: 400 },
  storagePerGBMonth: 2,
  egressPerGB: 5
});
