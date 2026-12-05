import type { Author, Post } from "../types/post"

export const authors: Author[] = [
  { id: 1, name: "Sarah Miller", username: "sarah", email: "sarah@example.com" },
  { id: 2, name: "Ryan Carter", username: "ryan", email: "ryan@example.com" },
]

export const posts: Post[] = [
  { id: 1, userId: 1, title: "Why TypeScript?", body: "..." },
  { id: 2, userId: 2, title: "Vite in practice", body: "..." },
]

export const titles = posts.map((post) => post.title)