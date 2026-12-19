import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const source=fs.readFileSync('public/canonical.js','utf8');
function simulate(url,action,online=true) {
 const loc=new URL(url), handlers={};
 let redirect='',probe,expire;
 loc.replace=v=>redirect=v;
 class Image{constructor(){probe=this;this.naturalWidth=137;this.naturalHeight=43}}
 vm.runInNewContext(source,{location:loc,navigator:{onLine:online},Image,URL,URLSearchParams,addEventListener:(name,fn)=>handlers[name]=fn,setTimeout:fn=>expire=fn});
 if(probe){
 assert.equal(probe.src,'https://pebblesays.xyz/pebble-ready-v4.svg');
 assert.equal(probe.referrerPolicy,'no-referrer');
 if(action==='late')expire();
 if(action==='parking')probe.naturalWidth=1;
 handlers[action]?.();
 if(action!=='failed')probe.onload();
 }
 return redirect;
}
const old='https://pebble-talk-3boards.ardhin23.chatgpt.site/',live='https://pebblesays.xyz/';
for(const path of ['','handbook.html#guide','handbook','about.html#support','about'])assert.equal(simulate(old+path),live+path);
assert.equal(simulate('https://www.pebblesays.xyz/?private=abc'),live);
for(const url of [old+'?local=1',live,'https://example.com/','file:///tmp/handbook.html',old+'//example.com'])assert.equal(simulate(url),'');
for(const event of ['late','parking','failed','pointerdown','keydown','touchstart','input'])assert.equal(simulate(old,event),'');
assert.equal(simulate(old,null,false),'');
console.log('Redirect, domain migration, offline and active-turn guards passed');
