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

export type PostsResponse =
  | { status: "success"; data: Post[] }
  | { status: "error"; message: string }