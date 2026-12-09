import { expect } from "@playwright/test";
import type { Post } from "../../api/models";
import { postSchema, userSchema } from "../../api/schemas";
import { schemaErrors } from "../../api/schemaValidator";
import { buildPost } from "../../data/factories";
import { Then, When } from "../../fixtures";

const schemas: Record<string, object> = { user: userSchema, post: postSchema };

// ---------- Users ----------

When("Step {string} : I request the user with id {int}", async ({ usersClient, ctx }, _step: string, id: number) => {
  ctx.response = await usersClient.getById(id);
});

Then("Step {string} : The returned user has id {int}", async ({ ctx }, _step: string, id: number) => {
  expect((ctx.response?.body as { id: number }).id).toBe(id);
});

// ---------- Posts ----------

When("Step {string} : I create a new post", async ({ postsClient, ctx }, _step: string) => {
  ctx.payload = buildPost();
  ctx.response = await postsClient.create(ctx.payload);
  ctx.created = ctx.response.body as Post;
});

Then("Step {string} : The created post contains the sent title, body and userId", async ({ ctx }, _step: string) => {
  expect(ctx.created).toMatchObject({ ...ctx.payload });
});

When("Step {string} : I request the created post", async ({ postsClient, ctx }, _step: string) => {
  if (!ctx.created) throw new Error("No post was created in this scenario");
  ctx.response = await postsClient.getById(ctx.created.id);
});

When("Step {string} : I request the post with id {int}", async ({ postsClient, ctx }, _step: string, id: number) => {
  ctx.response = await postsClient.getById(id);
});

// ---------- Generic ----------

Then("Step {string} : The response status is {int}", async ({ ctx }, _step: string, status: number) => {
  expect(ctx.response?.status).toBe(status);
});

Then("Step {string} : The response body matches the {string} schema", async ({ ctx }, _step: string, name: string) => {
  const schema = schemas[name];
  if (!schema) throw new Error(`Unknown schema "${name}". Known: ${Object.keys(schemas).join(", ")}`);
  expect(schemaErrors(ctx.response?.body, schema)).toEqual([]);
});
