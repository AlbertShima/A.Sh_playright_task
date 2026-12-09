import type { NewPost } from "../api/models";

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

const uid = (): string => `${Date.now()}${Math.floor(Math.random() * 1000)}`;

export function buildCustomer(overrides: Partial<Customer> = {}): Customer {
  return { firstName: "Test", lastName: `User${uid()}`, postalCode: "10115", ...overrides };
}

export function buildPost(overrides: Partial<NewPost> = {}): NewPost {
  const id = uid();
  return { userId: 1, title: `Automation post ${id}`, body: `Created by an automated test (${id})`, ...overrides };
}
