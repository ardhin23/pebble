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
    for (const name of ["Contact","Basic board"]) assert.equal(await page.getByText(name,{exact:true}).count(),0);
    await click("More ways");
    assert(await page.locator(".bodyMap svg").evaluate(el=>el.clientWidth>90 && el.clientHeight>180));
    await click("Stomach");
    await click("A lot");
    await audit();
    await click("Show message");
    await page.locator(".message").getByText("Stomach · A lot",{exact:true}).waitFor();
    await click("Partner mode");
    await page.getByLabel("Partner question (optional)").fill("Try another?");
    await audit();
    await page.getByRole("button",{name:"Select Yes"}).focus();
    await page.keyboard.press("ArrowRight");
    await page.getByRole("button",{name:"Select No",exact:true}).waitFor();
    await page.keyboard.press("Escape");
    await page.locator(".message").getByText("Stomach · A lot",{exact:true}).waitFor();
    await click("Partner mode");
    assert.equal(await page.getByLabel("Partner question (optional)").inputValue(),"");
    await page.getByRole("button",{name:"Select Yes"}).focus();
    await page.keyboard.press("Space");
    await page.locator(".message").getByText("Yes",{exact:true}).waitFor();
    await click("Phrase packs");
    const input=page.getByRole("dialog").locator('input[type=file]');
    await input.setInputFiles({name:"invalid.json",mimeType:"application/json",buffer:Buffer.from("{}")});
    await page.getByText(/Invalid pack/).waitFor();
    await input.setInputFiles({name:"test.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify({format:"pebble-phrases-1",phrases:["Please wait","Another phrase"]}))});
    await page.getByLabel("Another phrase").waitFor();
    assert.equal(await page.getByRole("dialog").getByRole("checkbox").count(),1);
    await click("Cancel");
    await click("Try a conversation pack");
    await page.getByLabel("I want to try again.").check();
    await audit();
    await click("Add selected phrases (1)");
    await page.getByRole("dialog").getByLabel("I want to try again.").check();
    const downloading=page.waitForEvent("download");
    await click("Download selected phrases (1)");
    const file=await downloading;
    const json=JSON.parse((await import("node:fs")).readFileSync(await file.path(),"utf8"));
    assert.deepEqual(json,{format:"pebble-phrases-1",phrases:["I want to try again."]});
    await click("Close");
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
 await btn('Board backup')
 await p.getByText('Settings stay on this browser').waitFor()
 const bad={name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')}
 await p.locator('input[type="file"]').setInputFiles(bad)
 await p.getByText('Invalid backup. No changes made.').waitFor()
 await btn('Close')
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
 assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://pebblesays.xyz/handbook.html')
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
