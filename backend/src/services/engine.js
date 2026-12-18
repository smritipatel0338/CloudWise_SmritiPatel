import { CONFIG as C } from "../config/abesCloud.js";

const ceilInstances = (r, cap) => Math.max(C.minInstances, Math.ceil(r / (cap * C.targetUtilization)));
const money = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function validateWorkload(w) {
  const errors = [];
  if (!Number.isFinite(Number(w.users)) || Number(w.users) < 1) errors.push("Users must be at least 1.");
  if (!Array.isArray(w.traffic) || w.traffic.length !== 24) errors.push("Traffic must contain exactly 24 hourly values.");
  else if (w.traffic.some(v => !Number.isFinite(Number(v)) || Number(v) < 0)) errors.push("Traffic values must be non-negative numbers.");
  for (const key of ["storageGB","egressGB"]) if (!Number.isFinite(Number(w[key])) || Number(w[key]) < 0) errors.push(`${key} must be a non-negative number.`);
  if (errors.length) { const e = new Error(errors.join(" ")); e.status = 400; throw e; }
}

function simulate(traffic, capacity, multiplier = 1) {
  const required = traffic.map(r => ceilInstances(r * multiplier, capacity));
  const available = [];
  const breaches = [];
  let running = C.minInstances;
  for (let h=0; h<24; h++) {
    // Existing instances serve this hour. A scale-up requested now is available next hour.
    if (running * capacity * C.targetUtilization < traffic[h] * multiplier) breaches.push(h);
    available[h] = running;
    if (required[h] > running) running = required[h];
    else running = required[h]; // scale-down is immediate (documented assumption)
  }
  const peak = Math.max(...required);
  const fixed = Array(24).fill(peak);
  const fixedInstanceHours = fixed.reduce((a,b)=>a+b,0);
  const elasticInstanceHours = available.reduce((a,b)=>a+b,0);
  const wastePct = fixedInstanceHours ? money((fixedInstanceHours-elasticInstanceHours)/fixedInstanceHours*100) : 0;
  return { required, available, fixed, peak, breaches, wastePct, elasticInstanceHours, fixedInstanceHours };
}

export function estimate(w) {
  validateWorkload(w);
  const traffic = w.traffic.map(Number), users = Number(w.users);
  const storageGB = Number(w.storageGB), egressGB = Number(w.egressGB);
  const storageCost = money(storageGB * C.storagePerGBMonth);
  const transferCost = money(egressGB * C.egressPerGB);
  const trafficHours = traffic;
  const calcIaas = (size) => {
    const vm = C.iaas[size];
    const hourly = trafficHours.map(r => ceilInstances(r, vm.capacity) * vm.pricePerHour);
    const compute = money(hourly.reduce((a,b)=>a+b,0)*30);
    return { compute, storage: storageCost, transfer: transferCost, total: money(compute+storageCost+transferCost) };
  };
  const small = calcIaas("small"), medium = calcIaas("medium"), large = calcIaas("large");
  const peakSmall = Math.max(...traffic.map(r=>ceilInstances(r,C.iaas.small.capacity)));
  const reservedCompute = money(peakSmall * C.iaas.small.pricePerHour * (1-C.reservedDiscount) * C.monthHours);
  const reserved = { compute: reservedCompute, storage: storageCost, transfer: transferCost, total: money(reservedCompute+storageCost+transferCost) };
  const paasInstances = traffic.map(r=>ceilInstances(r,C.paas.capacity));
  const paasCompute = money(paasInstances.reduce((a,b)=>a+b,0)*C.paas.pricePerHour*30);
  const paas = { compute: paasCompute, storage: storageCost, transfer: transferCost, total: money(paasCompute+storageCost+transferCost) };
  const saasCompute = money(users*C.saas.pricePerUser);
  const saas = { compute: saasCompute, storage: storageCost, transfer: transferCost, total: money(saasCompute+storageCost+transferCost) };
  const onPremCompute = money(C.onPrem.capitalCost/C.onPrem.amortizationMonths+C.onPrem.monthlyUpkeep);
  const onPremise = { compute: onPremCompute, storage: storageCost, transfer: transferCost, total: money(onPremCompute+storageCost+transferCost) };
  const scaling = simulate(traffic,C.iaas.small.capacity);
  const fixedCost = money(scaling.fixedInstanceHours*C.iaas.small.pricePerHour*30);
  const elasticCost = money(scaling.elasticInstanceHours*C.iaas.small.pricePerHour*30);
  const options = { "On-demand IaaS (Small)":small, "Reserved IaaS (Small)":reserved, "PaaS":paas, "SaaS":saas, "On-premise":onPremise, "On-demand IaaS (Medium)":medium, "On-demand IaaS (Large)":large };
  const ranked = Object.entries(options).sort((a,b)=>a[1].total-b[1].total);
  const best = ranked[0];
  const mix = findMixed(traffic);
  const avgUtil = traffic.reduce((a,b)=>a+b,0) / 24;
  const avgCapacity = scaling.available.reduce((a,n)=>a+n*C.iaas.small.capacity*C.targetUtilization,0)/24;
  const utilization = avgCapacity ? Math.min(100,avgUtil/avgCapacity*100) : 0;
  const greenScore = Math.round(utilization);
  const recommendation = recommend(w);
  const costScore = best[1].total ? Math.round(Math.max(0,100*(1-best[1].total/Math.max(...Object.values(options).map(x=>x.total),1)))) : 100;
  const score = Math.max(0,Math.min(100,Math.round(40 + (recommendation.fit?20:0) + (100-scaling.wastePct)*0.2 + (100-scaling.breaches.length/24*100)*0.2)));
  return {
    recommendation, options, storageCost, transferCost, bestOption:best[0], bestMonthlyCost:best[1].total,
    savingsAdvisor:{ mixedPlan:mix, fixedPeakCost:fixedCost, elasticCost, estimatedSavings:money(Math.max(0,fixedCost-elasticCost)), savingsPercent:fixedCost?money(Math.max(0,(fixedCost-elasticCost)/fixedCost*100)):0 },
    scaling, green:{ score:greenScore, averageUtilization:money(utilization), unusedCapacity:money(100-utilization), note:"Utilization-based proxy only; not measured energy use or carbon emissions." },
    cloudWiseScore:score, trafficShock:simulate(traffic,C.iaas.small.capacity,Number(w.shockMultiplier||2)), assumptions:["30-day month = 720 hours.","70% target utilization and minimum one instance.","Scale-up takes one hour; scale-down is assumed immediate.","Reserved IaaS reserves peak small-VM capacity for all 720 hours.","On-premise monthly equivalent amortizes ₹2,40,000 over 36 months plus ₹3,000 upkeep."]
  };
}

function findMixed(traffic) {
  const demand = traffic.map(r=>ceilInstances(r,C.iaas.small.capacity));
  let best = { total:Infinity, reservedInstances:0, onDemandInstanceHours:0 };
  for(let reserved=0; reserved<=Math.max(...demand); reserved++){
    const onDemandHours=demand.reduce((sum,n)=>sum+Math.max(0,n-reserved),0);
    const total=money(reserved*C.iaas.small.pricePerHour*(1-C.reservedDiscount)*C.monthHours + onDemandHours*C.iaas.small.pricePerHour);
    if(total<best.total) best={total,reservedInstances:reserved,onDemandInstanceHours:onDemandHours};
  }
  return best;
}
function recommend(w) {
  const ready=Boolean(w.readyMadeSoftware), os=Boolean(w.osControl), campus=Boolean(w.campusData), publicAccess=Boolean(w.publicAccess), shared=Boolean(w.communityShared);
  const serviceModel=ready?"SaaS":os?"IaaS":"PaaS";
  const deploymentModel=campus?(publicAccess?"Hybrid":"Private"):(shared?"Community":"Public");
  const reasons=[
    ready?"Ready-made software is selected, so SaaS fits the requirement.":os?"OS-level control is required, so IaaS is recommended.":"A custom workload without OS-level control fits PaaS.",
    campus?(publicAccess?"Campus data must stay local while public access is needed, so Hybrid is suggested.":"Campus data must stay on campus, so Private is suggested."):shared?"The workload is shared by institutions, so Community is suggested.":"No campus data restriction is specified, so Public is suggested."
  ];
  return {serviceModel,deploymentModel,reasons,fit:true};
}
