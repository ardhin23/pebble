import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
const {translator,cardLabels} = await import(process.cwd()+"/app/id.mjs");
const localizedLabel=translator("id");
const browser = await chromium.launch();
try {
  for (const width of [320, 1280]) {
    const context = await browser.newContext({
      viewport: { width, height: 800 },
    });
    await context.addInitScript(()=>{
      window.spoken=[];
      Object.defineProperty(window,"SpeechSynthesisUtterance",{value:class {constructor(text){this.text=text}}});
      Object.defineProperty(window,"speechSynthesis",{value:{
        speak(u){if(window.busy)throw Error("overlap");window.busy=true;window.spoken.push(u.text)},
        cancel(){window.busy=false}
      }});
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const click = (name) =>
      page.getByRole("button", { name, exact: true }).click();
    const audit = async () => {
      const a = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      console.log(
        width,
        a.violations.map((x) => x.id),
      );
      assert.equal(a.violations.length, 0);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    };
    await page.addInitScript(()=>localStorage.setItem("pebbleTotals",'{"cards":9}'));
    await page.goto("http://127.0.0.1:8080/");
    await page.getByText("Offline copy installed").waitFor();
    await audit();
    assert.equal(await page.getByRole("button",{name:localizedLabel("Settings")}).count(),0);
    await click("Type · My message");
    await page.getByRole("textbox").fill("Please wait");
    await click("Save phrase");
    await click("Please wait");
    await click("Partner mode");
    await click("Next");
    await click("End without choosing");
    await page.getByText("Please wait", { exact: true }).waitFor();
    await click("Privacy");
    assert.equal(await page.getByRole("dialog").getByRole("checkbox").count(),0);
    await click("Close");
    await click("Yes");
    assert.equal(await page.evaluate(()=>localStorage.getItem("pebbleTotals")),null);
    assert.equal(await page.getByRole("button",{name:"Now & next"}).count(),0);
    for (const name of ["Contact","Basic board","More ways","Board backup"]) assert.equal(await page.getByText(name,{exact:true}).count(),0);
    await click("Body");
    await audit();
    assert(await page.locator(".bodyMap svg").evaluate(el=>el.clientWidth>90 && el.clientHeight>180));
    await click("Head");
    await audit();
    await click("Itchy");
    await click("A little");
    await click("Undo");
    await click("A lot");
    await page.locator(".message").getByText("My head feels very itchy.").waitFor();
    await click("Start over");
    await click("Partner mode");
    for(let i=0;i<7;i++) await click("Next");
    await click("Select Stomach");
    await click("Hurts");
    await audit();
    await click("A lot");
    await audit();
    await page.locator(".message").getByText("My stomach hurts a lot.",{exact:true}).waitFor();
    await click("Partner mode");
    await page.getByLabel("Partner question (optional)").fill("Try another?");
    await audit();
    await page.getByRole("button",{name:"Select Yes"}).focus();
    await page.keyboard.press("ArrowRight");
    await page.getByRole("button",{name:"Select No",exact:true}).waitFor();
    await page.keyboard.press("Escape");
    await page.locator(".message").getByText("My stomach hurts a lot.",{exact:true}).waitFor();
    await click("Partner mode");
    assert.equal(await page.getByLabel("Partner question (optional)").inputValue(),"");
    await page.getByRole("button",{name:"Select Yes"}).focus();
    await page.keyboard.press("Space");
    await page.locator(".message").getByText("Yes",{exact:true}).waitFor();
    await click("Feelings");
    await click("Join cards");
    await click("Phrase packs");
    assert.equal(await page.locator('dialog input,dialog [download]').count(),0);
    await audit();
    await click("I want to try again.");
    assert.deepEqual(await page.evaluate(()=>window.spoken),[]);
    await click("Allow speech this session");
    await page.locator(".message").getByText("I want to try again.",{exact:true}).waitFor();
    await click("Phrase packs");
    await click("Please wait");
    await page.locator(".message").getByText("Please wait",{exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>window.spoken),["I want to try again.","Please wait"]);
    await click("Stop voice");
    await click("Body");
    await click("Hands");
    await click("Feels good");
    await click("A lot");
    await page.locator(".bodyResult").getByRole("button",{name:"Speak"}).click();
    assert.equal(await page.evaluate(()=>window.spoken.at(-1)),"My hands feel really good.");
    await click("Clear message");
    await click("Feelings");
    await click("Settings");
    await click("Four cards per page");
    await click("Larger card labels");
    await click("Close");
    assert.equal(await page.locator(".cards button").count(),4);
    await click("Next");
    await audit();
    await click("Previous");
    await click("Settings");
    await page.getByRole("combobox").selectOption("id");
    await click(localizedLabel("Close"));
    for (const exit of ["Escape", "Close", "End without choosing"]) {
      const trigger = page.getByRole("button",{name:localizedLabel("Partner mode"),exact:true});
      await trigger.click();
      const dialog = page.locator("dialog[open]");
      await dialog.getByText(/Gunakan tombol panah/).waitFor();
      assert.equal(await page.locator("html.dialog-open").count(),1);
      await dialog.getByRole("combobox").selectOption("2500");
      await dialog.evaluate(el=>{el.scrollTop=el.scrollHeight});
      if (exit==="Escape") await page.keyboard.press("Escape");
      else await click(localizedLabel(exit));
      await page.locator("dialog").waitFor({state:"detached"});
      assert.equal(await page.locator("html.dialog-open").count(),0);
      assert.equal(await page.getByText(/Gunakan tombol panah/).count(),0);
      assert(await trigger.evaluate(el=>el===document.activeElement));
    }
    await page.evaluate(()=>{
      const db=localStorage.getItem("pebble6");
      if(!db) throw Error("Missing board");
      localStorage.setItem("pebble5",db);
      localStorage.removeItem("pebble6");
    });
    await context.setOffline(true);
    await page.reload();
    await page.getByRole("button", { name: localizedLabel("Settings") }).waitFor();
    await audit();
    for(const label of ["Body","Arms","Cold","A lot"]) await click(localizedLabel(label));
    await audit();
    await click(localizedLabel("Type")+" · "+localizedLabel("My message"));
    await click("Please wait");
    await click(localizedLabel("Manage cards"));
    await click(localizedLabel("Edit")+" "+cardLabels[0]);
    await audit();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await page.addInitScript(()=>localStorage.setItem("pebbleTotals",'{"cards":9}'));
    await page.goto("http://127.0.0.1:8080/handbook");
    assert.equal(await page.locator("article").count(),16);
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.equal(await page.locator('[lang=id]').count(),0);
    await audit();
    assert.deepEqual(errors, []);
    await context.close();
  }
} finally {
  await browser.close();
}

// Exercise temporary storage, recovery, content privacy and the public handbook.
const smoke=await chromium.launch()
try{
 const ctx=await smoke.newContext({viewport:{width:390,height:844}})
 const p=await ctx.newPage(), external=[], failures=[]
 p.on('request',r=>{if(new URL(r.url()).hostname!=='127.0.0.1'&&/^https?:/.test(r.url()))external.push(r.url())})
 p.on('pageerror',e=>failures.push(e.message))
 const root='http://127.0.0.1:8080/'
 const btn=name=>p.getByRole('button',{name,exact:true}).click()
 await p.goto(root)
 await p.getByText('Offline copy installed').waitFor()
 await btn('Type · My message')
 await p.getByRole('textbox').fill('Temporary test message')
 await btn('Show message')
 await p.getByText('Temporary test message',{exact:true}).waitFor()
 await btn('Speak')
 await p.getByRole('heading',{name:'Voice privacy'}).waitFor()
 await btn('Cancel')
 await p.reload()
 await p.getByText('Choose a card').waitFor()
 assert.equal(await p.getByText('Temporary test message').count(),0)
 assert.equal(await p.evaluate(()=>localStorage.getItem('pebbleTotals')),null)
 await ctx.setOffline(true)
 await p.goto(root+'handbook.html#story')
 assert.equal(await p.locator('article').count(),16)
 assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://pebblesays.xyz/handbook')
 assert.deepEqual(external,[]);assert.deepEqual(failures,[])
 await ctx.close()
 const restricted=await smoke.newContext()
 await restricted.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('Disabled')}}))
 const tab=await restricted.newPage()
 await tab.goto(root)
 await tab.getByRole('button',{name:'Yes',exact:true}).click()
 await tab.locator('.message').getByText('Yes',{exact:true}).waitFor()
 await restricted.close()
}finally{await smoke.close()}
