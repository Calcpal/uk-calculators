/*! CalcPal UK calculators 1.0.0 | MIT licence | https://github.com/Calcpal/uk-calculators */
(()=>{var g=`:host {
  --_accent: var(--calcpal-accent, #0f766e);
  --_on-accent: var(--calcpal-on-accent, #ffffff);
  --_text: var(--calcpal-text, #1f2933);
  --_muted: var(--calcpal-muted, #586470);
  --_background: var(--calcpal-background, #ffffff);
  --_panel: var(--calcpal-panel, #e7f5f3);
  --_line: var(--calcpal-line, #ccd5db);
  --_radius: var(--calcpal-radius, 14px);
  display: block;
  max-width: 760px;
  container-type: inline-size;
  color: var(--_text);
  font: 16px/1.5 var(--calcpal-font, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif);
  text-align: left;
}
:host([hidden]), [hidden] { display: none !important; }
:host([theme='dark']) {
  --_accent: var(--calcpal-accent, #5eead4);
  --_on-accent: var(--calcpal-on-accent, #10201f);
  --_text: var(--calcpal-text, #edf2f4);
  --_muted: var(--calcpal-muted, #aab6be);
  --_background: var(--calcpal-background, #18222a);
  --_panel: var(--calcpal-panel, #1f3537);
  --_line: var(--calcpal-line, #46545e);
  color-scheme: dark;
}
* { box-sizing: border-box; }
.card { background: var(--_background); border: 1px solid var(--_line); border-radius: var(--_radius); padding: 20px; }
h2 { font-size: 1.25em; line-height: 1.25; margin: 0 0 16px; }
p { margin: 0; }
.columns { display: grid; gap: 20px; }
@container (min-width: 660px) {
  .columns { grid-template-columns: minmax(0, 1fr) minmax(min-content, 1fr); align-items: start; }
}
/* On a narrow phone the weekly column is the one to lose. */
@container (max-width: 380px) {
  .wide tr > :nth-child(4) { display: none; }
}
form { display: grid; gap: 16px; min-width: 0; }
.field { border: 0; margin: 0; padding: 0; min-width: 0; }
.field > label, legend { display: block; font-weight: 600; font-size: 0.94em; margin: 0 0 6px; padding: 0; }
.hint { color: var(--_muted); font-size: 0.85em; margin-top: 5px; }
.unit, select { width: 100%; min-height: 44px; background: var(--_background); border: 1px solid var(--_line); border-radius: 8px; }
.unit { display: flex; align-items: center; gap: 6px; padding: 0 12px; }
.unit span { color: var(--_muted); }
input[type='number'] { flex: 1; width: 100%; min-width: 0; height: 42px; border: 0; padding: 0; background: none; color: inherit; font: inherit; outline: 0; appearance: textfield; -moz-appearance: textfield; }
input[type='number']::-webkit-inner-spin-button { display: none; }
select { padding: 0 10px; color: inherit; font: inherit; }
.choices { display: flex; flex-wrap: wrap; gap: 8px; }
.choices label { position: relative; flex: 1 1 auto; }
.choices input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.choices span { display: flex; align-items: center; justify-content: center; min-height: 44px; padding: 6px 12px; text-align: center; font-size: 0.94em; line-height: 1.25; border: 1px solid var(--_line); border-radius: 8px; }
.choices input:checked + span { background: var(--_accent); border-color: var(--_accent); color: var(--_on-accent); font-weight: 600; }
.check > label { display: flex; align-items: flex-start; gap: 10px; margin: 0; font-weight: 400; cursor: pointer; }
.check input { flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--_accent); }
.unit:focus-within, select:focus-visible, .check input:focus-visible, .choices input:focus-visible + span, a:focus-visible { outline: 3px solid var(--_accent); outline-offset: 2px; }
.result { background: var(--_panel); border-radius: calc(var(--_radius) - 4px); padding: 18px; min-width: 0; }
.scroll { overflow-x: auto; }
.result-title { font-weight: 600; }
.big { font-size: 1.9em; line-height: 1.2; font-weight: 750; overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
.sub { color: var(--_muted); }
table { width: 100%; color: inherit; line-height: inherit; border-collapse: collapse; margin-top: 12px; font-size: 0.92em; font-variant-numeric: tabular-nums; }
th, td { padding: 7px 0 7px 8px; text-align: right; vertical-align: top; border-top: 1px solid var(--_line); font-weight: 400; }
th:first-child { padding-left: 0; text-align: left; }
thead th { border-top: 0; color: var(--_muted); }
tbody tr:last-child > * { font-weight: 700; }
.wide { font-size: 0.82em; }
.note { margin-top: 12px; font-size: 0.88em; }
.warn { border-top: 1px solid var(--_line); padding-top: 12px; font-weight: 600; }
.foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; margin-top: 14px; color: var(--_muted); font-size: 0.82em; }
.foot a { color: inherit; }
.stale { color: var(--_text); font-weight: 600; }
`;var m=i=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"}).format(Math.round(i*100)/100||0),b=(i,s=2)=>`${i.toLocaleString("en-GB",{maximumFractionDigits:s})}%`,x=i=>new Date(`${i}T12:00:00Z`).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function n(i,s={},...e){let a=document.createElement(i);for(let[t,o]of Object.entries(s))o===void 0||o===!1||a.setAttribute(t,o===!0?"":o);return a.append(...e.filter(t=>t!=null)),a}var R=i=>i.replace(/[A-Z]/g,s=>`-${s.toLowerCase()}`);function _(i,s){let{name:e,label:a,type:t,options:o,hint:r}=i,c=r&&`${e}-hint`,p=r&&n("p",{class:"hint",id:c},r);if(t==="choice"){let d=o.map(([u,k])=>n("label",{},n("input",{type:"radio",name:e,value:u,checked:u===s}),n("span",{},k)));return n("fieldset",{class:"field","aria-describedby":c},n("legend",{},a),n("div",{class:"choices"},...d),p)}if(t==="check")return n("div",{class:"field check"},n("label",{},n("input",{type:"checkbox",name:e,checked:s,"aria-describedby":c}),n("span",{},a)),p);let l;if(t==="select")l=n("select",{id:e,name:e,"aria-describedby":c},...o.map(([d,u])=>n("option",{value:d,selected:d===s},u)));else{let d=n("input",{id:e,name:e,type:"number",inputmode:"decimal",min:0,max:t==="percent"?100:void 0,step:i.step??"any",value:s,"aria-describedby":c});l=n("div",{class:"unit"},t==="money"?n("span",{"aria-hidden":"true"},"£"):null,d,t==="percent"?n("span",{"aria-hidden":"true"},"%"):null)}return n("div",{class:"field"},n("label",{for:e},a),l,p)}function v(i,s){typeof customElements>"u"||customElements.get(i)||customElements.define(i,class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;let e=this.attachShadow({mode:"open"});if("adoptedStyleSheets"in Document.prototype&&"replaceSync"in CSSStyleSheet.prototype){let t=new CSSStyleSheet;t.replaceSync(g),e.adoptedStyleSheets=[t]}else e.append(n("style",{},g));this.fieldNodes=s.fields.map(t=>[t,_(t,this.startValue(t))]),this.form=n("form",{novalidate:!0},...this.fieldNodes.map(([,t])=>t)),this.headline=n("div",{role:"status"}),this.details=n("div",{class:"scroll"});let a=this.getAttribute("heading")??s.title;e.append(n("section",{class:"card","aria-label":a||s.title},a?n("h2",{},a):null,n("div",{class:"columns"},this.form,n("div",{class:"result"},this.headline,this.details)),this.footer())),this.form.addEventListener("submit",t=>t.preventDefault()),this.form.addEventListener("input",()=>this.update()),this.form.addEventListener("change",()=>this.update()),this.update()}startValue(e){let a=this.getAttribute(R(e.name));if(a===null)return e.value;if(e.type==="check")return!["false","0","no","off"].includes(a.toLowerCase());if(e.options)return e.options.some(([o])=>o===a)?a:e.value;let t=parseFloat(a);return Number.isFinite(t)&&t>=0?t:e.value}get values(){let e={};for(let{name:a,type:t}of s.fields){let o=this.form.elements.namedItem(a);if(t==="check")e[a]=o.checked;else if(t==="money"||t==="percent"){let r=Math.max(0,parseFloat(o.value)||0);e[a]=t==="percent"?Math.min(100,r):r}else e[a]=o.value}return e}update(){let e=this.values;for(let[o,r]of this.fieldNodes)r.hidden=o.showIf?!o.showIf(e):!1;let a=s.calculate(e),t=(o,r)=>o.map((c,p)=>n(p?r:"th",{scope:r==="th"?"col":p?void 0:"row"},c));this.headline.replaceChildren(n("p",{class:"result-title"},a.title),n("p",{class:"big"},a.big),...a.sub?[n("p",{class:"sub"},a.sub)]:[]),this.details.replaceChildren(n("table",{class:a.head?"wide":void 0},...a.head?[n("thead",{},n("tr",{},...t(a.head,"th")))]:[],n("tbody",{},...a.rows.map(o=>n("tr",{},...t(o,"td"))))),...a.note?[n("p",{class:"note"},a.note)]:[],...a.warn?[n("p",{class:"note warn"},a.warn)]:[]),this.dispatchEvent(new CustomEvent("calcpal:change",{bubbles:!0,detail:{values:e,result:a.data}}))}footer(){let{rates:e}=s,a=n("div",{class:"foot"});if(e){let t=Date.now()>Date.parse(`${e.validUntil}T23:59:59Z`);a.append(t?n("p",{class:"stale"},`These figures were checked on ${x(e.checked)} and may be out of date.`):n("p",{},`${e.label}, checked ${x(e.checked)}. Estimates only.`))}return this.getAttribute("credit")!=="off"&&a.append(n("p",{},"Free calculator by ",n("a",{href:s.page,rel:"nofollow noopener",target:"_blank"},"CalcPal"))),a}})}var h={label:"2026/27 rates",checked:"2026-12-07",validUntil:"2027-04-05",england:{standard:[[125e3,0],[25e4,2],[925e3,5],[15e5,10],[null,12]],firstTime:[[3e5,0],[5e5,5]],firstTimeMax:5e5,additionalSurcharge:5,nonResidentSurcharge:2,surchargeFrom:4e4},scotland:{standard:[[145e3,0],[25e4,2],[325e3,5],[75e4,10],[null,12]],firstTime:[[175e3,0],[25e4,2],[325e3,5],[75e4,10],[null,12]],additionalSupplement:8,supplementFrom:4e4},wales:{main:[[225e3,0],[4e5,6],[75e4,7.5],[15e5,10],[null,12]],higher:[[18e4,5],[25e4,8.5],[4e5,10],[75e4,12.5],[15e5,15],[null,17]]}};function f(i,s,e=0){let a=[],t=0;for(let[o,r]of s){if(i<=t)break;let c=Math.min(i,o??1/0);a.push({from:t,to:c,rate:r+e,charge:(c-t)*(r+e)/100}),t=c}return{total:a.reduce((o,r)=>o+r.charge,0),parts:a}}function y({price:i,nation:s="england",buyer:e="mover",nonResident:a=!1}){let t=[],o,r,c=0;if(s==="scotland"){let l=h.scotland;o="Land and Buildings Transaction Tax",r=f(i,e==="first"?l.firstTime:l.standard),e==="first"&&t.push("First-time buyer relief raises the 0% band to £175,000."),e==="additional"&&i>=l.supplementFrom&&(c=i*l.additionalSupplement/100,t.push(`Includes the ${l.additionalSupplement}% Additional Dwelling Supplement on the whole price.`))}else if(s==="wales"){let l=h.wales;o="Land Transaction Tax",r=f(i,e==="additional"?l.higher:l.main),e==="first"&&t.push("Wales has no first-time buyer relief, but the 0% band runs to £225,000 for anyone buying their only home."),e==="additional"&&t.push("Uses the higher rates for additional properties.")}else{let l=h.england;o="Stamp Duty Land Tax";let d=a?l.nonResidentSurcharge:0,u=e==="additional"&&i>=l.surchargeFrom?l.additionalSurcharge:0;e==="first"&&i<=l.firstTimeMax?(r=f(i,l.firstTime,d),t.push("Includes first-time buyer relief: 0% up to £300,000, then 5% up to £500,000.")):(r=f(i,l.standard,u+d),e==="first"&&t.push("The price is over £500,000, so first-time buyer relief does not apply."),u&&t.push(`Includes the extra ${u}% for additional properties.`)),d&&t.push(`Includes the extra ${d}% for buyers who are not UK residents.`)}let p=r.total+c;return{taxName:o,total:p,parts:r.parts,supplement:c,notes:t,effectiveRate:i>0?p/i*100:0}}var w=i=>`£${Math.round(i).toLocaleString("en-GB")}`;v("calcpal-stamp-duty",{title:"Stamp duty calculator",page:"https://calcpal.co.uk/stamp-duty-calculator",rates:h,fields:[{name:"price",label:"Property price",type:"money",value:3e5},{name:"nation",label:"Where is the property?",type:"select",value:"england",options:[["england","England or Northern Ireland"],["scotland","Scotland"],["wales","Wales"]]},{name:"buyer",label:"I am",type:"choice",value:"mover",options:[["first","A first-time buyer"],["mover","Moving home"],["additional","Buying an extra property"]]},{name:"nonResident",label:"I'm not a UK resident",type:"check",value:!1,showIf:i=>i.nation==="england"}],calculate(i){let s=y(i);return{title:s.taxName,big:m(s.total),sub:`${b(s.effectiveRate)} of the price`,rows:[...s.parts.map(e=>[`${w(e.from)} to ${w(e.to)} at ${b(e.rate)}`,m(e.charge)]),...s.supplement?[["Additional Dwelling Supplement",m(s.supplement)]]:[],["Total",m(s.total)]],note:s.notes.join(" "),data:s}}});})();
