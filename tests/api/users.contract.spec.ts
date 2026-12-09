import { userSchema } from "../../src/api/schemas";
import { schemaErrors } from "../../src/api/schemaValidator";
import { expect, test } from "../../src/fixtures";

test.describe("Users API contract", () => {
  for (const id of [1, 5, 10]) {
    test(`GET /users/${id} matches the user schema`, { tag: "@smoke" }, async ({ usersClient }) => {
      const response = await usersClient.getById(id);

      expect(response.status).toBe(200);
      expect(schemaErrors(response.body, userSchema)).toEqual([]);
      expect(response.body.id).toBe(id);
    });
  }

  test("GET /users/{id} for an unknown user returns 404", { tag: "@regression" }, async ({ usersClient }) => {
    const response = await usersClient.getById(999_999);
    expect(response.status).toBe(404);
  });
});
