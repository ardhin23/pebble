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
    await click("Privacy & usage");
    const opt = page.getByRole("checkbox");
    assert(!(await opt.isChecked()));
    await opt.check();
    await click("Close");
    await click("Yes");
    const state = () =>
      page.evaluate(() => localStorage.getItem("pebbleTotals"));
    assert.equal(JSON.parse(await state()).cards, 1);
    await click("Privacy & usage");
    await opt.uncheck();
    assert.equal(await state(), null);
    await click("Close");
    await click("Settings");
    await page.getByRole("combobox").selectOption("id");
    await click("Tutup");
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
    await page.goto("http://127.0.0.1:8080/basic.html");
    assert.equal(await page.locator("main div").count(), 108);
    assert.deepEqual(errors, []);
    await context.close();
  }
} finally {
  await browser.close();
}
