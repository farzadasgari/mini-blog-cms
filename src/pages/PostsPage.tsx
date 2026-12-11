import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { PostList } from "../components/posts/PostList";
import { usePosts, postKeys } from "../hooks/use-posts";
import { QuickCreatePost } from "../components/posts/QuickCreatePost";

export function PostsPage() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const postsQuery = usePosts()

    function handleRefresh() {
        queryClient.invalidateQueries({ queryKey: postKeys.all })
    }

    if (postsQuery.isPending) return <p className="p-8">Loading posts...</p>
    if (postsQuery.isError) return <p className="p-8 text-red-600">{postsQuery.error.message}</p>

    return (
        <main className="mx-auto max-w-3xl p-8">
            <div className="mb-4 flex items-start justify-between">
                <h1 className="text-2xl font-bold">Posts</h1>
                <button type="button" onClick={handleRefresh} className="rounded border px-3 py-1 text-sm">
                    {postsQuery.isFetching ? "Refreshing..." : "Refresh"}
                </button>
                <QuickCreatePost />
                <PostList posts={postsQuery.data} onSelect={(postId) => navigate(`/posts/${postId}`)} />
            </div>
        </main>
    ) 
}