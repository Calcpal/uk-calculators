import { define, gbp, pct } from '../element.js';
import { stampDuty } from '../maths.js';
import { PROPERTY } from '../rates.js';

const pounds = (n) => `£${Math.round(n).toLocaleString('en-GB')}`;

define('calcpal-stamp-duty', {
  title: 'Stamp duty calculator',
  page: 'https://calcpal.co.uk/stamp-duty-calculator',
  rates: PROPERTY,
  fields: [
    { name: 'price', label: 'Property price', type: 'money', value: 300000 },
    { name: 'nation', label: 'Where is the property?', type: 'select', value: 'england', options: [['england', 'England or Northern Ireland'], ['scotland', 'Scotland'], ['wales', 'Wales']] },
    { name: 'buyer', label: 'I am', type: 'choice', value: 'mover', options: [['first', 'A first-time buyer'], ['mover', 'Moving home'], ['additional', 'Buying an extra property']] },
    { name: 'nonResident', label: "I'm not a UK resident", type: 'check', value: false, showIf: (v) => v.nation === 'england' },
  ],
  calculate(v) {
    const r = stampDuty(v);
    return {
      title: r.taxName,
      big: gbp(r.total),
      sub: `${pct(r.effectiveRate)} of the price`,
      rows: [
        ...r.parts.map((p) => [`${pounds(p.from)} to ${pounds(p.to)} at ${pct(p.rate)}`, gbp(p.charge)]),
        ...(r.supplement ? [['Additional Dwelling Supplement', gbp(r.supplement)]] : []),
        ['Total', gbp(r.total)],
      ],
      note: r.notes.join(' '),
      data: r,
    };
  },
});
