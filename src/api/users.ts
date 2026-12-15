import { fetchJson } from "@/lib/api-client";
import type { Author } from "@/types/post";

export function getUsers(): Promise<Author[]> {
    return fetchJson<Author[]>("/users")
}