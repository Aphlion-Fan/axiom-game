import { test, expect } from "@playwright/test";
test("调查、续玩、通信与升级", async ({ page }, info) => {
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  page.setDefaultTimeout(6500);
  const at = (k) => page.locator('[data-act="' + k + '"]:visible').last();
  async function click(...keys) {
    for (const k of keys)
      await at(k)[info.project.use.hasTouch ? "tap" : "click"]();
  }
  const shot = async (name) =>
    page.screenshot({ path: info.outputPath(name + ".png") });
  await page.goto("/");
  await shot("cover");
  await click("new", "bag", "close", "map", "brief", "land");
  await shot("field");
  await click(
    "clue0",
    "close",
    "clue1",
    "close",
    "enter",
    "guess0",
    "part0",
    "test",
  );
  await page.reload();
  await click("continue");
  await expect(page.locator(".feedback")).toContainText("静止");
  await click("part1", "test", "next", "advance", "enter");
  if (info.project.name === "desktop") await at("part0").dragTo(at("slot0"));
  else await click("part0");
  await click("part1", "test");
  await expect(page.locator(".feedback")).toContainText("右段");
  await click(
    "slot1",
    "part2",
    "test",
    "next",
    "advance",
    "enter",
    "part3",
    "part1",
    "test",
  );
  await shot("lab");
  await click(
    "next",
    "advance",
    "enter",
    "part2",
    "test",
    "next",
    "advance",
    "base",
    "build",
  );
  await expect(page.locator("h1")).toContainText("Lv.2");
  await expect(page.locator("header")).toContainText("20");
  await page.reload();
  await click("continue");
  await expect(at("build")).toHaveCount(0);
  await expect(page.locator("header")).toContainText("20");
  await click("notes");
  await expect(page.locator("dialog")).toContainText("未知信号");
  expect(errors).toEqual([]);
});

test("存档隔离、四级提示及本地提问", async ({ page }) => {
  await page.goto("/");
  const hit = async (k) =>
    page
      .locator('[data-act="' + k + '"]:visible')
      .last()
      .click();
  await hit("new");
  await hit("chat");
  await page.locator("input").fill("声音如何通过金属？");
  await hit("ask");
  await expect(page.locator("#answer")).toContainText("固体");
  for (let step = 1; step <= 4; step++) {
    await hit("hint");
    await expect(page.locator("dialog h2")).toContainText(step + "/4");
  }
  await hit("close");
  await hit("map");
  await hit("brief");
  await hit("land");
  await hit("clue0");
  await hit("close");
  await hit("settings");
  await hit("cover");
  await hit("new");
  await expect(page.locator("header")).toContainText("0/5");
  await hit("cover");
  await hit("saves");
  await hit("save0");
  await expect(page.locator("main")).toHaveClass("field");
  await expect(page.locator(".objective")).toContainText("1/2");
});
