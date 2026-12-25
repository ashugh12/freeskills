'use strict';

const $ = s => document.querySelector(s);
const icons = {
  code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
  design:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 10h18M10 10v11"/>',
  research:'<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 6 6"/>',
  tools:'<path d="m13 3-9 11h7l-1 7 10-12h-7z"/>',
  agents:'<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 7V3M8 13h.01M16 13h.01M9 17h6"/>',
  ml:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
  rag:'<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-12M4.5 11.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  safety:'<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z"/><path d="m8 12 3 3 5-6"/>',
  future:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'
};
const colors = ['#e7edff','#fae8f5','#e8e8ff','#e0f2ff','#eee6ff','#dff4e8','#e0f4f3','#fff0dc','#eae5ff'];
const ink = ['#375cbd','#9c3b7b','#5753b6','#00639c','#6043bd','#237249','#16766f','#985b12','#6148aa'];
const topicField = new Map(fields.flatMap((f,i) => f.topics.map(t => [t,i])));
function icon(name) {
  const span = document.createElement('span');
  const i = fields.findIndex(f => f.icon === name);
  span.className = 'icon';
  span.style.setProperty('--tint', colors[i] || '#efeff4');
  span.style.setProperty('--ink', ink[i] || '#57576e');
  span.setAttribute('aria-hidden','true');
  span.innerHTML = '<svg viewBox="0 0 24 24">'+(icons[name] || icons.future)+'</svg>';
  return span;
}
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function button(text, cls, action) {
  const b = el('button',text,cls);
  b.type = 'button';
  b.addEventListener('click',action);
  return b;
}
function readState() {
  try { return JSON.parse(localStorage.getItem('freeskills-progress-v1')) || {}; }
  catch { return {}; }
}
const state = readState();
state.saved = Array.isArray(state.saved) ? state.saved : [];
state.done = Array.isArray(state.done) ? state.done : [];
state.steps = state.steps && typeof state.steps === 'object' ? state.steps : {};
function persist() {
  try { localStorage.setItem('freeskills-progress-v1', JSON.stringify(state)); } catch {}
}
function toggle(list, id) {
  const i = list.indexOf(id);
  if (i < 0) list.push(id); else list.splice(i,1);
  persist();
}
let data = [], field = -1, view = 'all', limit = 12;
const search = $('#search'), topic = $('#topic'), format = $('#format');
const resources = $('#resources'), more = $('#more'), empty = $('#empty');
const dialog = $('#detail'), detail = $('#detail-content');

function setView(next) {
  view = next; limit = 12;
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.view === view)));
}
function setField(next) {
  field = next; topic.value = 'all'; limit = 12;
  document.querySelectorAll('[data-field]').forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.field) === field)));
}
function browseField(i) {
  setView('all'); setField(i); search.value = ''; format.value = 'all';
  render(); $('#explore').scrollIntoView({behavior:'smooth'});
}
function browseTopic(t) {
  if (dialog.open) dialog.close();
  setView('all'); setField(topicField.get(t) ?? -1);
  topic.value = t; search.value = ''; format.value = 'all';
  render(); $('#explore').scrollIntoView({behavior:'smooth'});
}
function renderFields() {
  fields.forEach((f,i) => {
    const b = button('', 'field-card', () => browseField(i));
    b.append(icon(f.icon),el('strong',f.name),el('span',f.topics.length+' topics','field-meta'));
    $('#field-grid').append(b);
  });
  [-1,...fields.map((_,i)=>i)].forEach(i => {
    const b = button(i < 0 ? 'All fields' : fields[i].name,'chip',() => { setField(i); render(); });
    b.dataset.field = i; b.setAttribute('aria-pressed',String(i === -1)); $('#filters').append(b);
  });
}
function renderTopics() {
  [...new Set(data.map(x=>x.category))].sort().forEach(t => {
    const option = el('option',t); option.value = t; topic.append(option);
  });
}
function card(item) {
  const i = topicField.get(item.category);
  const article = el('article',undefined,'resource');
  const top = el('div',undefined,'resource-top');
  top.append(icon(fields[i]?.icon || 'future'),el('span',item.type === 'playlist' ? 'Playlist' : 'Video','format'));
  const title = el('h3');
  const link = el('a',item.title,'resource-link');
  link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
  title.append(link);
  const creator = el('p',item.provider,'creator');
  const meta = el('div',item.category+' · '+item.level,'resource-meta');
  const controls = el('div',undefined,'resource-controls');
  const id = item.url;
  function control(list, label, onLabel) {
    const b = button('', 'small-action', () => { toggle(list,id); update(); render(); });
    function update() {
      const on = list.includes(id);
      b.textContent = on ? onLabel : label;
      b.setAttribute('aria-pressed',String(on));
      b.setAttribute('aria-label',(on ? 'Remove '+onLabel.toLowerCase() : label)+' for '+item.title);
    }
    update(); return b;
  }
  controls.append(control(state.saved,'Save','Saved'),control(state.done,'Mark done','Completed'));
  article.append(top,title,creator,meta);
  if (fields[i]?.name === 'Future research') article.append(el('p','Exploratory research · claims remain uncertain','future-note'));
  article.append(controls);
  return article;
}
function render() {
  const term = search.value.trim().toLowerCase();
  const filtered = data.filter(x =>
    (field === -1 || topicField.get(x.category) === field) &&
    (topic.value === 'all' || x.category === topic.value) &&
    (format.value === 'all' || x.type === format.value) &&
    (view === 'all' || (view === 'saved' ? state.saved : state.done).includes(x.url)) &&
    (!term || [x.title,x.provider,x.category,x.level,x.language].join(' ').toLowerCase().includes(term))
  );
  resources.replaceChildren(...filtered.slice(0,limit).map(card));
  $('#catalog-count').textContent = filtered.length+' resource'+(filtered.length === 1 ? '' : 's');
  empty.hidden = filtered.length > 0;
  empty.textContent = view === 'saved' ? 'No saved resources match. Save a lesson to keep it here.' : view === 'done' ? 'No completed resources match. Mark a lesson done to track it here.' : 'No resources match your filters.';
  more.hidden = filtered.length <= limit;
}
search.addEventListener('input',()=>{limit=12;render();});
format.addEventListener('change',()=>{limit=12;render();});
topic.addEventListener('change',()=>{
  if (topic.value !== 'all') {
    const t = topic.value; setField(topicField.get(t) ?? -1); topic.value = t;
  }
  limit=12; render();
});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{setView(b.dataset.view);render();}));
$('#library-nav').addEventListener('click',()=>{
  setField(-1); setView('saved'); search.value=''; format.value='all'; render();
  $('#explore').scrollIntoView({behavior:'smooth'});
});
more.addEventListener('click',()=>{limit+=12;render();});

function openDetail(item, kind) {
  const key = kind+':'+item.id;
  detail.replaceChildren();
  const over = el('div',kind === 'path' ? 'LEARNING PATH' : 'TOOL GUIDE','overline');
  const title = el('h2',item.title); title.id='detail-title';
  detail.append(over,title,el('p',item.description,'muted'));
  if (item.id === 'future') detail.append(el('p','AGI and superintelligence remain speculative. Compare evidence and assumptions.','notice'));
  const progress = el('p','', 'progress-text');
  const bar = el('progress'); bar.max = item.steps.length;
  function updateProgress() {
    const completed = (state.steps[key] || []).filter(n=>Number.isInteger(n) && n>=0 && n<item.steps.length).length;
    progress.textContent = completed+' of '+item.steps.length+' steps complete';
    bar.value = completed;
  }
  detail.append(progress,bar);
  const list = el('ol',undefined,'step-list');
  item.steps.forEach(([name,description],i)=>{
    const li = el('li');
    const label = el('label',undefined,'step-label');
    const check = el('input'); check.type='checkbox'; check.checked=(state.steps[key] || []).includes(i);
    const text = el('span'); text.append(el('strong',kind === 'path' ? name : name),el('span',description,'step-description'));
    label.append(check,text); li.append(label);
    check.addEventListener('change',()=>{
      const steps = new Set(state.steps[key] || []);
      if (check.checked) steps.add(i); else steps.delete(i);
      state.steps[key]=[...steps]; persist(); updateProgress();
    });
    if (kind === 'path') li.append(button('Browse lessons','text-action',()=>browseTopic(name)));
    list.append(li);
  });
  detail.append(list); updateProgress();
  if (kind === 'guide') {
    if (item.example) {
      detail.append(el('h3','Try it'),el('p',item.example.label,'muted'),el('pre',item.example.code,'prompt-box'));
    }
    const prompt = el('pre',item.prompt,'prompt-box');
    const copy = button('Copy example prompt','more',async()=>{
      try { await navigator.clipboard.writeText(item.prompt); copy.textContent='Copied'; }
      catch { copy.textContent='Select the prompt to copy'; }
    });
    const doc = el('a','Read official documentation ↗','text-action');
    doc.href=item.url; doc.target='_blank'; doc.rel='noopener noreferrer';
    detail.append(el('h3','Example prompt'),prompt,copy,doc);
    if (item.id === 'parallel') {
      const sub=el('a','Subagent documentation ↗','text-action');
      sub.href='https://code.claude.com/docs/en/sub-agents'; sub.target='_blank'; sub.rel='noopener noreferrer'; detail.append(sub);
    }
    if (item.id === 'hf') {
      const agents=el('a','Hugging Face Agents Course ↗','text-action');
      agents.href='https://huggingface.co/learn/agents-course/en/unit1/introduction'; agents.target='_blank'; agents.rel='noopener noreferrer'; detail.append(agents);
    }
  }
  dialog.showModal(); dialog.scrollTop=0;
}
function renderDetails(items, selector, kind) {
  items.forEach(item=>{
    const b = button('', 'path-card',()=>openDetail(item,kind));
    b.append(el('strong',item.title),el('span',item.description),el('small',item.steps.length+' steps →'));
    $(selector).append(b);
  });
}
$('#close-detail').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target === dialog) dialog.close();});
renderFields();
renderDetails(paths,'#path-grid','path');
renderDetails(guides,'#guide-grid','guide');
fetch('./catalog/resources.json')
  .then(r=>{if(!r.ok) throw new Error('Catalog unavailable');return r.json();})
  .then(items=>{
    const buckets = fields.map((_,i)=>items.filter(x=>topicField.get(x.category) === i));
    const other = items.filter(x=>!topicField.has(x.category));
    data = [];
    for (let n=0; buckets.some(b=>n<b.length); n++) {
      for (const bucket of buckets) if (bucket[n]) data.push(bucket[n]);
    }
    data.push(...other);
    renderTopics(); render();
  })
  .catch(()=>{
    $('#catalog-count').textContent='Catalog unavailable';
    empty.textContent='The catalog could not be loaded. Please refresh the page.'; empty.hidden=false;
  });
