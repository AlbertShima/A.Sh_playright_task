import { postSchema } from "../../src/api/schemas";
import { schemaErrors } from "../../src/api/schemaValidator";
import { buildPost } from "../../src/data/factories";
import { expect, test } from "../../src/fixtures";

test.describe("Posts API", () => {
  test(
    "create a post and read it back",
    {
      tag: "@regression",
      annotation: {
        type: "service-limitation",
        description:
          "jsonplaceholder is a fake backend: POST answers 201 with a new id, but nothing is stored, " +
          "so GET of that id returns 404. We assert the create contract fully and pin the non-persistence (see README).",
      },
    },
    async ({ postsClient }) => {
      const payload = buildPost();

      const created = await test.step("POST /posts returns the created post", async () => {
        const response = await postsClient.create(payload);
        expect(response.status).toBe(201);
        expect(schemaErrors(response.body, postSchema)).toEqual([]);
        expect(response.body).toMatchObject({ ...payload });
        return response.body;
      });

      await test.step("GET /posts/{newId}: the fake service did not persist it", async () => {
        const response = await postsClient.getById(created.id);
        // Against a real backend this would be: 200 and toMatchObject(payload).
        // If this starts failing, the service has begun to persist data: switch to the real read-back assertion.
        expect(response.status, "jsonplaceholder does not persist POSTed resources").toBe(404);
      });
    },
  );

  test("GET /posts/{id} for an existing post returns a valid post", { tag: "@smoke" }, async ({ postsClient }) => {
    const response = await postsClient.getById(1);

    expect(response.status).toBe(200);
    expect(schemaErrors(response.body, postSchema)).toEqual([]);
    expect(response.body.id).toBe(1);
  });
});
