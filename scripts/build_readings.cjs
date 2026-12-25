// Render the same watch/read paths available on the website for GitHub readers.
const fs = require('node:fs');
const vm = require('node:vm');
const {paths,guides} = vm.runInNewContext(fs.readFileSync('website/guides.js','utf8')+'\n;({paths,guides})');
const readings = JSON.parse(fs.readFileSync('catalog/readings.json','utf8'));
const escape = s=>s.replace(/[\\[\]]/g,'\\$&').replace(/\n/g,' ');
const lines = ['# Watch & read learning paths','','Each step links to a YouTube lesson or playlist and a free article. Access can change over time.',''];
for (const [heading,items] of [['Learning paths',paths],['Tool guides',guides]]) {
  lines.push('## '+heading,'');
  for (const item of items) {
    lines.push('### '+item.title,'',item.description,'');
    item.steps.forEach((topic,i)=>{
      const pair=readings[topic];
      lines.push((i+1)+'. **'+topic+'** — [YouTube]('+pair.video.url+') · [Free article: '+escape(pair.article.title)+']('+pair.article.url+')');
    });
    lines.push('');
  }
}
const content=lines.join('\n');
const target='docs/learning-paths.md';
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target,'utf8')!==content) { console.error('Learning paths index is out of date'); process.exit(1); }
} else fs.writeFileSync(target,content);
