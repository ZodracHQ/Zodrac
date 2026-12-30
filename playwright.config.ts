import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:3100";

/** Runs against the built web app. Run `pnpm build` first, and give an empty database in DATABASE_URL. */
export default defineConfig({
  testDir: "e2e",
  // One story, told in order on one database.
  workers: 1,
  fullyParallel: false,
  timeout: 30_000,
  expect: { timeout: 7_000 },
  use: { ...devices["Desktop Chrome"], baseURL: url, trace: "off", screenshot: "only-on-failure" },
  webServer: {
    command: "node apps/server/src/main.ts",
    url: `${url}/health`,
    env: { PORT: "3100", ZODRAC_URL: url, ZODRAC_SECRET: "only-for-tests-0123456789abcdefghij" },
  },
});
