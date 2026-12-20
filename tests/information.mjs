import assert from "node:assert/strict";
import vm from "node:vm";
import fs from "node:fs";
const code=fs.readFileSync("public/information.js","utf8");
function visit(path, enabled=true, privateMode=false) {
  const scripts=[], buttons=[], links=[], window={addEventListener(){}};
  const box={append(node){if(node.type==="button") buttons.push(node)},replaceChildren(){buttons.length=0},querySelector(){return {focus(){}}}};
  const document={title:"Guide", cookie:"", createElement(){return {append(){}}},head:{append(node){scripts.push(node.src)}},
    getElementById(id){return id==="funding"?{append(...nodes){for(const node of nodes)if(node.href)links.push(node.href)}}:box}};
  const location=new URL(path,"https://pebblesays.xyz");
  location.reload=()=>{};
  const src=enabled?code.replace(/const measurementId = .*?;/,'const measurementId = "G-TEST12345";'):code;
  vm.runInNewContext(src,{location,window,document,navigator:{globalPrivacyControl:privateMode},
    sessionStorage:{getItem(){},setItem(){}}});
  return {scripts,buttons,links,window};
}
for(const path of ["/","/index.html","https://example.org/about.html","/about.html?q=test"]){
 const result=visit(path);
 assert.equal(result.scripts.length+result.buttons.length,0);
}
for(const path of ["/about","/about.html","/handbook","/handbook.html#guide"]){
 const real=visit(path,false);
 assert.equal(real.scripts.length,0);
 assert.equal(real.links.length,0);
 const consent=real.buttons.find(b=>b.textContent==="Allow analytics");
 consent.onclick();
 consent.onclick();
 assert.equal(real.scripts.length,1);
 assert.equal(real.window.dataLayer.filter(args=>args[0]==="config").length,1);
 assert(!real.window.dataLayer.some(args=>args[1]==="page_view"));
 assert.equal(real.scripts[0],"https://www.googletagmanager.com/gtag/js?id=G-NN4XHK1P1T");
 const config=real.window.dataLayer.find(args=>args[0]==="config")[2];
 assert.equal(config.allow_google_signals,false);
 assert.equal(config.allow_ad_personalization_signals,false);
 assert.equal(config.send_page_view,true);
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
