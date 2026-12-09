import { useQuery } from "@tanstack/react-query";
import { getPosts, getPost } from "../api/posts";

export const postKeys = {
    all: ["posts"] as const,
    lists: () => [...postKeys.all, "list"] as const,
    detail: (postId: number) => [...postKeys.all, "detail", postId] as const,
}


export function usePosts() {
    return useQuery({
        queryKey: postKeys.lists(),
        queryFn: getPosts,
    })
}

export function usePost(postId: number) {
    return useQuery({
        queryKey: postKeys.detail(postId),
        queryFn: () => getPost(postId!),
        enabled: Number.isInteger(postId) && postId > 0
    })
}