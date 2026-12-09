import fs from "node:fs";
import path from "node:path";

export interface UserCredentials {
  username: string;
  password: string;
}

export interface EnvConfig {
  baseUrl: string;
  users: Record<string, UserCredentials>;
}

/**
 * Pick the environment with the `tst_env` variable (same idea as the work repo):
 *   cross-env tst_env=qa npx playwright test
 * It loads playwright/config/<tst_env>.json. Default: demo.json
 */
const envName = process.env.tst_env || "demo";
const configFile = path.join(process.cwd(), "playwright", "config", `${envName}.json`);

if (!fs.existsSync(configFile)) {
  throw new Error(`Config file not found for tst_env="${envName}": ${configFile}`);
}

export const config: EnvConfig = JSON.parse(fs.readFileSync(configFile, "utf-8"));

// Optional override from the command line: BASE_URL=https://... npx playwright test
if (process.env.BASE_URL) {
  config.baseUrl = process.env.BASE_URL;
}
