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
`;var h=s=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"}).format(Math.round(s*100)/100||0),x=(s,n=2)=>`${s.toLocaleString("en-GB",{maximumFractionDigits:n})}%`,b=s=>new Date(`${s}T12:00:00Z`).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function o(s,n={},...e){let a=document.createElement(s);for(let[t,i]of Object.entries(n))i===void 0||i===!1||a.setAttribute(t,i===!0?"":i);return a.append(...e.filter(t=>t!=null)),a}var k=s=>s.replace(/[A-Z]/g,n=>`-${n.toLowerCase()}`);function S(s,n){let{name:e,label:a,type:t,options:i,hint:r}=s,l=r&&`${e}-hint`,p=r&&o("p",{class:"hint",id:l},r);if(t==="choice"){let d=i.map(([u,m])=>o("label",{},o("input",{type:"radio",name:e,value:u,checked:u===n}),o("span",{},m)));return o("fieldset",{class:"field","aria-describedby":l},o("legend",{},a),o("div",{class:"choices"},...d),p)}if(t==="check")return o("div",{class:"field check"},o("label",{},o("input",{type:"checkbox",name:e,checked:n,"aria-describedby":l}),o("span",{},a)),p);let f;if(t==="select")f=o("select",{id:e,name:e,"aria-describedby":l},...i.map(([d,u])=>o("option",{value:d,selected:d===n},u)));else{let d=o("input",{id:e,name:e,type:"number",inputmode:"decimal",min:0,max:t==="percent"?100:void 0,step:s.step??"any",value:n,"aria-describedby":l});f=o("div",{class:"unit"},t==="money"?o("span",{"aria-hidden":"true"},"£"):null,d,t==="percent"?o("span",{"aria-hidden":"true"},"%"):null)}return o("div",{class:"field"},o("label",{for:e},a),f,p)}function y(s,n){typeof customElements>"u"||customElements.get(s)||customElements.define(s,class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;let e=this.attachShadow({mode:"open"});if("adoptedStyleSheets"in Document.prototype&&"replaceSync"in CSSStyleSheet.prototype){let t=new CSSStyleSheet;t.replaceSync(g),e.adoptedStyleSheets=[t]}else e.append(o("style",{},g));this.fieldNodes=n.fields.map(t=>[t,S(t,this.startValue(t))]),this.form=o("form",{novalidate:!0},...this.fieldNodes.map(([,t])=>t)),this.headline=o("div",{role:"status"}),this.details=o("div",{class:"scroll"});let a=this.getAttribute("heading")??n.title;e.append(o("section",{class:"card","aria-label":a||n.title},a?o("h2",{},a):null,o("div",{class:"columns"},this.form,o("div",{class:"result"},this.headline,this.details)),this.footer())),this.form.addEventListener("submit",t=>t.preventDefault()),this.form.addEventListener("input",()=>this.update()),this.form.addEventListener("change",()=>this.update()),this.update()}startValue(e){let a=this.getAttribute(k(e.name));if(a===null)return e.value;if(e.type==="check")return!["false","0","no","off"].includes(a.toLowerCase());if(e.options)return e.options.some(([i])=>i===a)?a:e.value;let t=parseFloat(a);return Number.isFinite(t)&&t>=0?t:e.value}get values(){let e={};for(let{name:a,type:t}of n.fields){let i=this.form.elements.namedItem(a);if(t==="check")e[a]=i.checked;else if(t==="money"||t==="percent"){let r=Math.max(0,parseFloat(i.value)||0);e[a]=t==="percent"?Math.min(100,r):r}else e[a]=i.value}return e}update(){let e=this.values;for(let[i,r]of this.fieldNodes)r.hidden=i.showIf?!i.showIf(e):!1;let a=n.calculate(e),t=(i,r)=>i.map((l,p)=>o(p?r:"th",{scope:r==="th"?"col":p?void 0:"row"},l));this.headline.replaceChildren(o("p",{class:"result-title"},a.title),o("p",{class:"big"},a.big),...a.sub?[o("p",{class:"sub"},a.sub)]:[]),this.details.replaceChildren(o("table",{class:a.head?"wide":void 0},...a.head?[o("thead",{},o("tr",{},...t(a.head,"th")))]:[],o("tbody",{},...a.rows.map(i=>o("tr",{},...t(i,"td"))))),...a.note?[o("p",{class:"note"},a.note)]:[],...a.warn?[o("p",{class:"note warn"},a.warn)]:[]),this.dispatchEvent(new CustomEvent("calcpal:change",{bubbles:!0,detail:{values:e,result:a.data}}))}footer(){let{rates:e}=n,a=o("div",{class:"foot"});if(e){let t=Date.now()>Date.parse(`${e.validUntil}T23:59:59Z`);a.append(t?o("p",{class:"stale"},`These figures were checked on ${b(e.checked)} and may be out of date.`):o("p",{},`${e.label}, checked ${b(e.checked)}. Estimates only.`))}return this.getAttribute("credit")!=="off"&&a.append(o("p",{},"Free calculator by ",o("a",{href:n.page,rel:"nofollow noopener",target:"_blank"},"CalcPal"))),a}})}var c={label:"2026/27 tax year",checked:"2026-12-07",validUntil:"2027-04-05",personalAllowance:12570,allowanceTaperStart:1e5,bands:[[37700,20],[125140,40],[null,45]],bandsScotland:[[3967,19],[16956,20],[31092,21],[62430,42],[125140,45],[null,48]],ni:{primaryThreshold:12570,upperEarningsLimit:50270,mainRate:8,upperRate:2},studentLoans:{plan1:{name:"Plan 1",threshold:26900,rate:9},plan2:{name:"Plan 2",threshold:29385,rate:9},plan4:{name:"Plan 4 (Scotland)",threshold:33795,rate:9},plan5:{name:"Plan 5",threshold:25e3,rate:9},postgrad:{name:"Postgraduate loan",threshold:21e3,rate:6}}};function _(s,n,e=0){let a=[],t=0;for(let[i,r]of n){if(s<=t)break;let l=Math.min(s,i??1/0);a.push({from:t,to:l,rate:r+e,charge:(l-t)*(r+e)/100}),t=l}return{total:a.reduce((i,r)=>i+r.charge,0),parts:a}}function R(s){let n=Math.max(0,Math.floor((s-c.allowanceTaperStart)/2));return Math.max(0,c.personalAllowance-n)}function T(s,n=!1){let e=R(s),{total:a,parts:t}=_(Math.max(0,s-e),n?c.bandsScotland:c.bands);return{tax:a,allowance:e,topRate:t.length?t[t.length-1].rate:0}}function P(s){let{primaryThreshold:n,upperEarningsLimit:e,mainRate:a,upperRate:t}=c.ni,i=Math.max(0,Math.min(s,e)-n),r=Math.max(0,s-e);return(i*a+r*t)/100}function F(s,n="",e=!1){let a=t=>t?Math.max(0,s-t.threshold)*t.rate/100:0;return a(c.studentLoans[n])+(e?a(c.studentLoans.postgrad):0)}function v({salary:s,scotland:n=!1,pension:e=0,pensionType:a="workplace",plan:t="",postgrad:i=!1}){let r=s*Math.min(100,e)/100,l=a==="sacrifice"?s-r:s,{tax:p,allowance:f,topRate:d}=T(s-r,n),u=P(l),m=F(l,t,i);return{gross:s,tax:p,ni:u,pension:r,loan:m,net:s-r-p-u-m,allowance:f,topRate:d,adjusted:s-r}}var L=Object.entries(c.studentLoans).filter(([s])=>s!=="postgrad").map(([s,n])=>[s,n.name]);y("calcpal-take-home-pay",{title:"Take-home pay calculator",page:"https://calcpal.co.uk/take-home-pay-calculator",rates:c,fields:[{name:"salary",label:"Yearly salary before tax",type:"money",value:3e4},{name:"scotland",label:"I live in Scotland",type:"check",value:!1},{name:"pension",label:"Pension contribution",type:"percent",value:5,hint:"Percentage of your full salary."},{name:"pensionType",label:"Pension type",type:"select",value:"workplace",options:[["workplace","Workplace pension (saves tax)"],["sacrifice","Salary sacrifice (saves tax and NI)"]]},{name:"plan",label:"Student loan",type:"select",value:"",options:[["","None"],...L]},{name:"postgrad",label:"I also have a postgraduate loan",type:"check",value:!1}],calculate(s){let n=v(s),e=(a,t)=>[a,h(t),h(t/12),h(t/52)];return{title:"Your take-home pay",big:`${h(n.net/12)} a month`,sub:`${h(n.net)} a year`,head:["","Year","Month","Week"],rows:[e("Salary",n.gross),e("Income tax",-n.tax),e("National Insurance",-n.ni),...n.pension?[e("Pension",-n.pension)]:[],...n.loan?[e("Student loan",-n.loan)]:[],e("Take-home",n.net)],note:n.gross?`Your tax-free allowance is ${h(n.allowance)} and your highest income tax rate is ${x(n.topRate)}.`:"Enter a salary to see your take-home pay.",warn:n.adjusted>c.allowanceTaperStart&&n.allowance>0?"You lose £1 of tax-free allowance for every £2 you earn between £100,000 and £125,140. Paying more into a pension can win it back.":void 0,data:n}}});})();
