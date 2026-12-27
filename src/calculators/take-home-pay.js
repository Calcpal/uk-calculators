import { define, gbp, pct } from '../element.js';
import { takeHomePay } from '../maths.js';
import { PAY } from '../rates.js';

const plans = Object.entries(PAY.studentLoans).filter(([id]) => id !== 'postgrad').map(([id, loan]) => [id, loan.name]);

define('calcpal-take-home-pay', {
  title: 'Take-home pay calculator',
  page: 'https://calcpal.co.uk/take-home-pay-calculator',
  rates: PAY,
  fields: [
    { name: 'salary', label: 'Yearly salary before tax', type: 'money', value: 30000 },
    { name: 'scotland', label: 'I live in Scotland', type: 'check', value: false },
    { name: 'pension', label: 'Pension contribution', type: 'percent', value: 5, hint: 'Percentage of your full salary.' },
    { name: 'pensionType', label: 'Pension type', type: 'select', value: 'workplace', options: [['workplace', 'Workplace pension (saves tax)'], ['sacrifice', 'Salary sacrifice (saves tax and NI)']] },
    { name: 'plan', label: 'Student loan', type: 'select', value: '', options: [['', 'None'], ...plans] },
    { name: 'postgrad', label: 'I also have a postgraduate loan', type: 'check', value: false },
  ],
  calculate(v) {
    const r = takeHomePay(v);
    const row = (label, year) => [label, gbp(year), gbp(year / 12), gbp(year / 52)];
    return {
      title: 'Your take-home pay',
      big: `${gbp(r.net / 12)} a month`,
      sub: `${gbp(r.net)} a year`,
      head: ['', 'Year', 'Month', 'Week'],
      rows: [
        row('Salary', r.gross),
        row('Income tax', -r.tax),
        row('National Insurance', -r.ni),
        ...(r.pension ? [row('Pension', -r.pension)] : []),
        ...(r.loan ? [row('Student loan', -r.loan)] : []),
        row('Take-home', r.net),
      ],
      note: r.gross ? `Your tax-free allowance is ${gbp(r.allowance)} and your highest income tax rate is ${pct(r.topRate)}.` : 'Enter a salary to see your take-home pay.',
      warn: r.adjusted > PAY.allowanceTaperStart && r.allowance > 0
        ? 'You lose £1 of tax-free allowance for every £2 you earn between £100,000 and £125,140. Paying more into a pension can win it back.' : undefined,
      data: r,
    };
  },
});
