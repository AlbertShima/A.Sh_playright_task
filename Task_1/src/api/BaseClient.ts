import type { APIRequestContext, APIResponse } from "@playwright/test";
import type { ApiResponse } from "./models";

/** Shared HTTP plumbing. Clients expose typed, domain-level methods; tests never build URLs. */
export abstract class BaseClient {
  constructor(protected readonly request: APIRequestContext) {}

  protected async get<T>(path: string, params?: Record<string, string | number>): Promise<ApiResponse<T>> {
    return this.toApiResponse<T>(await this.request.get(path, { params }));
  }

  protected async post<T>(path: string, data: unknown): Promise<ApiResponse<T>> {
    return this.toApiResponse<T>(await this.request.post(path, { data }));
  }

  private async toApiResponse<T>(response: APIResponse): Promise<ApiResponse<T>> {
    const text = await response.text();
    return { status: response.status(), body: (text ? JSON.parse(text) : undefined) as T };
  }
}
