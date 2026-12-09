// JSON Schemas (draft-07) describing the contract we depend on.
// Extra properties are allowed on purpose (tolerant reader): adding a field is not a breaking change.

const nonEmpty = { type: "string", minLength: 1 } as const;

export const userSchema = {
  type: "object",
  required: ["id", "name", "username", "email", "address", "phone", "website", "company"],
  properties: {
    id: { type: "integer", minimum: 1 },
    name: nonEmpty,
    username: nonEmpty,
    email: { type: "string", pattern: "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$" },
    address: {
      type: "object",
      required: ["street", "suite", "city", "zipcode", "geo"],
      properties: {
        street: nonEmpty,
        suite: nonEmpty,
        city: nonEmpty,
        zipcode: nonEmpty,
        geo: {
          type: "object",
          required: ["lat", "lng"],
          properties: {
            lat: { type: "string", pattern: "^-?\\d+(\\.\\d+)?$" },
            lng: { type: "string", pattern: "^-?\\d+(\\.\\d+)?$" },
          },
        },
      },
    },
    phone: nonEmpty,
    website: nonEmpty,
    company: {
      type: "object",
      required: ["name", "catchPhrase", "bs"],
      properties: { name: nonEmpty, catchPhrase: nonEmpty, bs: nonEmpty },
    },
  },
} as const;

export const postSchema = {
  type: "object",
  required: ["id", "userId", "title", "body"],
  properties: {
    id: { type: "integer", minimum: 1 },
    userId: { type: "integer", minimum: 1 },
    title: nonEmpty,
    body: nonEmpty,
  },
} as const;
