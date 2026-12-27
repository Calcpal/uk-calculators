import test from 'node:test';
import assert from 'node:assert/strict';
import { takeHomePay, personalAllowance, vat, stampDuty, sellingFees } from '../src/maths.js';

const near = (actual, expected, message) => assert.ok(Math.abs(actual - expected) < 0.005, `${message ?? 'value'}: expected ${expected}, got ${actual}`);

test('take-home pay on £30,000 with no pension or loan', () => {
  const r = takeHomePay({ salary: 30000 });
  near(r.tax, 3486); // (30,000 - 12,570) at 20%
  near(r.ni, 1394.4); // (30,000 - 12,570) at 8%
  near(r.net, 25119.6);
});

test('higher rate tax and National Insurance on £60,000', () => {
  const r = takeHomePay({ salary: 60000 });
  near(r.tax, 11432); // 37,700 at 20% + 9,730 at 40%
  near(r.ni, 3210.6); // 37,700 at 8% + 9,730 at 2%
});

test('personal allowance shrinks above £100,000 and is gone at £125,140', () => {
  assert.equal(personalAllowance(100000), 12570);
  assert.equal(personalAllowance(110000), 7570);
  assert.equal(personalAllowance(125140), 0);
  assert.equal(personalAllowance(500000), 0);
});

test('Scottish income tax on £30,000', () => {
  // 3,967 at 19% + 12,989 at 20% + 474 at 21%
  near(takeHomePay({ salary: 30000, scotland: true }).tax, 3451.07);
});

test('salary sacrifice saves National Insurance, a workplace pension does not', () => {
  const work = takeHomePay({ salary: 40000, pension: 5 });
  const sacrifice = takeHomePay({ salary: 40000, pension: 5, pensionType: 'sacrifice' });
  near(work.tax, sacrifice.tax);
  near(sacrifice.net - work.net, 160); // 8% of the £2,000 pension
});

test('student loan and postgraduate loan are both taken', () => {
  near(takeHomePay({ salary: 35000, plan: 'plan2' }).loan, 505.35); // 5,615 at 9%
  near(takeHomePay({ salary: 35000, plan: 'plan2', postgrad: true }).loan, 1345.35); // + 14,000 at 6%
  assert.equal(takeHomePay({ salary: 20000, plan: 'plan5', postgrad: true }).loan, 0);
});

test('VAT added and removed', () => {
  near(vat(100, 20).gross, 120);
  near(vat(120, 20, 'remove').net, 100);
  near(vat(50, 5).vat, 2.5);
  assert.equal(vat(80, 0, 'remove').net, 80);
});

test('stamp duty in England', () => {
  near(stampDuty({ price: 295000 }).total, 4750); // GOV.UK's own example
  near(stampDuty({ price: 500000, buyer: 'first' }).total, 10000);
  near(stampDuty({ price: 500001, buyer: 'first' }).total, 15000.05); // over the limit, so no relief
  near(stampDuty({ price: 300000, buyer: 'additional' }).total, 20000);
  near(stampDuty({ price: 300000, nonResident: true }).total, 11000);
  assert.equal(stampDuty({ price: 39999, buyer: 'additional' }).total, 0);
});

test('stamp duty in Scotland and Wales', () => {
  near(stampDuty({ price: 300000, nation: 'scotland' }).total, 4600);
  near(stampDuty({ price: 300000, nation: 'scotland', buyer: 'first' }).total, 4000);
  near(stampDuty({ price: 300000, nation: 'scotland', buyer: 'additional' }).total, 28600);
  near(stampDuty({ price: 300000, nation: 'wales' }).total, 4500);
  near(stampDuty({ price: 300000, nation: 'wales', buyer: 'additional' }).total, 19950);
});

test('eBay fees', () => {
  assert.equal(sellingFees({ platform: 'ebay', price: 25, postage: 3.5 }).totalFees, 0); // private seller
  const r = sellingFees({ platform: 'ebay', price: 100, business: true });
  assert.deepEqual(r.fees, [['Final value fee', 12.9], ['Per-order fee', 0.4], ['Regulatory operating fee (0.35%)', 0.35], ['VAT on fees (20%)', 2.73]]);
  // Bands: 12.9% of 800, then 7% of 200
  assert.equal(sellingFees({ platform: 'ebay', price: 1000, business: true, category: 'handbags', addVat: false }).fees[0][1], 117.2);
});

test('Etsy, Vinted and Depop fees', () => {
  // 0.16 + 6.5% + (4% + 0.20) + 0.48% of £20, plus VAT
  near(sellingFees({ platform: 'etsy', price: 20 }).totalFees, 3.07);
  near(sellingFees({ platform: 'etsy', price: 1000, offsiteAds: 15, addVat: false }).fees.at(-1)[1], 75); // capped
  const vinted = sellingFees({ platform: 'vinted', price: 20, postage: 5, postageCost: 5, itemCost: 8 });
  assert.equal(vinted.profit, 12);
  near(sellingFees({ platform: 'depop', price: 20 }).totalFees, 0.88);
});

test('empty and huge amounts never give NaN', () => {
  for (const n of [0, 1e12]) {
    assert.ok(Number.isFinite(takeHomePay({ salary: n, pension: 100, pensionType: 'sacrifice' }).net));
    assert.ok(Number.isFinite(stampDuty({ price: n, nation: 'wales' }).effectiveRate));
    for (const platform of ['ebay', 'etsy', 'vinted', 'depop']) assert.ok(Number.isFinite(sellingFees({ platform, price: n, business: true }).margin));
  }
});
