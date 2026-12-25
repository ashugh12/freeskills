'use strict';

const groups = [
  ['All', () => true],
  ['Agents', c => /agent|context engineering|tool calling|structured outputs|model context protocol/i.test(c)],
  ['RAG', c => /rag|retrieval|vector search/i.test(c)],
  ['RL', c => /reinforcement|^rl /i.test(c)],
  ['ML Engineering', c => /ml engineering|mlops|feature engineering|data versioning|foundations/i.test(c)],
  ['Evaluation', c => /evaluation/i.test(c)],
  ['Observability', c => /observability/i.test(c)],
  ['Responsible AI', c => /responsible ai|ai safety|ai security/i.test(c)]
];
const glyphs = {
  agents: '<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 7V4m-2-1h4M8 13h.01M16 13h.01M9 17h6"/>',
  rag: '<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-12M4.5 11.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  rl: '<path d="M5 18V6m0 12h15M8 14l4-5 3 2 5-6m-4 0h4v4"/>',
  ml: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/>',
  eval: '<rect x="5" y="5" width="14" height="16" rx="3"/><path d="M9 3h6v4H9zM8.5 13l2.5 2.5 5-6"/>',
  observe: '<path d="M2.5 12h4l2.5-7 4 14 3-9 2 4h3.5"/>',
  safety: '<path d="M12 2.5l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10v-6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  other: '<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>'
};
const palettes = {
  agents: ['#eee8ff','#6043bd'], rag: ['#e1f3ff','#00639c'],
  rl: ['#e2f5e9','#237249'], ml: ['#e7edff','#375cbd'],
  eval: ['#fff0dc','#985b12'], observe: ['#e0f5f4','#16766f'],
  safety: ['#fce7ef','#a13c68'], other: ['#efeff4','#57576e']
};
function iconType(category) {
  for (let i = 1; i < groups.length; i++) {
    if (groups[i][1](category)) return ['','agents','rag','rl','ml','eval','observe','safety'][i];
  }
  return 'other';
}
const priority = ['ML Engineering','Agent Harness Engineering','RAG Pipelines','RL Environments','Evaluation','Observability','Responsible AI','Agentic AI','MLOps'];
let data = [], active = 'All', limit = 9;
const search = document.querySelector('#search');
const format = document.querySelector('#format');
const filters = document.querySelector('#filters');
const resources = document.querySelector('#resources');
const count = document.querySelector('#catalog-count');
const more = document.querySelector('#more');
const empty = document.querySelector('#empty');

function renderFilters() {
  for (const [label] of groups) {
    const button = document.createElement('button');
    button.className = 'chip';
    button.textContent = label;
    button.type = 'button';
    button.setAttribute('aria-pressed', String(label === active));
    button.addEventListener('click', () => {
      active = label;
      limit = 9;
      for (const chip of filters.children) chip.setAttribute('aria-pressed', String(chip.textContent === active));
      render();
    });
    filters.append(button);
  }
}
function card(item) {
  const link = document.createElement('a');
  link.className = 'resource';
  link.href = item.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const type = iconType(item.category);
  const [tint, ink] = palettes[type];
  link.style.setProperty('--tint', tint);
  link.style.setProperty('--ink', ink);
  const top = document.createElement('div');
  top.className = 'resource-top';
  const icon = document.createElement('span');
  icon.className = 'icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<svg viewBox="0 0 24 24">' + glyphs[type] + '</svg>';
  const badge = document.createElement('span');
  badge.className = 'format';
  badge.textContent = item.type === 'playlist' ? 'Playlist' : 'Video';
  top.append(icon, badge);
  const title = document.createElement('h3');
  title.textContent = item.title;
  const creator = document.createElement('p');
  creator.className = 'creator';
  creator.textContent = item.provider;
  const bottom = document.createElement('div');
  bottom.className = 'resource-bottom';
  const meta = document.createElement('span');
  meta.textContent = item.category + ' · ' + item.level;
  const arrow = document.createElement('span');
  arrow.textContent = '↗';
  arrow.setAttribute('aria-hidden', 'true');
  bottom.append(meta, arrow);
  link.append(top, title, creator, bottom);
  return link;
}
function render() {
  const term = search.value.trim().toLowerCase();
  const matches = groups.find(g => g[0] === active)[1];
  const results = data.filter(item =>
    matches(item.category) &&
    (format.value === 'all' || item.type === format.value) &&
    (!term || [item.title,item.provider,item.category,item.level,item.language].join(' ').toLowerCase().includes(term))
  );
  resources.replaceChildren(...results.slice(0,limit).map(card));
  count.textContent = results.length + (results.length === 1 ? ' resource' : ' resources');
  empty.hidden = results.length > 0;
  more.hidden = results.length <= limit;
}
search.addEventListener('input', () => { limit = 9; render(); });
format.addEventListener('change', () => { limit = 9; render(); });
more.addEventListener('click', () => { limit += 9; render(); });
renderFilters();
fetch('./catalog/resources.json')
  .then(response => { if (!response.ok) throw new Error('Catalog unavailable'); return response.json(); })
  .then(items => {
    const rank = c => priority.includes(c) ? priority.indexOf(c) : priority.length;
    data = items.slice().sort((a,b) => rank(a.category) - rank(b.category));
    render();
  })
  .catch(() => {
    count.textContent = 'Catalog unavailable';
    empty.textContent = 'The catalog could not be loaded. Please refresh the page.';
    empty.hidden = false;
  });
