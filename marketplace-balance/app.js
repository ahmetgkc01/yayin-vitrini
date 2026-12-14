let lang = 'en', scenario = 'country';
const logs = [];
const $ = id => document.getElementById(id);
const cases = {
  country: { price:3, share:20, conversion:40, length:10, threshold:.03,
    title:'One study. Different market economics.',
    desc:'Compare two illustrative countries in a recurring study. Each needs its own feasibility check.' },
  weekly: { price:3, share:20, conversion:40, length:10, threshold:.03,
    title:'Spot a weekly shortfall early.',
    desc:'150 of 1,000 completes after two of seven days. Check economics separately from progress.' },
  fixed: { price:3, share:20, conversion:40, length:10, threshold:.05,
    title:'A fixed price meets peak-season supply.',
    desc:'The client price is locked. Partners now require 5¢ per minute; share remains the available commercial lever.' }
};
const caseNames = {country:'01 · Multi-country', weekly:'02 · Weekly recovery', fixed:'03 · Fixed-price client'};
function values() {
  return {p:Number($('price').value), s:Number($('share').value)/100,
    c:Number($('conversion').value)/100, l:Number($('length').value), e:cases[scenario].threshold};
}
function economics(v) {
  const payment=v.e*v.l/v.c;
  return {earn:v.c*v.s*v.p/v.l, margin:1-v.s, floor:payment/.5,
    required:payment/v.p, valid:Number.isFinite(v.p)&&v.p>0};
}
function render() {
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-en]').forEach(el=>el.innerHTML=text(el.dataset.en));
  document.querySelector('.cases').setAttribute('aria-label',text('Scenarios'));
  document.querySelectorAll('[data-case]').forEach(el=>{
    el.textContent=text(caseNames[el.dataset.case]);
    el.classList.toggle('active',el.dataset.case===scenario);
    el.setAttribute('aria-pressed',String(el.dataset.case===scenario));
  });
  $('case-title').textContent=text(cases[scenario].title);
  $('case-desc').textContent=text(cases[scenario].desc);
  $('country').options[0].textContent=text('Market A · 40% conversion');
  $('country').options[1].textContent=text('Market B · 15% conversion');
  $('country').disabled=scenario!=='country';
  ['price','length','conversion'].forEach(id=>$(id).disabled=scenario==='fixed');
  const controlNote = document.querySelector('.rule-box');
  controlNote.id = 'control-note';
  controlNote.textContent = text(scenario === 'fixed'
    ? 'Only partner share is adjustable here. Price is contract-fixed; conversion and length are held constant for this scenario.'
    : controlNote.dataset.en);
  ['price','conversion','length'].forEach(id => {
    if (scenario === 'fixed') $(id).setAttribute('aria-describedby', 'control-note');
    else $(id).removeAttribute('aria-describedby');
  });
  let limits = $('decision-limits');
  if (!limits) {
    limits = document.createElement('p');
    limits.id = 'decision-limits';
    limits.className = 'decision-limits';
    $('apply').before(limits);
  }
  limits.hidden = scenario !== 'fixed';
  limits.textContent = text('Limits: minimum margin 50% · automatic share 20–35% · above 35% requires approval.');
  $('share-value').textContent=$('share').value+'%';
  $('conversion-value').textContent=$('conversion').value+'%';
  $('length-value').textContent=$('length').value+' min';
  const v=values(),m=economics(v);
  $('earnings').textContent=m.valid?(m.earn*100).toFixed(2)+'¢/min':'—';
  $('margin').textContent=(m.margin*100).toFixed(0)+'%';
  $('floor').textContent='$'+m.floor.toFixed(2);
  $('threshold').textContent=text('Required: {n}¢/min',{n:(v.e*100).toFixed(0)});
  $('ratio').textContent=m.valid?Math.round(m.earn/v.e*100)+'%':'—';
  $('meter-fill').style.width=m.valid?Math.min(100,m.earn/v.e*100)+'%':'0%';
  const blocked=!m.valid||m.margin<.5-1e-8||m.required>.5+1e-8,below=m.earn+1e-8<v.e;
  $('status').className=blocked?'block':below?'warn':'';
  $('status').textContent=text(blocked?'POLICY BLOCK · No compliant action':below?
    'EARNINGS GAP · Delivery remains uncertain':'ECONOMICALLY FEASIBLE · Capacity unverified');
  $('explanation').textContent=text('Conversion × share × price ÷ length = partner earnings. Required share: {n}%. The margin floor permits at most 50%.',{n:(m.required*100).toFixed(1)});
  const target=Math.max(.2,Math.ceil((m.required-1e-10)*100)/100);
  const action=!blocked&&below?(target<=.35?'apply':'approve'):'review';
  $('apply').dataset.action=action;$('apply').disabled=!m.valid;
  $('apply').textContent=text(action==='apply'?'Simulate permitted share change':
    action==='approve'?'Record approval request':'Record review decision');
  $('recommendation').textContent=text(blocked?'Escalate the constraints.':below?
    'Consider a {n}% partner share.':'Check source capacity before allocating.',{n:Math.round(target*100)});
  $('action-note').textContent=text(blocked?'Do not override the margin floor. Review price, targeting or interview length where contracts allow.':
    action==='approve'?'Outside the automatic range. A person must approve; this demo only records the request.':
    action==='apply'?'Inside the illustrative automatic range. This changes only the local slider, not actual partner supply.':
    'An earnings threshold does not establish capacity, quality or fill probability.');
  $('progress-card').replaceChildren();
  if(scenario==='weekly') {
    const p=document.createElement('div');p.className='progress';
    p.textContent=text('Pacing check: 15% complete in 2/7 days → 52.5% at deadline if the current pace continues. Required daily pace for the remaining five days: 170 completes. This is linear arithmetic, not an AI forecast.');
    $('progress-card').append(p);
  }
  renderLogs();
}
function renderLogs() {
  const box=$('audit');box.replaceChildren();
  if(!logs.length) {const p=document.createElement('p');p.className='empty';p.textContent=text('No decisions recorded yet.');box.append(p);return;}
  logs.slice().reverse().forEach(log=>{
    const row=document.createElement('div');row.className='audit-row';const title=document.createElement('b');
    title.textContent=log.time+' · '+text(log.kind==='apply'?'Simulated change':
      log.kind==='approve'?'Approval requested — no change':'Review recorded — no change');
    const detail=document.createElement('small');
    detail.textContent=text('{case}: share {before}% → {after}%. Incremental partner cost per complete: ${cost}. Margin change: {delta} percentage points. Reason: {reason}',{
      case:text(caseNames[log.case]),before:log.before,after:log.after,cost:log.cost.toFixed(2),delta:log.delta.toFixed(0),reason:text(log.reason)
    });row.append(title,detail);box.append(row);
  });
}
function reset() {for(const k of ['price','share','conversion','length'])$(k).value=cases[scenario][k];$('country').value='standard';render();}
document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{scenario=b.dataset.case;reset();});
['price','share','conversion','length'].forEach(id=>$(id).oninput=render);
$('country').onchange=()=>{$('conversion').value=$('country').value==='hard'?15:40;render();};
$('reset').onclick=reset;
$('language').onchange=()=>{lang=$('language').value;render();};
$('apply').onclick=()=>{
  const v=values(),m=economics(v),kind=$('apply').dataset.action,before=v.s*100;
  const after=kind==='apply'?Math.max(20,Math.ceil((m.required-1e-10)*100)):before;
  logs.push({time:new Date().toLocaleTimeString('en-GB'),case:scenario,kind,before,after,cost:v.p*(after-before)/100,delta:before-after,
    reason:kind==='apply'?'Meet the earnings threshold within policy.':kind==='approve'?'Required share exceeds the automatic range.':
      'Validate economics and available capacity before committing supply.'});
  if(kind==='apply')$('share').value=after;render();
};
reset();
