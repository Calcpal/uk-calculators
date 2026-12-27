import { define, gbp } from '../element.js';
import { vat } from '../maths.js';
import { VAT } from '../rates.js';

define('calcpal-vat', {
  title: 'VAT calculator',
  page: 'https://calcpal.co.uk/vat-calculator',
  fields: [
    { name: 'amount', label: 'Amount', type: 'money', value: 100 },
    { name: 'mode', label: 'I want to', type: 'choice', value: 'add', options: [['add', 'Add VAT'], ['remove', 'Remove VAT']] },
    { name: 'rate', label: 'VAT rate', type: 'select', value: String(VAT.standard), options: [[String(VAT.standard), `${VAT.standard}% (standard rate)`], [String(VAT.reduced), `${VAT.reduced}% (reduced rate)`], ['other', 'Another rate']] },
    { name: 'otherRate', label: 'Your rate', type: 'percent', value: 15, showIf: (v) => v.rate === 'other' },
  ],
  calculate({ amount, mode, rate, otherRate }) {
    const used = rate === 'other' ? otherRate : Number(rate);
    const r = vat(amount, used, mode);
    return {
      title: mode === 'add' ? 'Price including VAT' : 'Price before VAT',
      big: gbp(mode === 'add' ? r.gross : r.net),
      rows: [['Before VAT', gbp(r.net)], [`VAT at ${used}%`, gbp(r.vat)], ['Including VAT', gbp(r.gross)]],
      data: r,
    };
  },
});
