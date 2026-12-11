import { fetchJson } from "../lib/api-client";
import type { Post, NewPost } from "../types/post";

export function getPosts(): Promise<Post[]> {
    return fetchJson<Post[]>("/posts?_limit=20")
}

export function getPost(postId: number): Promise<Post> {
    return fetchJson<Post>(`/posts/${postId}`)
}

export function createPost(input: NewPost): Promise<Post> {
    return fetchJson<Post>("/posts", {method: "POST", body: JSON.stringify(input)})
}

export function updatePost(post: Post): Promise<Post> {
    return fetchJson<Post>(`/posts/${post.id}`, {method: "PUT", body: JSON.stringify(post)})
}

export async function deletePost(postId: number): Promise<void> {
    await fetchJson<unknown>(`/posts/${postId}`, {method: "DELETE"})
}
