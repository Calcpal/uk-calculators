/** The sums behind each calculator. Plain functions with no page code, so you can use them on their own. */
import { PAY, PROPERTY, SELLING } from './rates.js';

const pennies = (n) => Math.round(n * 100) / 100;

/** Charge each slice of `amount` at the rate for its band. `add` is an extra rate on every band. */
export function banded(amount, bands, add = 0) {
  const parts = [];
  let from = 0;
  for (const [limit, rate] of bands) {
    if (amount <= from) break;
    const to = Math.min(amount, limit ?? Infinity);
    parts.push({ from, to, rate: rate + add, charge: ((to - from) * (rate + add)) / 100 });
    from = to;
  }
  return { total: parts.reduce((sum, p) => sum + p.charge, 0), parts };
}

export function personalAllowance(income) {
  const lost = Math.max(0, Math.floor((income - PAY.allowanceTaperStart) / 2));
  return Math.max(0, PAY.personalAllowance - lost);
}

export function incomeTax(income, scotland = false) {
  const allowance = personalAllowance(income);
  const { total, parts } = banded(Math.max(0, income - allowance), scotland ? PAY.bandsScotland : PAY.bands);
  return { tax: total, allowance, topRate: parts.length ? parts[parts.length - 1].rate : 0 };
}

export function nationalInsurance(earnings) {
  const { primaryThreshold, upperEarningsLimit, mainRate, upperRate } = PAY.ni;
  const main = Math.max(0, Math.min(earnings, upperEarningsLimit) - primaryThreshold);
  const upper = Math.max(0, earnings - upperEarningsLimit);
  return (main * mainRate + upper * upperRate) / 100;
}

export function studentLoan(earnings, plan = '', postgrad = false) {
  const due = (loan) => (loan ? (Math.max(0, earnings - loan.threshold) * loan.rate) / 100 : 0);
  return due(PAY.studentLoans[plan]) + (postgrad ? due(PAY.studentLoans.postgrad) : 0);
}

/**
 * Yearly take-home pay for an employee.
 * pensionType 'sacrifice' lowers tax, National Insurance and student loan; 'workplace' lowers income tax only.
 */
export function takeHomePay({ salary, scotland = false, pension = 0, pensionType = 'workplace', plan = '', postgrad = false }) {
  const pensionPaid = (salary * Math.min(100, pension)) / 100;
  const niPay = pensionType === 'sacrifice' ? salary - pensionPaid : salary;
  const { tax, allowance, topRate } = incomeTax(salary - pensionPaid, scotland);
  const ni = nationalInsurance(niPay);
  const loan = studentLoan(niPay, plan, postgrad);
  return { gross: salary, tax, ni, pension: pensionPaid, loan, net: salary - pensionPaid - tax - ni - loan, allowance, topRate, adjusted: salary - pensionPaid };
}

export function vat(amount, rate, mode = 'add') {
  const net = mode === 'add' ? amount : amount / (1 + rate / 100);
  const gross = mode === 'add' ? amount * (1 + rate / 100) : amount;
  return { net, vat: gross - net, gross };
}

/** Tax on buying a home. nation: england (also Northern Ireland), scotland, wales. buyer: first, mover, additional. */
export function stampDuty({ price, nation = 'england', buyer = 'mover', nonResident = false }) {
  const notes = [];
  let taxName;
  let result;
  let supplement = 0;

  if (nation === 'scotland') {
    const r = PROPERTY.scotland;
    taxName = 'Land and Buildings Transaction Tax';
    result = banded(price, buyer === 'first' ? r.firstTime : r.standard);
    if (buyer === 'first') notes.push('First-time buyer relief raises the 0% band to £175,000.');
    if (buyer === 'additional' && price >= r.supplementFrom) {
      supplement = (price * r.additionalSupplement) / 100;
      notes.push(`Includes the ${r.additionalSupplement}% Additional Dwelling Supplement on the whole price.`);
    }
  } else if (nation === 'wales') {
    const r = PROPERTY.wales;
    taxName = 'Land Transaction Tax';
    result = banded(price, buyer === 'additional' ? r.higher : r.main);
    if (buyer === 'first') notes.push('Wales has no first-time buyer relief, but the 0% band runs to £225,000 for anyone buying their only home.');
    if (buyer === 'additional') notes.push('Uses the higher rates for additional properties.');
  } else {
    const r = PROPERTY.england;
    taxName = 'Stamp Duty Land Tax';
    const abroad = nonResident ? r.nonResidentSurcharge : 0;
    const extraHome = buyer === 'additional' && price >= r.surchargeFrom ? r.additionalSurcharge : 0;
    if (buyer === 'first' && price <= r.firstTimeMax) {
      result = banded(price, r.firstTime, abroad);
      notes.push('Includes first-time buyer relief: 0% up to £300,000, then 5% up to £500,000.');
    } else {
      result = banded(price, r.standard, extraHome + abroad);
      if (buyer === 'first') notes.push('The price is over £500,000, so first-time buyer relief does not apply.');
      if (extraHome) notes.push(`Includes the extra ${extraHome}% for additional properties.`);
    }
    if (abroad) notes.push(`Includes the extra ${abroad}% for buyers who are not UK residents.`);
  }

  const total = result.total + supplement;
  return { taxName, total, parts: result.parts, supplement, notes, effectiveRate: price > 0 ? (total / price) * 100 : 0 };
}

/**
 * Fees and profit on one sale.
 * platform: ebay, etsy, vinted, depop. `fees` comes back as [label, amount] pairs.
 */
export function sellingFees({
  platform, price, postage = 0, postageCost = 0, itemCost = 0, addVat = true,
  business = false, category = 'everything-else', adRate = 0, offsiteAds = 0, bump = 0, boosted = false,
}) {
  // Vinted buyers pay the postage themselves, so it never passes through the seller.
  const income = platform === 'vinted' ? price : price + postage;
  const fees = [];
  let chargeVat = false;

  if (income > 0) {
    if (platform === 'ebay') {
      const r = SELLING.ebay;
      if (business) {
        const { tiers } = r.categories[category] ?? r.categories['everything-else'];
        fees.push(['Final value fee', banded(income, tiers).total]);
        fees.push(['Per-order fee', income > r.perOrderThreshold ? r.perOrderLarge : r.perOrderSmall]);
        fees.push([`Regulatory operating fee (${r.regulatoryRate}%)`, (income * r.regulatoryRate) / 100]);
        chargeVat = addVat;
      }
      if (adRate > 0) fees.push([`Promoted listing (${adRate}%)`, (income * adRate) / 100]);
    } else if (platform === 'etsy') {
      const r = SELLING.etsy;
      fees.push(['Listing fee (US$0.20)', r.listingFee]);
      fees.push([`Transaction fee (${r.transactionRate}%)`, (income * r.transactionRate) / 100]);
      fees.push([`Payment processing (${r.processingRate}% + ${r.processingFixed * 100}p)`, (income * r.processingRate) / 100 + r.processingFixed]);
      fees.push([`Regulatory operating fee (${r.regulatoryRate}%)`, (income * r.regulatoryRate) / 100]);
      if (offsiteAds > 0) fees.push([`Offsite Ads (${offsiteAds}%)`, Math.min((income * offsiteAds) / 100, r.offsiteAdsCap)]);
      chargeVat = addVat;
    } else if (platform === 'depop') {
      const r = SELLING.depop;
      fees.push([`Payment processing (${r.processingRate}% + ${r.processingFixed * 100}p)`, (income * r.processingRate) / 100 + r.processingFixed]);
      if (boosted) fees.push([`Boosted listing (${r.boostRate}%)`, (price * r.boostRate) / 100]);
    }
  }
  if (platform === 'vinted' && bump > 0) fees.push(['Bump or other promotion', bump]);

  const charged = fees.map(([label, amount]) => [label, pennies(amount)]).filter(([, amount]) => amount > 0);
  if (chargeVat) {
    const net = charged.reduce((sum, [, amount]) => sum + amount, 0);
    charged.push([`VAT on fees (${SELLING.vatRate}%)`, pennies((net * SELLING.vatRate) / 100)]);
  }
  const totalFees = pennies(charged.reduce((sum, [, amount]) => sum + amount, 0));
  const postagePaid = platform === 'vinted' ? 0 : postageCost;
  const profit = pennies(income - totalFees - postagePaid - itemCost);
  return { income, fees: charged, totalFees, postageCost: postagePaid, itemCost, profit, margin: income > 0 ? (profit / income) * 100 : 0 };
}
