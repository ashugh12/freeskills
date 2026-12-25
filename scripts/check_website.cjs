// Validate topic coverage and direct watch/read links without network access.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const catalog = JSON.parse(fs.readFileSync('catalog/resources.json','utf8'));
const readings = JSON.parse(fs.readFileSync('catalog/readings.json','utf8'));
const source = fs.readFileSync('website/guides.js','utf8');
const {fields, paths, guides} = vm.runInNewContext(source+'\n;({fields, paths, guides})');
const topics = fields.flatMap(f=>f.topics);
assert.equal(new Set(topics).size,topics.length,'Duplicate topic in field directory');
const available = new Set(catalog.map(x=>x.category));
for (const category of available) assert.ok(topics.includes(category),'Unmapped category: '+category);
for (const topic of topics) assert.ok(available.has(topic),'Empty topic: '+topic);
for (const group of [paths,guides]) {
  assert.equal(new Set(group.map(x=>x.id)).size,group.length,'Duplicate guide ID');
  for (const path of group) {
    for (const topic of path.steps) assert.ok(readings[topic],'Missing watch/read pair: '+topic);
  }
}
for (const [topic,pair] of Object.entries(readings)) {
  assert.ok(catalog.some(x=>x.url===pair.video.url && x.title===pair.video.title),'Missing YouTube resource: '+topic);
  const video = new URL(pair.video.url);
  assert.equal(video.hostname,'www.youtube.com');
  const article = new URL(pair.article.url);
  assert.ok(article.protocol==='https:' && /(^|\.)substack\.com$|(^|\.)medium\.com$|^(x|twitter)\.com$/.test(article.hostname),'Invalid article host: '+topic);
  assert.equal(pair.article.access,'free','Article must be checked for free access: '+topic);
}
console.log(Object.keys(readings).length+' watch/read pairs, '+paths.length+' paths and '+guides.length+' guides checked');
const quick = JSON.parse(fs.readFileSync('catalog/quick-lessons.json','utf8'));
assert.equal(quick.length,topics.length,'Quick lesson count must match topics');
assert.equal(new Set(quick.map(x=>x.topic)).size,topics.length,'Duplicate quick lesson');
for (const item of quick) {
  assert.ok(topics.includes(item.topic),'Unknown quick topic: '+item.topic);
  assert.ok(Number.isInteger(item.minutes) && item.minutes > 0 && item.minutes < 10,'Invalid time: '+item.topic);
  assert.equal(new URL(item.source).protocol,'https:','Invalid source: '+item.topic);
  assert.equal(item.steps.length,3,'Expected three steps: '+item.topic);
  assert.equal(new Set(item.steps.map(s=>s.title)).size,3,'Duplicate step: '+item.topic);
  for (const step of item.steps) {
    assert.ok(step.title.trim() && step.explanation.trim(),'Empty step: '+item.topic);
  }
}
console.log(quick.length+' quick lessons checked');

const credentials = JSON.parse(fs.readFileSync('catalog/credentials.json','utf8'));
assert.equal(new Set(credentials.map(x=>x.url)).size,credentials.length,'Duplicate course URL');
for (const c of credentials) {
  for (const key of ['provider','title','kind','cost','description']) assert.ok(c[key]?.trim(),'Missing credential '+key);
  for (const key of ['url','source']) assert.equal(new URL(c[key]).protocol,'https:','Invalid credential link');
}
for (const provider of ['Anthropic','OpenAI','Google']) assert.ok(credentials.some(c=>c.provider===provider && c.cost==='Free'),'Missing free provider');
console.log(credentials.length+' courses and credentials checked');
