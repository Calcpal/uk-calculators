/** The shared shell: turns a list of fields and a calculate function into a custom element. */
import css from './style.css';

export const gbp = (n) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(Math.round(n * 100) / 100 || 0);
export const pct = (n, dp = 2) => `${n.toLocaleString('en-GB', { maximumFractionDigits: dp })}%`;
const longDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Make an element: h('p', { class: 'x' }, 'text', child). Text is always added as text, never as HTML. */
function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === false) continue;
    node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.filter((c) => c != null));
  return node;
}

const attributeName = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function control(field, start) {
  const { name, label, type, options, hint } = field;
  const hintId = hint && `${name}-hint`;
  const hintNode = hint && h('p', { class: 'hint', id: hintId }, hint);

  if (type === 'choice') {
    const buttons = options.map(([value, text]) =>
      h('label', {}, h('input', { type: 'radio', name, value, checked: value === start }), h('span', {}, text)));
    return h('fieldset', { class: 'field', 'aria-describedby': hintId }, h('legend', {}, label), h('div', { class: 'choices' }, ...buttons), hintNode);
  }
  if (type === 'check') {
    return h('div', { class: 'field check' }, h('label', {}, h('input', { type: 'checkbox', name, checked: start, 'aria-describedby': hintId }), h('span', {}, label)), hintNode);
  }
  let input;
  if (type === 'select') {
    input = h('select', { id: name, name, 'aria-describedby': hintId },
      ...options.map(([value, text]) => h('option', { value, selected: value === start }, text)));
  } else {
    const box = h('input', { id: name, name, type: 'number', inputmode: 'decimal', min: 0, max: type === 'percent' ? 100 : undefined, step: field.step ?? 'any', value: start, 'aria-describedby': hintId });
    input = h('div', { class: 'unit' }, type === 'money' ? h('span', { 'aria-hidden': 'true' }, '£') : null, box, type === 'percent' ? h('span', { 'aria-hidden': 'true' }, '%') : null);
  }
  return h('div', { class: 'field' }, h('label', { for: name }, label), input, hintNode);
}

/**
 * define('calcpal-vat', { title, page, rates, fields, calculate })
 *
 * fields:    { name, label, type: money | percent | select | choice | check, value, options, hint, showIf }
 * calculate: gets the field values, returns { title, big, sub, head, rows, note, warn }
 */
export function define(tag, spec) {
  if (typeof customElements === 'undefined' || customElements.get(tag)) return;

  customElements.define(tag, class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({ mode: 'open' });
      // A constructed stylesheet also works on sites whose security policy blocks inline styles.
      if ('adoptedStyleSheets' in Document.prototype && 'replaceSync' in CSSStyleSheet.prototype) {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(css);
        root.adoptedStyleSheets = [sheet];
      } else {
        root.append(h('style', {}, css));
      }

      this.fieldNodes = spec.fields.map((field) => [field, control(field, this.startValue(field))]);
      this.form = h('form', { novalidate: true }, ...this.fieldNodes.map(([, node]) => node));
      // Only the headline is announced by screen readers, not the whole table on every key press.
      this.headline = h('div', { role: 'status' });
      this.details = h('div', { class: 'scroll' });

      const heading = this.getAttribute('heading') ?? spec.title;
      root.append(h('section', { class: 'card', 'aria-label': heading || spec.title },
        heading ? h('h2', {}, heading) : null,
        h('div', { class: 'columns' }, this.form, h('div', { class: 'result' }, this.headline, this.details)),
        this.footer()));

      this.form.addEventListener('submit', (e) => e.preventDefault());
      this.form.addEventListener('input', () => this.update());
      this.form.addEventListener('change', () => this.update());
      this.update();
    }

    /** A field's starting value: the element's attribute if it has a usable one, otherwise the default. */
    startValue(field) {
      const given = this.getAttribute(attributeName(field.name));
      if (given === null) return field.value;
      if (field.type === 'check') return !['false', '0', 'no', 'off'].includes(given.toLowerCase());
      if (field.options) return field.options.some(([value]) => value === given) ? given : field.value;
      const n = parseFloat(given);
      return Number.isFinite(n) && n >= 0 ? n : field.value;
    }

    get values() {
      const out = {};
      for (const { name, type } of spec.fields) {
        const el = this.form.elements.namedItem(name);
        if (type === 'check') out[name] = el.checked;
        else if (type === 'money' || type === 'percent') {
          const n = Math.max(0, parseFloat(el.value) || 0);
          out[name] = type === 'percent' ? Math.min(100, n) : n;
        } else out[name] = el.value;
      }
      return out;
    }

    update() {
      const values = this.values;
      for (const [field, node] of this.fieldNodes) node.hidden = field.showIf ? !field.showIf(values) : false;
      const r = spec.calculate(values);
      const cells = (row, tagName) => row.map((text, i) => h(i ? tagName : 'th', { scope: tagName === 'th' ? 'col' : i ? undefined : 'row' }, text));
      this.headline.replaceChildren(
        h('p', { class: 'result-title' }, r.title),
        h('p', { class: 'big' }, r.big),
        ...(r.sub ? [h('p', { class: 'sub' }, r.sub)] : []),
      );
      this.details.replaceChildren(
        h('table', { class: r.head ? 'wide' : undefined },
          ...(r.head ? [h('thead', {}, h('tr', {}, ...cells(r.head, 'th')))] : []),
          h('tbody', {}, ...r.rows.map((row) => h('tr', {}, ...cells(row, 'td'))))),
        ...(r.note ? [h('p', { class: 'note' }, r.note)] : []),
        ...(r.warn ? [h('p', { class: 'note warn' }, r.warn)] : []),
      );
      this.dispatchEvent(new CustomEvent('calcpal:change', { bubbles: true, detail: { values, result: r.data } }));
    }

    footer() {
      const { rates } = spec;
      const foot = h('div', { class: 'foot' });
      if (rates) {
        const outOfDate = Date.now() > Date.parse(`${rates.validUntil}T23:59:59Z`);
        foot.append(outOfDate
          ? h('p', { class: 'stale' }, `These figures were checked on ${longDate(rates.checked)} and may be out of date.`)
          : h('p', {}, `${rates.label}, checked ${longDate(rates.checked)}. Estimates only.`));
      }
      if (this.getAttribute('credit') !== 'off') {
        // nofollow: a credit people can keep or remove, not a link meant to influence search rankings.
        foot.append(h('p', {}, 'Free calculator by ', h('a', { href: spec.page, rel: 'nofollow noopener', target: '_blank' }, 'CalcPal')));
      }
      return foot;
    }
  });
}
