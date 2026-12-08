import { useQuery } from "@tanstack/react-query";
import { getPosts, getPost } from "../api/posts";

export function usePosts() {
    return useQuery({
        queryKey: ["posts"],
        queryFn: getPosts,
    })
}

export function usePost(postId: number | null) {
    return useQuery({
        queryKey: ["posts", postId],
        queryFn: () => getPost(postId!),
        enabled: postId !== null,
    })
}