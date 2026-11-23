import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=await readFile(path.join(root,'content.js'),'utf8');
const context={window:{}};
vm.runInNewContext(source,context);
vm.runInNewContext(await readFile(path.join(root,'implementation.js'),'utf8'),context);
const data=context.window.PORTFOLIO;
const ids=new Set();
assert.equal(data.skillScale.length,5);
for(const skill of data.skills){
  assert(Number.isInteger(skill.level)&&skill.level>=1&&skill.level<=5,'Invalid skill rating');assert(skill.evidence.length&&skill.next&&skill.summary,'Skill rating needs evidence and limits');
  for(const work of skill.works||[]){
    assert(work.title&&work.date&&work.alt&&work.note,'Incomplete skill work');
    const file=path.resolve(root,work.image);assert(file.startsWith(path.join(root,'assets','images')+path.sep),'Unsafe skill image path');await access(file);
    const url=new URL(work.url);assert.equal(url.protocol,'https:');assert(!url.username&&!url.password&&!url.searchParams.has('token'),'Unsafe skill source URL');
  }
}
for(const p of data.projects){
  assert(!ids.has(p.id),'Duplicate project ID: '+p.id);ids.add(p.id);
  for(const field of ['title','date','intro','role','goal','result','boundary'])assert(p[field],p.id+' missing '+field);
  assert(p.contributions.length>0,p.id+' missing contributions');
  for(const link of p.links){const url=new URL(link.url);assert.equal(url.protocol,'https:');assert(!url.username&&!url.password,'Credentials in link');assert(!url.searchParams.has('token'),'Token in link');}
  if(p.image){assert(p.image.startsWith('assets/images/'));await access(path.join(root,p.image));assert(p.imageAlt);}
}
const eventIds=new Set();
for (const [id, guide] of Object.entries(data.implementations)) {
  assert(ids.has(id) && guide.cases.length, 'Missing project or implementation cases: '+id);
  const repo = new URL(guide.repository);
  assert.equal(repo.origin, 'https://github.com');
  for (const example of guide.cases) {
    assert(example.title && example.steps.length >= 2, 'Incomplete implementation flow: '+id);
    for (const step of example.steps) {
      const url = new URL(step.url);
      assert(step.title && step.body && step.file, 'Missing source description: '+id);
      assert(Number.isInteger(step.start) && Number.isInteger(step.end) && step.start > 0 && step.end >= step.start);
      assert.equal(url.origin, repo.origin);
      assert(url.pathname.startsWith(repo.pathname+'/blob/') && /\/blob\/[a-f0-9]{40}\//.test(url.pathname));
      assert.equal(decodeURIComponent(url.pathname).split('/').pop(), step.file);
      assert.equal(url.hash, '#L'+step.start+(step.end > step.start ? '-L'+step.end : ''));
      if (step.code) assert.equal(step.code.split('\n').length, step.end-step.start+1);
      else assert(guide.label && step.file.endsWith('.md'), 'Missing code excerpt: '+id);
    }
  }
}
for (const project of data.projects.filter(project=>project.type === 'TEAM PROJECT')) {
  assert(project.myWork && data.implementations[project.id], 'Team project needs individual work and sources: '+project.id);
}
for(const [id,resources] of Object.entries(data.resources||{})){
  assert(ids.has(id),'Resources refer to a missing project');
  for(const item of resources){
    assert(['build','document'].includes(item.kind)&&item.title&&item.format&&item.note,'Incomplete resource');
    if(item.url.startsWith('assets/docs/')){
      const file=path.resolve(root,item.url);assert(file.startsWith(path.join(root,'assets','docs')+path.sep),'Unsafe resource path');await access(file);
    }else{const url=new URL(item.url);assert.equal(url.protocol,'https:');assert(!url.username&&!url.password&&!url.searchParams.has('token'),'Unsafe resource URL');}
  }
}
for(const event of data.timeline){const id=event.project||event.id;assert(!eventIds.has(id),'Duplicate timeline event');eventIds.add(id);if(event.project)assert(ids.has(event.project),'Missing project for timeline: '+event.project);}
for(const id of data.featured)assert(ids.has(id),'Missing featured project: '+id);
assert.equal(data.timeline.filter(e=>e.project).length,data.projects.length,'A project is absent from the timeline');
const html=await readFile(path.join(root,'index.html'),'utf8');
const htmlIds=[...html.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(htmlIds).size,htmlIds.length,'Duplicate HTML ID');
for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const value=m[1];
  if(value.startsWith('#'))assert(htmlIds.includes(value.slice(1)),'Broken anchor: '+value);
  else if(!value.includes('://'))await access(path.join(root,value));
}
assert(html.includes('My TimeLine')&&html.includes('나의 타임라인'));
assert(!html.includes('배우고, 일하고, 만들어 온 기록.'));
assert(!source.includes('notion-file-block://')&&!source.includes('X-Amz-'),'Private file reference');
await access(path.join(root,'assets/fonts/OFL.md'));
const css=await readFile(path.join(root,'styles.css'),'utf8');
for(const match of css.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g)){
  const asset=path.resolve(root,match[1]);assert(asset.startsWith(root+path.sep),'CSS asset leaves site');await access(asset);
}
console.log('PASS: '+data.timeline.length+' timeline entries, '+data.projects.length+' project details, '+data.featured.length+' featured projects; local assets, anchors, source fields and public URL format.');
