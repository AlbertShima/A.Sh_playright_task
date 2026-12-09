import { BaseClient } from "./BaseClient";
import type { ApiResponse, User } from "./models";

export class UsersClient extends BaseClient {
  getById(id: number): Promise<ApiResponse<User>> {
    return this.get<User>(`/users/${id}`);
  }

  list(): Promise<ApiResponse<User[]>> {
    return this.get<User[]>("/users");
  }
}
