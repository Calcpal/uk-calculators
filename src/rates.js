/**
 * Every rate and fee the calculators use, with its source and the date it was checked.
 * When something changes, edit this file, run `npm test` and `npm run build`, and nothing else needs touching.
 *
 * A band list is [upper limit, rate %]. `null` means no upper limit.
 */

/**
 * Income tax, National Insurance and student loans, 6 April 2026 to 5 April 2027.
 * https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027
 */
export const PAY = {
  label: '2026/27 tax year',
  checked: '2026-12-07',
  validUntil: '2027-04-05',
  personalAllowance: 12570,
  /** The allowance falls by £1 for every £2 of income above this. */
  allowanceTaperStart: 100000,
  /** Bands of taxable income, after the personal allowance. */
  bands: [[37700, 20], [125140, 40], [null, 45]],
  bandsScotland: [[3967, 19], [16956, 20], [31092, 21], [62430, 42], [125140, 45], [null, 48]],
  ni: { primaryThreshold: 12570, upperEarningsLimit: 50270, mainRate: 8, upperRate: 2 },
  studentLoans: {
    plan1: { name: 'Plan 1', threshold: 26900, rate: 9 },
    plan2: { name: 'Plan 2', threshold: 29385, rate: 9 },
    plan4: { name: 'Plan 4 (Scotland)', threshold: 33795, rate: 9 },
    plan5: { name: 'Plan 5', threshold: 25000, rate: 9 },
    postgrad: { name: 'Postgraduate loan', threshold: 21000, rate: 6 },
  },
};

/** https://www.gov.uk/vat-rates */
export const VAT = { standard: 20, reduced: 5 };

/**
 * Tax on buying a home.
 * England and Northern Ireland: https://www.gov.uk/stamp-duty-land-tax/residential-property-rates
 * Scotland: https://www.gov.scot/publications/scottish-budget-2026-2027-scottish-tax-ready-reckoners/pages/4/
 * Wales: https://gov.wales/land-transaction-tax-rates-and-bands
 */
export const PROPERTY = {
  label: '2026/27 rates',
  checked: '2026-12-07',
  validUntil: '2027-04-05',
  england: {
    standard: [[125000, 0], [250000, 2], [925000, 5], [1500000, 10], [null, 12]],
    firstTime: [[300000, 0], [500000, 5]],
    firstTimeMax: 500000,
    additionalSurcharge: 5,
    nonResidentSurcharge: 2,
    surchargeFrom: 40000,
  },
  scotland: {
    standard: [[145000, 0], [250000, 2], [325000, 5], [750000, 10], [null, 12]],
    firstTime: [[175000, 0], [250000, 2], [325000, 5], [750000, 10], [null, 12]],
    /** Additional Dwelling Supplement, on the whole price. */
    additionalSupplement: 8,
    supplementFrom: 40000,
  },
  wales: {
    main: [[225000, 0], [400000, 6], [750000, 7.5], [1500000, 10], [null, 12]],
    higher: [[180000, 5], [250000, 8.5], [400000, 10], [750000, 12.5], [1500000, 15], [null, 17]],
  },
};

/**
 * UK marketplace selling fees. Platforms can change these at any time, so check them every few months.
 * eBay business: https://www.ebay.co.uk/help/selling/fees-credits-invoices/fees-business-sellers-activated-managed-payments?id=4809
 * eBay private:  https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4364
 * Etsy:          https://www.etsy.com/uk/legal/fees/
 * Vinted:        https://www.vinted.co.uk/help/373-is-selling-on-vinted-free and https://www.vinted.co.uk/help/342
 * Depop:         https://depophelp.zendesk.com/hc/en-gb/articles/360001791127
 */
export const SELLING = {
  label: 'UK fees',
  checked: '2026-12-09',
  validUntil: '2027-06-09',
  vatRate: 20,
  ebay: {
    perOrderSmall: 0.3,
    perOrderLarge: 0.4,
    /** Orders above this pay the larger per-order fee. */
    perOrderThreshold: 10,
    regulatoryRate: 0.35,
    categories: {
      'everything-else': { name: 'Most other categories (Everything Else)', tiers: [[null, 12.9]] },
      clothes: { name: 'Clothes, Shoes & Accessories', tiers: [[null, 11.9]] },
      'trainers-100': { name: 'Trainers priced £100 or more', tiers: [[null, 7]] },
      handbags: { name: "Women's Bags & Handbags", tiers: [[800, 12.9], [null, 7]] },
      'antiques-art': { name: 'Antiques or Art', tiers: [[null, 10.9]] },
      baby: { name: 'Baby', tiers: [[null, 10.9]] },
      books: { name: 'Books, Comics & Magazines', tiers: [[null, 9.9]] },
      business: { name: 'Business, Office & Industrial', tiers: [[null, 12.5]] },
      collectables: { name: 'Collectables', tiers: [[null, 10.9]] },
      computers: { name: 'Computers, Tablets & Networking (accessories)', tiers: [[null, 9.9]] },
      laptops: { name: 'Laptops, Desktops & Tablets', tiers: [[1000, 6.9], [null, 3]] },
      crafts: { name: 'Crafts', tiers: [[null, 12.9]] },
      garden: { name: 'Garden & Patio', tiers: [[null, 10.9]] },
      'health-beauty': { name: 'Health & Beauty', tiers: [[null, 10.9]] },
      home: { name: 'Home, Furniture & DIY', tiers: [[500, 11.9], [null, 7.9]] },
      jewellery: { name: 'Jewellery', tiers: [[1000, 14.9], [null, 4]] },
      watches: { name: 'Watches', tiers: [[750, 12.9], [null, 3]] },
      phones: { name: 'Mobile & Smart Phones', tiers: [[1000, 6.9], [null, 3]] },
      'music-films': { name: 'Music, Films & TV', tiers: [[null, 9.9]] },
      pets: { name: 'Pet Supplies', tiers: [[null, 12.9]] },
      sport: { name: 'Sporting Goods', tiers: [[null, 10.9]] },
      toys: { name: 'Toys & Games', tiers: [[null, 10.9]] },
      'vehicle-parts': { name: 'Vehicle Parts & Accessories', tiers: [[750, 9.5], [null, 3]] },
      'video-games': { name: 'Video Games', tiers: [[null, 9.9]] },
      consoles: { name: 'Video Game Consoles', tiers: [[400, 6.9], [null, 2]] },
    },
  },
  etsy: {
    /** US$0.20 in pounds, so it moves a little with the exchange rate. */
    listingFee: 0.16,
    transactionRate: 6.5,
    processingRate: 4,
    processingFixed: 0.2,
    regulatoryRate: 0.48,
    /** US$100 in pounds, approximate. */
    offsiteAdsCap: 75,
  },
  vinted: {
    /** Paid by the buyer, not the seller. */
    buyerFeeLow: { rate: 3, fixed: 0.3 },
    buyerFeeHigh: { rate: 8, fixed: 0.8 },
  },
  depop: {
    processingRate: 2.9,
    processingFixed: 0.3,
    boostRate: 12,
    /** Paid by the buyer, not the seller. */
    buyerFeeMax: { rate: 5, fixed: 1 },
  },
};
