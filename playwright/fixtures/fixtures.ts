import { createBdd, test as base } from "playwright-bdd";
import { config, type EnvConfig } from "../config/config";

type Fixtures = {
  /** The loaded environment config (baseUrl, users) */
  env: EnvConfig;
  /** Shared storage between steps of one scenario, e.g. ctx.projectName = "..." */
  ctx: Record<string, unknown>;
};

export const test = base.extend<Fixtures>({
  // biome-ignore lint/correctness/noEmptyPattern: Playwright fixtures need the object pattern
  env: async ({}, use) => {
    await use(config);
  },
  // biome-ignore lint/correctness/noEmptyPattern: Playwright fixtures need the object pattern
  ctx: async ({}, use) => {
    await use({});
  },
});

export const { Given, When, Then, Before, After } = createBdd(test);
