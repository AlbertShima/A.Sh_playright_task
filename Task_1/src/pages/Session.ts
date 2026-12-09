import fs from "node:fs";
import type { BrowserContext } from "@playwright/test";
import { authFile, type SauceUser } from "../config/env";

/**
 * Logs a user in by loading the session the "setup" project saved for them (.auth/<user>.json).
 * No credentials are typed inside a scenario: the real login form runs only once, in tests/setup/auth.setup.ts.
 */
export async function loadSavedSession(context: BrowserContext, user: SauceUser): Promise<void> {
  const file = authFile(user);
  if (!fs.existsSync(file)) {
    throw new Error(`No saved session for "${user}" at ${file}. Run the "setup" project first (npm test does it).`);
  }
  const state = JSON.parse(fs.readFileSync(file, "utf-8")) as { cookies: Parameters<BrowserContext["addCookies"]>[0] };
  await context.addCookies(state.cookies);
}
