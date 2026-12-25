// Check that catalog topics and guided steps stay connected.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const catalog = JSON.parse(fs.readFileSync('catalog/resources.json','utf8'));
const source = fs.readFileSync('website/guides.js','utf8');
const {fields, paths, guides} = vm.runInNewContext(source+'\n;({fields, paths, guides})');
const topics = fields.flatMap(f=>f.topics);
assert.equal(new Set(topics).size,topics.length,'Duplicate topic in field directory');
const available = new Set(catalog.map(x=>x.category));
for (const category of available) assert.ok(topics.includes(category),'Unmapped category: '+category);
for (const topic of topics) assert.ok(available.has(topic),'Empty topic: '+topic);
for (const path of paths) {
  for (const [topic] of path.steps) assert.ok(available.has(topic),'Missing path topic: '+topic);
}
for (const group of [paths,guides]) assert.equal(new Set(group.map(x=>x.id)).size,group.length,'Duplicate guide ID');
console.log(catalog.length+' resources, '+fields.length+' fields, '+paths.length+' paths, '+guides.length+' guides checked');
