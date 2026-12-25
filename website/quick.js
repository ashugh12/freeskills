'use strict';

const quickSearch = $('#quick-search');
const quickField = $('#quick-field');
const quickTime = $('#quick-time');
let quickLessons = [], quickView = 'all', quickLimit = 12;
state.quickSaved = Array.isArray(state.quickSaved) ? state.quickSaved : [];
state.quickDone = Array.isArray(state.quickDone) ? state.quickDone : [];

fields.forEach((field, i) => {
  const option = el('option',field.name);
  option.value = String(i);
  quickField.append(option);
});
function renderQuick() {
  const term = quickSearch.value.trim().toLowerCase();
  const matches = quickLessons.filter(item =>
    (quickField.value === 'all' || String(topicField.get(item.topic)) === quickField.value) &&
    item.minutes <= Number(quickTime.value) &&
    (quickView === 'all' || (quickView === 'saved' ? state.quickSaved : state.quickDone).includes(item.topic)) &&
    (!term || [item.topic,...item.steps.flatMap(s=>[s.title,s.explanation])].join(' ').toLowerCase().includes(term))
  );
  const cards = matches.slice(0,quickLimit).map(item=>{
    const card = button('', 'quick-card',()=>showQuick(item));
    card.append(el('small',item.minutes+' min · '+fields[topicField.get(item.topic)].name),
      el('strong',item.topic),el('span',item.steps[0].explanation),el('b','Open lesson →'));
    return card;
  });
  $('#quick-grid').replaceChildren(...cards);
  $('#quick-count').textContent = matches.length+' lesson'+(matches.length === 1 ? '' : 's');
  $('#quick-more').hidden = matches.length <= quickLimit;
}
function resetQuick() { quickLimit = 12; renderQuick(); }
quickSearch.addEventListener('input',resetQuick);
quickField.addEventListener('change',resetQuick);
quickTime.addEventListener('change',resetQuick);
document.querySelectorAll('[data-quick-view]').forEach(b=>b.addEventListener('click',()=>{
  quickView=b.dataset.quickView;
  document.querySelectorAll('[data-quick-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  resetQuick();
}));
$('#quick-more').addEventListener('click',()=>{quickLimit+=12;renderQuick();});

function makePrompt(item, mode, level, focus) {
  const steps = item.steps.map(s=>s.title).join(', ');
  const instruction = {
    teach:'Explain each step in plain language with a simple everyday example. Keep the whole explanation under 10 minutes.',
    compare:'Compare these concepts in a small table. Explain when each is useful and where they overlap.',
    troubleshoot:'Explain common misunderstandings about each concept, how to recognize them, and how to correct them.'
  }[mode];
  return 'Help me understand '+item.topic+' at '+level+' level. Cover '+steps+'. '+instruction+
    (focus.trim() ? ' Focus on: '+focus.trim()+'.' : '')+
    ' Use this source as a reference: '+item.source+
    ' Define unfamiliar terms and finish with three key takeaways. Keep it concise.';
}
async function copyQuick(text, status) {
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
    status.textContent='Copied to clipboard.';
  } catch {
    status.textContent='Select and copy the prompt text below.';
    const range=document.createRange();
    range.selectNodeContents($('#quick-prompt'));
    const selection=window.getSelection();
    selection.removeAllRanges(); selection.addRange(range);
  }
}
function showQuick(item) {
  detail.replaceChildren();
  const title=el('h2',item.topic); title.id='detail-title';
  detail.append(el('div','QUICK LESSON · '+item.minutes+' MIN','overline'),title,
    el('p','Read the three steps, then use a prompt if you want more detail.','muted'));
  const list=el('ol',undefined,'step-list');
  item.steps.forEach(s=>{
    const li=el('li');
    li.append(el('strong',s.title),el('p',s.explanation,'step-description'));
    list.append(li);
  });
  detail.append(list);
  const source=el('a','Read the source ↗','text-action');
  source.href=item.source; source.target='_blank'; source.rel='noopener noreferrer';
  detail.append(source);
  const related=data.find(x=>x.category===item.topic);
  if (related) {
    const video=el('a','Related YouTube lesson ↗','text-action');
    video.href=related.url; video.target='_blank'; video.rel='noopener noreferrer'; detail.append(video);
  }
  if (readings[item.topic]) {
    const article=el('a','Related free article ↗','text-action');
    article.href=readings[item.topic].article.url; article.target='_blank'; article.rel='noopener noreferrer'; detail.append(article);
  }
  const actions=el('div',undefined,'quick-actions');
  function action(list,off,on) {
    const b=button('', 'small-action',()=>{
      toggle(list,item.topic); update(); renderQuick();
    });
    function update() {
      const active=list.includes(item.topic);
      b.textContent=active?on:off; b.setAttribute('aria-pressed',String(active));
    }
    update(); return b;
  }
  actions.append(action(state.quickSaved,'Save lesson','Saved'),action(state.quickDone,'Mark learned','Learned'));
  detail.append(actions,el('h3','Prompt library'),el('p','Copy a prompt into your preferred AI assistant.','muted'));
  const tabs=el('div',undefined,'library-tabs');
  const settings=el('div',undefined,'quick-settings');
  const level=el('select'); level.setAttribute('aria-label','Prompt level');
  ['beginner','intermediate','advanced'].forEach(v=>{const o=el('option',v);o.value=v;level.append(o);});
  const focus=el('input'); focus.placeholder='Optional focus'; focus.setAttribute('aria-label','Optional prompt focus');
  settings.append(level,focus);
  const prompt=el('pre',undefined,'prompt-box'); prompt.id='quick-prompt';
  const status=el('p','', 'muted'); status.setAttribute('role','status');
  let mode='teach';
  function refresh() {
    prompt.textContent=makePrompt(item,mode,level.value,focus.value);
    status.textContent='';
  }
  [['teach','Teach me'],['compare','Compare'],['troubleshoot','Troubleshoot']].forEach(([value,label])=>{
    const b=button(label,'',()=>{
      mode=value;
      [...tabs.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      refresh();
    });
    b.setAttribute('aria-pressed',String(value===mode)); tabs.append(b);
  });
  level.addEventListener('change',refresh); focus.addEventListener('input',refresh);
  const copy=button('Copy prompt','more',()=>copyQuick(prompt.textContent,status));
  detail.append(tabs,settings,prompt,copy,status); refresh();
  dialog.showModal(); dialog.scrollTop=0;
}
fetch('./catalog/quick-lessons.json').then(r=>{
  if (!r.ok) throw new Error('Lessons unavailable');
  return r.json();
}).then(items=>{quickLessons=items;renderQuick();}).catch(()=>{
  $('#quick-count').textContent='Quick lessons could not be loaded. Please refresh.';
});
