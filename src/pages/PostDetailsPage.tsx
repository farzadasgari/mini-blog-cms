import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router"
import { useDeletePost, useUpdatePost } from "../hooks/use-post-mutations"
import { usePost } from "../hooks/use-posts";

export function PostDetailsPage() {
    const { postId } = useParams()
    const postQuery = usePost(Number(postId))

    const updatePost = useUpdatePost()
    const [draftTitle, setDraftTitle] = useState<string | null>(null)

    const navigate = useNavigate()
    const deletePost = useDeletePost()
    
    if (postQuery.isPending) return <p className="p-8">Loading post...</p>
    if (postQuery.isError) return <p className="p-8 text-red-600">{postQuery.error.message}</p>

    const post = postQuery.data

    function handleSave() {
        if (draftTitle === null) return 
        updatePost.mutate({ ...post, title: draftTitle }, {
            onSuccess: () => setDraftTitle(null)
        })
    }

    function handleDelete() {
        deletePost.mutate(post.id, { onSuccess: () => navigate("/") })
    }

    return (
        <main className="mx-auto max-w-3xl p-8">
            <Link to="/" className="text-sm text-rose-700">
                ← Back to posts
            </Link>
            <p className="mt-4 text-xs text-gray-500">
                Post #{post.id} - User {post.userId}
            </p>
            <input value={draftTitle ?? post.title} onChange={(e) => setDraftTitle(e.target.value)}
                className="w-full rounded border px-2 py-1 text-3xl font-bold"/>
            <p className="mt-4 leading-7">
                {post.body}
            </p>
            <div className="flex gap-2">
                <button
                type="button"
                onClick={handleSave}
                disabled={draftTitle === null || updatePost.isPending}
                className="rounded bg-rose-700 px-4 py-2 text-white disabled:opacity-50"
                >
                    {updatePost.isPending ? "Saving…" : "Save title"}
                </button>
                <button
                type="button"
                onClick={handleDelete}
                disabled={deletePost.isPending}
                className="rounded border border-red-600 px-4 py-2 text-red-600 disabled:opacity-50"
                >
                    {deletePost.isPending ? "Deleting…" : "Delete"}
                </button>
            </div>
        </main>
    )
}