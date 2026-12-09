import fs from "node:fs";
import path from "node:path";
import { parseEnv } from "node:util";

/**
 * Configuration is read from environment variables.
 * Priority: real env vars (CI secrets) > .env (local, git-ignored) > .env.example (committed defaults).
 */
for (const file of [".env", ".env.example"]) {
  const fullPath = path.resolve(process.cwd(), file);
  if (!fs.existsSync(fullPath)) continue;
  const values = parseEnv(fs.readFileSync(fullPath, "utf-8"));
  for (const [key, value] of Object.entries(values)) {
    if (process.env[key] === undefined && value !== undefined) process.env[key] = value;
  }
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing configuration value "${name}". See .env.example.`);
  return value;
}

export const env = {
  uiBaseUrl: required("UI_BASE_URL"),
  apiBaseUrl: required("API_BASE_URL"),
  sauce: {
    password: required("SAUCE_PASSWORD"),
    users: {
      standard: required("SAUCE_STANDARD_USER"),
      problem: required("SAUCE_PROBLEM_USER"),
    },
    taxRate: Number(required("SAUCE_TAX_RATE")),
  },
} as const;

export type SauceUser = keyof typeof env.sauce.users;

/** Where the setup project stores the logged-in browser state of each user. */
export const authFile = (user: SauceUser): string => path.resolve(process.cwd(), ".auth", `${user}.json`);

/** "problem_user" (as written in a feature file) -> "problem" (the config key). */
export function sauceUserByName(username: string): SauceUser {
  const entry = Object.entries(env.sauce.users).find(([, name]) => name === username);
  if (!entry) throw new Error(`Unknown user "${username}". Configured: ${Object.values(env.sauce.users).join(", ")}`);
  return entry[0] as SauceUser;
}
