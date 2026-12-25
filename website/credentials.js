'use strict';
const credentialSearch = $('#credential-search');
const credentialProvider = $('#credential-provider');
const credentialCost = $('#credential-cost');
const credentialKind = $('#credential-kind');
let credentialItems = [], credentialLimit = 12, credentialView = 'all';
state.credentialSaved = Array.isArray(state.credentialSaved) ? state.credentialSaved : [];
function addCredentialOptions(select, values) {
  [...new Set(values)].sort().forEach(value=>{
    const option=el('option',value); option.value=value; select.append(option);
  });
}
function renderCredentials() {
  const term=credentialSearch.value.trim().toLowerCase();
  const matches=credentialItems.filter(item=>
    (credentialProvider.value==='all' || item.provider===credentialProvider.value) &&
    (credentialCost.value==='all' || item.cost===credentialCost.value) &&
    (credentialKind.value==='all' || item.kind===credentialKind.value) &&
    (credentialView==='all' || state.credentialSaved.includes(item.url)) &&
    (!term || [item.title,item.provider,item.description,item.kind].join(' ').toLowerCase().includes(term))
  );
  const cards=matches.slice(0,credentialLimit).map(item=>{
    const card=el('article',undefined,'credential-card');
    const tags=el('div',undefined,'credential-tags');
    tags.append(el('small',item.provider),el('small',item.cost));
    const link=el('a',item.title+' ↗','credential-title');
    link.href=item.url; link.target='_blank'; link.rel='noopener noreferrer';
    const heading=el('h3'); heading.append(link);
    const source=el('a','Provider credential details ↗','text-action');
    source.href=item.source; source.target='_blank'; source.rel='noopener noreferrer';
    const save=button('', 'small-action',()=>{
      toggle(state.credentialSaved,item.url); update(); renderCredentials();
    });
    function update() {
      const saved=state.credentialSaved.includes(item.url);
      save.textContent=saved?'Saved':'Save course'; save.setAttribute('aria-pressed',String(saved));
    }
    update();
    card.append(tags,heading,el('p',item.kind,'credential-kind'),el('p',item.description,'muted'),source,save);
    return card;
  });
  $('#credential-grid').replaceChildren(...cards);
  $('#credential-count').textContent=matches.length+' course'+(matches.length===1?'':'s');
  $('#credential-more').hidden=matches.length<=credentialLimit;
}
function resetCredentials() { credentialLimit=12; renderCredentials(); }
credentialSearch.addEventListener('input',resetCredentials);
[credentialProvider,credentialCost,credentialKind].forEach(e=>e.addEventListener('change',resetCredentials));
[['#credential-all','all'],['#credential-saved','saved']].forEach(([selector,view])=>{
  $(selector).addEventListener('click',()=>{
    credentialView=view;
    $('#credential-all').setAttribute('aria-pressed',String(view==='all'));
    $('#credential-saved').setAttribute('aria-pressed',String(view==='saved'));
    resetCredentials();
  });
});
$('#credential-more').addEventListener('click',()=>{credentialLimit+=12;renderCredentials();});
fetch('./catalog/credentials.json').then(r=>{
  if (!r.ok) throw new Error('Catalog unavailable');
  return r.json();
}).then(items=>{
  credentialItems=items;
  addCredentialOptions(credentialProvider,items.map(x=>x.provider));
  addCredentialOptions(credentialKind,items.map(x=>x.kind));
  renderCredentials();
}).catch(()=>{$('#credential-count').textContent='Course catalog could not be loaded. Please refresh.';});
