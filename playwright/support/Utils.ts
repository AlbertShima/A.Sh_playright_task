import path from "node:path";

/** Absolute path to a file in playwright/fixtures/files */
export function fixtureFile(fileName: string): string {
  return path.join(process.cwd(), "playwright", "fixtures", "files", fileName);
}

/** Unique name, useful when a test creates records: "ProjectSM-990" -> "ProjectSM-990_1733750000000" */
export function uniqueName(prefix: string): string {
  return `${prefix}_${Date.now()}`;
}

/** Converts "12.50" or "$12.50" to 12.5 */
export function toNumber(text: string): number {
  return Number.parseFloat(text.replace(/[^0-9.-]/g, ""));
}
