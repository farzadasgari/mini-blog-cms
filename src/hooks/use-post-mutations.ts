import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createPost, deletePost, updatePost } from "../api/posts"
import type { Post } from "../types/post"
import { postKeys } from "./use-posts"

export function useCreatePost() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createPost,
        onSuccess: (createdPost) => {
            queryClient.setQueryData<Post[]>(postKeys.lists(), (old = []) => [createdPost, ...old])
        }
    })
}

export function useUpdatePost() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: updatePost,
        onSuccess: (updatedPost) => {
            queryClient.setQueryData(postKeys.detail(updatedPost.id), updatedPost)
            queryClient.setQueryData<Post[]>(postKeys.lists(), (old = []) => old.map((post) => (post.id === updatedPost.id ? updatedPost : post)),)
        },
    })
}

export function useDeletePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deletePost,
    onMutate: async (postId: number) => {
      await queryClient.cancelQueries({ queryKey: postKeys.lists() })
      const previousPosts = queryClient.getQueryData<Post[]>(postKeys.lists())
      queryClient.setQueryData<Post[]>(postKeys.lists(), (old = []) =>
        old.filter((post) => post.id !== postId),
      )
      return { previousPosts }
    },
    onError: (_error, _postId, context) => {
      queryClient.setQueryData(postKeys.lists(), context?.previousPosts)
    },
  })
}