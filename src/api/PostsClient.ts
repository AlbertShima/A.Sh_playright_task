import { BaseClient } from "./BaseClient";
import type { ApiResponse, NewPost, Post } from "./models";

export class PostsClient extends BaseClient {
  create(post: NewPost): Promise<ApiResponse<Post>> {
    return this.post<Post>("/posts", post);
  }

  getById(id: number): Promise<ApiResponse<Post>> {
    return this.get<Post>(`/posts/${id}`);
  }

  listByUser(userId: number): Promise<ApiResponse<Post[]>> {
    return this.get<Post[]>("/posts", { userId });
  }
}
