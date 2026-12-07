import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

const port = 4173;

const bddTestDir = defineBddConfig({
  features: "e2e/features/*.feature",
  steps: "e2e/steps/*.ts",
  outputDir: ".features-gen",
  language: "pt",
});

export default defineConfig({
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${port}`,
  },
  projects: [
    { name: "chromium", testDir: "./e2e", testIgnore: /producao\.spec\.ts/, use: { ...devices["Desktop Chrome"] } },
    // production hostname mapped to the local server, to test what only runs in production (Clarity);
    // plain HTTP, so Chrome's automatic HTTPS upgrade is off
    {
      name: "producao",
      testDir: "./e2e",
      testMatch: /producao\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        baseURL: `http://marciowendell.com.br:${port}`,
        launchOptions: { args: ["--host-resolver-rules=MAP marciowendell.com.br 127.0.0.1", "--disable-features=HttpsUpgrades"] },
      },
    },
    // reduced motion keeps the BDD scenarios independent of animation timing
    { name: "bdd", testDir: bddTestDir, use: { ...devices["Desktop Chrome"], reducedMotion: "reduce" } },
    {
      name: "bdd-celular",
      testDir: bddTestDir,
      use: { ...devices["Pixel 7"], viewport: { width: 360, height: 740 }, reducedMotion: "reduce" },
    },
  ],
  webServer: {
    command: `npx serve out -l ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
