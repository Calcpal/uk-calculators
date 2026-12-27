/*! CalcPal UK calculators 1.0.0 | MIT licence | https://github.com/Calcpal/uk-calculators */
(()=>{var m=`:host {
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
`;var u=s=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"}).format(Math.round(s*100)/100||0);var g=s=>new Date(`${s}T12:00:00Z`).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});function a(s,r={},...t){let e=document.createElement(s);for(let[n,i]of Object.entries(r))i===void 0||i===!1||e.setAttribute(n,i===!0?"":i);return e.append(...t.filter(n=>n!=null)),e}var w=s=>s.replace(/[A-Z]/g,r=>`-${r.toLowerCase()}`);function k(s,r){let{name:t,label:e,type:n,options:i,hint:o}=s,l=o&&`${t}-hint`,c=o&&a("p",{class:"hint",id:l},o);if(n==="choice"){let d=i.map(([h,v])=>a("label",{},a("input",{type:"radio",name:t,value:h,checked:h===r}),a("span",{},v)));return a("fieldset",{class:"field","aria-describedby":l},a("legend",{},e),a("div",{class:"choices"},...d),c)}if(n==="check")return a("div",{class:"field check"},a("label",{},a("input",{type:"checkbox",name:t,checked:r,"aria-describedby":l}),a("span",{},e)),c);let f;if(n==="select")f=a("select",{id:t,name:t,"aria-describedby":l},...i.map(([d,h])=>a("option",{value:d,selected:d===r},h)));else{let d=a("input",{id:t,name:t,type:"number",inputmode:"decimal",min:0,max:n==="percent"?100:void 0,step:s.step??"any",value:r,"aria-describedby":l});f=a("div",{class:"unit"},n==="money"?a("span",{"aria-hidden":"true"},"£"):null,d,n==="percent"?a("span",{"aria-hidden":"true"},"%"):null)}return a("div",{class:"field"},a("label",{for:t},e),f,c)}function b(s,r){typeof customElements>"u"||customElements.get(s)||customElements.define(s,class extends HTMLElement{connectedCallback(){if(this.shadowRoot)return;let t=this.attachShadow({mode:"open"});if("adoptedStyleSheets"in Document.prototype&&"replaceSync"in CSSStyleSheet.prototype){let n=new CSSStyleSheet;n.replaceSync(m),t.adoptedStyleSheets=[n]}else t.append(a("style",{},m));this.fieldNodes=r.fields.map(n=>[n,k(n,this.startValue(n))]),this.form=a("form",{novalidate:!0},...this.fieldNodes.map(([,n])=>n)),this.headline=a("div",{role:"status"}),this.details=a("div",{class:"scroll"});let e=this.getAttribute("heading")??r.title;t.append(a("section",{class:"card","aria-label":e||r.title},e?a("h2",{},e):null,a("div",{class:"columns"},this.form,a("div",{class:"result"},this.headline,this.details)),this.footer())),this.form.addEventListener("submit",n=>n.preventDefault()),this.form.addEventListener("input",()=>this.update()),this.form.addEventListener("change",()=>this.update()),this.update()}startValue(t){let e=this.getAttribute(w(t.name));if(e===null)return t.value;if(t.type==="check")return!["false","0","no","off"].includes(e.toLowerCase());if(t.options)return t.options.some(([i])=>i===e)?e:t.value;let n=parseFloat(e);return Number.isFinite(n)&&n>=0?n:t.value}get values(){let t={};for(let{name:e,type:n}of r.fields){let i=this.form.elements.namedItem(e);if(n==="check")t[e]=i.checked;else if(n==="money"||n==="percent"){let o=Math.max(0,parseFloat(i.value)||0);t[e]=n==="percent"?Math.min(100,o):o}else t[e]=i.value}return t}update(){let t=this.values;for(let[i,o]of this.fieldNodes)o.hidden=i.showIf?!i.showIf(t):!1;let e=r.calculate(t),n=(i,o)=>i.map((l,c)=>a(c?o:"th",{scope:o==="th"?"col":c?void 0:"row"},l));this.headline.replaceChildren(a("p",{class:"result-title"},e.title),a("p",{class:"big"},e.big),...e.sub?[a("p",{class:"sub"},e.sub)]:[]),this.details.replaceChildren(a("table",{class:e.head?"wide":void 0},...e.head?[a("thead",{},a("tr",{},...n(e.head,"th")))]:[],a("tbody",{},...e.rows.map(i=>a("tr",{},...n(i,"td"))))),...e.note?[a("p",{class:"note"},e.note)]:[],...e.warn?[a("p",{class:"note warn"},e.warn)]:[]),this.dispatchEvent(new CustomEvent("calcpal:change",{bubbles:!0,detail:{values:t,result:e.data}}))}footer(){let{rates:t}=r,e=a("div",{class:"foot"});if(t){let n=Date.now()>Date.parse(`${t.validUntil}T23:59:59Z`);e.append(n?a("p",{class:"stale"},`These figures were checked on ${g(t.checked)} and may be out of date.`):a("p",{},`${t.label}, checked ${g(t.checked)}. Estimates only.`))}return this.getAttribute("credit")!=="off"&&e.append(a("p",{},"Free calculator by ",a("a",{href:r.page,rel:"nofollow noopener",target:"_blank"},"CalcPal"))),e}})}var p={standard:20,reduced:5};function x(s,r,t="add"){let e=t==="add"?s:s/(1+r/100),n=t==="add"?s*(1+r/100):s;return{net:e,vat:n-e,gross:n}}b("calcpal-vat",{title:"VAT calculator",page:"https://calcpal.co.uk/vat-calculator",fields:[{name:"amount",label:"Amount",type:"money",value:100},{name:"mode",label:"I want to",type:"choice",value:"add",options:[["add","Add VAT"],["remove","Remove VAT"]]},{name:"rate",label:"VAT rate",type:"select",value:String(p.standard),options:[[String(p.standard),`${p.standard}% (standard rate)`],[String(p.reduced),`${p.reduced}% (reduced rate)`],["other","Another rate"]]},{name:"otherRate",label:"Your rate",type:"percent",value:15,showIf:s=>s.rate==="other"}],calculate({amount:s,mode:r,rate:t,otherRate:e}){let n=t==="other"?e:Number(t),i=x(s,n,r);return{title:r==="add"?"Price including VAT":"Price before VAT",big:u(r==="add"?i.gross:i.net),rows:[["Before VAT",u(i.net)],[`VAT at ${n}%`,u(i.vat)],["Including VAT",u(i.gross)]],data:i}}});})();
