const { test, expect } = require("@playwright/test");

test("desktop carousel follows a clipped horizontal arc", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("http://localhost:3000");
  await page.locator("#certifications").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);

  const stage = page.locator("#certifications .certification-stage");
  const cards = page.locator("#certifications .certification-card-position");
  await expect(cards).toHaveCount(5);

  const stageBox = await stage.boundingBox();
  const cardBoxes = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const rect = element.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    }),
  );

  cardBoxes.forEach((box) => {
    expect(box.top).toBeGreaterThanOrEqual(stageBox?.top ?? 0);
    expect(box.bottom).toBeLessThanOrEqual(stageBox?.bottom ?? 0);
  });

  const firstLeft = await cards.first().evaluate((element) =>
    getComputedStyle(element).left,
  );
  await page.waitForTimeout(500);
  const nextLeft = await cards.first().evaluate((element) =>
    getComputedStyle(element).left,
  );
  expect(nextLeft).not.toBe(firstLeft);

  const shell = page.locator("#certifications .certification-card-shell").first();
  await shell.hover({ force: true });
  await expect(
    page.locator("#certifications .certification-tooltip").first(),
  ).toHaveCSS("opacity", "1");
  await shell.click({ force: true });
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("mobile carousel remains compact and contained", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000");
  await page.locator("#certifications").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);

  const stage = await page.locator("#certifications .certification-stage").boundingBox();
  const card = await page.locator("#certifications .certification-card-position").first().boundingBox();
  expect(stage?.width).toBeLessThanOrEqual(390);
  expect(card?.width).toBeLessThanOrEqual(105);
  expect(card?.height).toBeLessThanOrEqual(140);
});
