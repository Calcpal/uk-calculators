import { define, gbp, pct } from '../element.js';
import { sellingFees } from '../maths.js';
import { SELLING } from '../rates.js';

const on = (...platforms) => (v) => platforms.includes(v.platform);
const ebayBusiness = (v) => v.platform === 'ebay' && v.seller === 'business';

function note(v, r) {
  if (!r.income) return 'Enter a sale price to see your fees and profit.';
  if (v.platform === 'vinted') {
    const { buyerFeeLow: low, buyerFeeHigh: high } = SELLING.vinted;
    const fee = (f) => gbp((v.price * f.rate) / 100 + f.fixed);
    return `Vinted takes no selling fee. The buyer pays Vinted's own fee on top, usually about ${fee(low)} to ${fee(high)} at this price, plus postage.`;
  }
  if (!r.totalFees) return 'You pay no selling fees on this sale.';
  const share = `Fees take ${pct((r.totalFees / r.income) * 100, 1)} of what the buyer pays you. Your profit margin is ${pct(r.margin, 1)}.`;
  return v.platform === 'depop' ? `Depop takes no selling fee, only payment processing. ${share}` : share;
}

define('calcpal-selling-fees', {
  title: 'Selling fees calculator',
  page: 'https://calcpal.co.uk/selling-fee-calculators',
  rates: SELLING,
  fields: [
    { name: 'platform', label: 'Where are you selling?', type: 'choice', value: 'ebay', options: [['ebay', 'eBay'], ['etsy', 'Etsy'], ['vinted', 'Vinted'], ['depop', 'Depop']] },
    { name: 'seller', label: 'I sell as a', type: 'choice', value: 'private', options: [['private', 'Private seller'], ['business', 'Business seller']], showIf: on('ebay') },
    { name: 'category', label: 'Category', type: 'select', value: 'everything-else', options: Object.entries(SELLING.ebay.categories).map(([id, c]) => [id, c.name]), showIf: ebayBusiness },
    { name: 'price', label: 'Sale price', type: 'money', value: 25 },
    { name: 'postage', label: 'Postage you charge the buyer', type: 'money', value: 3.5, showIf: on('ebay', 'etsy', 'depop') },
    { name: 'postageCost', label: 'What postage costs you', type: 'money', value: 3.5, showIf: on('ebay', 'etsy', 'depop') },
    { name: 'itemCost', label: 'What the item cost you', type: 'money', value: 0, hint: 'Leave at 0 if you already owned it.' },
    { name: 'adRate', label: 'Promoted listing rate', type: 'percent', value: 0, showIf: on('ebay') },
    { name: 'offsiteAds', label: 'Sold through Etsy Offsite Ads?', type: 'select', value: '0', options: [['0', 'No'], ['15', 'Yes, at 15% (shops under US$10,000 a year)'], ['12', 'Yes, at 12% (shops over US$10,000 a year)']], showIf: on('etsy') },
    { name: 'bump', label: 'Spent on Bumps', type: 'money', value: 0, showIf: on('vinted') },
    { name: 'boosted', label: 'Sold through a Boosted listing', type: 'check', value: false, showIf: on('depop') },
    { name: 'addVat', label: 'Add VAT to the fees', type: 'check', value: true, hint: 'eBay business and Etsy fees are quoted before VAT.', showIf: (v) => v.platform === 'etsy' || ebayBusiness(v) },
  ],
  calculate(v) {
    const r = sellingFees({ ...v, business: v.seller === 'business', offsiteAds: Number(v.offsiteAds) });
    return {
      title: 'Your profit',
      big: gbp(r.profit),
      rows: [
        ['Buyer pays you', gbp(r.income)],
        ...r.fees.map(([label, amount]) => [label, gbp(-amount)]),
        ...(r.postageCost ? [['Postage', gbp(-r.postageCost)]] : []),
        ...(r.itemCost ? [['Item cost', gbp(-r.itemCost)]] : []),
        ['Profit', gbp(r.profit)],
      ],
      note: note(v, r),
      data: r,
    };
  },
});
