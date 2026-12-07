import { expect, test } from "@playwright/test";

// Runs in the "producao" project: the real hostname points at the local server. clarity.ms is intercepted
// and answered with a stub, so nothing reaches Microsoft.
test("on the production hostname the project's Clarity tag loads once", async ({ page }) => {
  const requests: string[] = [];
  await page.route(/clarity\.ms/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ contentType: "text/javascript", body: "window.__clarityStub = (window.__clarityStub || 0) + 1;" });
  });
  await page.goto("/");
  await expect.poll(() => page.evaluate(() => (window as Window & { __clarityStub?: number }).__clarityStub ?? 0)).toBe(1);
  expect(requests).toEqual(["https://www.clarity.ms/tag/zpkcmohbir"]);
});
