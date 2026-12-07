import { fetchJson } from "../lib/api-client";
import type { Post } from "../types/post";

export function getPosts(): Promise<Post[]> {
    return fetchJson<Post[]>("/posts?_limit=20")
}

export function getPost(postId: number): Promise<Post> {
    return fetchJson<Post>(`/posts/${postId}`)
}