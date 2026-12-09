import Ajv from "ajv";

const ajv = new Ajv({ allErrors: true, strict: false });
const cache = new Map<object, ReturnType<typeof ajv.compile>>();

/**
 * Validates data against a JSON schema and returns readable errors ([] = valid).
 * Use with: expect(schemaErrors(body, userSchema)).toEqual([])
 * so a failing report lists every violated rule at once.
 */
export function schemaErrors(data: unknown, schema: object): string[] {
  let validate = cache.get(schema);
  if (!validate) {
    validate = ajv.compile(schema);
    cache.set(schema, validate);
  }
  if (validate(data)) return [];
  return (validate.errors ?? []).map((e) => `${e.instancePath || "/"} ${e.message ?? ""}`.trim());
}
