# Free UK calculators for any website

Four calculators you can add to your own site with two lines of HTML. They are free for any use, including business sites, with no sign-up and no account.

![Take-home pay calculator showing £30,000 a year](docs/take-home-pay.png)

| Calculator | Tag | What it covers |
| --- | --- | --- |
| Take-home pay | `<calcpal-take-home-pay>` | Income tax, National Insurance, pension and student loans for 2026/27, including Scottish rates |
| VAT | `<calcpal-vat>` | Add or remove VAT at 20%, 5% or your own rate |
| Stamp duty | `<calcpal-stamp-duty>` | England and Northern Ireland, Scotland (LBTT) and Wales (LTT), with first-time buyer and extra property rates |
| Selling fees | `<calcpal-selling-fees>` | Fees and profit on eBay, Etsy, Vinted and Depop |

## Add one to your site

Paste this where you want the calculator to appear:

```html
<script src="https://cdn.jsdelivr.net/gh/Calcpal/uk-calculators@main/dist/calcpal-vat.js" defer></script>
<calcpal-vat></calcpal-vat>
```

Swap `calcpal-vat` for any tag in the table, in all three places. To use several on one page, load `calcpal-all.js` once instead.

The site builder you use needs to allow custom HTML with scripts. In WordPress that is the Custom HTML block, though some hosts and plans remove scripts.

**Prefer to host it yourself?** Download the file you need from [`dist/`](dist), upload it to your site and point `src` at it. Nothing else is needed.

### Which way stays up to date?

- **The link above** always serves the latest version, so new rates reach your page within a day or so of being published here.
- **A file you host yourself** stays as it is until you replace it.

Each calculator with rates that change shows the date they were checked. After the tax year ends (or six months, for selling fees) it tells visitors that the figures may be out of date.

## Make it match your site

```html
<calcpal-take-home-pay
  heading="What will you take home?"
  salary="42000"
  plan="plan2"
  style="--calcpal-accent: #1d4ed8"
></calcpal-take-home-pay>
```

| Attribute | What it does |
| --- | --- |
| `heading` | Changes the title. Use `heading=""` for no title |
| `theme="dark"` | Dark version |
| `credit="off"` | Removes the CalcPal credit |

| CSS property | Default |
| --- | --- |
| `--calcpal-accent` | `#0f766e` |
| `--calcpal-on-accent` | `#ffffff` (text on the accent colour) |
| `--calcpal-background`, `--calcpal-panel` | `#ffffff`, `#e7f5f3` |
| `--calcpal-text`, `--calcpal-muted`, `--calcpal-line` | `#1f2933`, `#586470`, `#ccd5db` |
| `--calcpal-radius` | `14px` |
| `--calcpal-font` | The visitor's system font |

Your site's own styles can't break the calculator, and its styles can't leak into your page.

### Starting values

| Calculator | Attributes |
| --- | --- |
| Take-home pay | `salary`, `scotland`, `pension` (%), `pension-type` (`workplace`, `sacrifice`), `plan` (`plan1`, `plan2`, `plan4`, `plan5`), `postgrad` |
| VAT | `amount`, `mode` (`add`, `remove`), `rate` (`20`, `5`, `other`), `other-rate` |
| Stamp duty | `price`, `nation` (`england`, `scotland`, `wales`), `buyer` (`first`, `mover`, `additional`), `non-resident` |
| Selling fees | `platform` (`ebay`, `etsy`, `vinted`, `depop`), `seller` (`private`, `business`), `category`, `price`, `postage`, `postage-cost`, `item-cost`, `ad-rate`, `offsite-ads` (`0`, `12`, `15`), `bump`, `boosted`, `add-vat="off"` |

## The credit link

Each calculator says "Free calculator by CalcPal" at the bottom. Keep it if you'd like to say thanks, or remove it with `credit="off"`. You don't need to ask. The link is marked `nofollow`, which tells search engines not to count it as a recommendation.

## Privacy

Everything is worked out in the visitor's browser. The calculators set no cookies, store nothing and send nothing. If you use the jsDelivr link, your visitors' browsers download the file from jsDelivr.

## For developers

Each calculator sends a `calcpal:change` event with the inputs and the result:

```js
document.querySelector('calcpal-vat').addEventListener('calcpal:change', (e) => console.log(e.detail.values, e.detail.result));
```

The sums are plain functions in [`src/maths.js`](src/maths.js), and every rate, with its official source, is in [`src/rates.js`](src/rates.js).

```sh
npm install
npm test
npm run build   # writes dist/
```

`index.html` is a try-it page with a code builder. Open it in a browser after building.

Found a wrong figure? Please open an issue with a link to the official source.

## What the results are not

They are estimates, not financial, tax or legal advice. Take-home pay is worked out for a whole year, so a single payslip can differ by a few pence or more, for example in a month with a bonus. Selling fees can change at any time.

## Licence

[MIT](LICENSE). The CalcPal name and logo aren't part of the licence, so please don't present your site as CalcPal.

Made by [CalcPal](https://calcpal.co.uk), which has more free UK calculators.
