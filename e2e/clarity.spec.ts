import { expect, test } from "@playwright/test";

// On localhost Clarity never loads, so tests and development send nothing to the dashboard.
test("no request goes to clarity.ms on localhost", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/clarity\.ms/.test(request.url())) requests.push(request.url());
  });
  await page.route(/clarity\.ms/, (route) => route.abort());
  for (const path of ["/", "/curriculo/"]) {
    await page.goto(path, { waitUntil: "load" });
    await page.waitForTimeout(500);
  }
  expect(requests).toEqual([]);
});
