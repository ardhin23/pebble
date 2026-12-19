import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";
const code=fs.readFileSync("public/information.js","utf8");
function visit(path, enabled=true, privateMode=false) {
  const scripts=[], buttons=[], links=[], window={};
  const box={append(node){if(node.type==="button") buttons.push(node)},replaceChildren(){buttons.length=0},querySelector(){return {focus(){}}}};
  const document={title:"Guide", cookie:"", createElement(){return {}},head:{append(node){scripts.push(node.src)}},
    getElementById(id){return id==="funding"?{append(node){if(node.href)links.push(node.href)}}:box}};
  const location=new URL(path,"https://pebblesays.xyz");
  location.reload=()=>{};
  const src=enabled?code.replace(/const measurementId = .*?;/,'const measurementId = "G-TEST12345";').replace(/const coffeeHandle = .*?;/,'const coffeeHandle = "example";'):code;
  vm.runInNewContext(src,{location,window,document,navigator:{globalPrivacyControl:privateMode},
    sessionStorage:{getItem(){},setItem(){}}});
  return {scripts,buttons,links,window};
}
for(const path of ["/","/index.html","https://example.org/about.html","/about.html?q=test"]){
 const result=visit(path);
 assert.equal(result.scripts.length+result.buttons.length,0);
}
for(const path of ["/about","/about.html","/handbook","/handbook.html#guide"]){
 assert.equal(visit(path,false).scripts.length,0);
 assert.equal(visit(path,true,true).buttons.length,0);
 const {buttons,scripts,window}=visit(path);
 assert.equal(scripts.length,0);
 buttons.find(b=>b.textContent==="Decline").onclick();
 assert.equal(scripts.length,0);
 buttons.find(b=>b.textContent==="Allow analytics").onclick();
 assert.equal(scripts.length,1);
 assert.equal(window.dataLayer.at(-1)[2].page_location,"https://pebblesays.xyz"+path.split("#")[0]);
 buttons[0].onclick();
 assert(window["ga-disable-G-TEST12345"]);
}
for(const f of ["app/layout.js","app/page.js","app/panels.js"])
 assert.doesNotMatch(fs.readFileSync(f,"utf8"),/information\.js|google-analytics|googletagmanager|gtag\(/);
console.log("Information page consent, revocation, alias and board isolation tests passed");
