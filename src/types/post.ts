export type Category = "frontend" | "backend" | "devops"

export interface Author {
  readonly id: number
  name: string
  username: string
  email: string
  website?: string
}

export interface Post {
  readonly id: number
  userId: number
  title: string
  body: string
}

export type PostWithAuthor = Post & { author: Author }

export type ApiResult<T> =
  | { status: "success"; data: T }
  | { status: "error"; message: string }

export type PostsResponse = ApiResult<Post[]>

export type NewPost = Omit<Post, "id">