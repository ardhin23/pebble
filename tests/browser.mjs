import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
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
    await click("Contact");
    const draft = page.getByRole("button",{name:"Open email draft"});
    assert(await draft.isDisabled());
    await page.getByLabel("Message (required)").fill("A & B? + %");
    assert(await draft.isEnabled());
    await audit();
    await context.grantPermissions(["clipboard-read","clipboard-write"]);
    await click("Copy contact details and message");
    await page.getByText("Copied. Paste into your email app.").waitFor();
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),
      "ardhin23@gmail.com\n\nPebble feedback\n\nA & B? + %");
    await page.keyboard.press("Escape");
    await click("Contact");
    assert.equal(await page.getByLabel("Message (required)").inputValue(),"");
    await click("Close");
    await click("Settings");
    await page.getByRole("combobox").selectOption("id");
    await click("Tutup");
    await page.evaluate(()=>{
      const db=localStorage.getItem("pebble5");
      if(!db) throw Error("Missing board");
      localStorage.setItem("pebble4",db);
      localStorage.removeItem("pebble5");
    });
    await context.setOffline(true);
    await page.reload();
    await page.getByRole("button", { name: "Pengaturan" }).waitFor();
    await audit();
    await click("Ketik · Pesanku");
    await click("Please wait");
    await click("Kelola kartu");
    await click("Edit Ya");
    await audit();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await page.addInitScript(()=>localStorage.setItem("pebbleTotals",'{"cards":9}'));
    await page.goto("http://127.0.0.1:8080/basic.html");
    assert.equal(await page.locator("main div").count(), 108);
    await page.locator("#id").check();
    assert(await page.getByText("Tunjuk pesan",{exact:true}).isVisible());
    assert(!(await page.getByText("Point to a message",{exact:true}).isVisible()));
    await page.goto("http://127.0.0.1:8080/handbook");
    assert.equal(await page.locator("article").count(),16);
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
