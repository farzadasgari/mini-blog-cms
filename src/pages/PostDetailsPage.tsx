import { Link, useParams } from "react-router";
import { usePost } from "../hooks/use-posts";

export function PostDetailsPage() {
    const { postId } = useParams()
    const postQuery = usePost(Number(postId))
    
    if (postQuery.isPending) return <p className="p-8">Loading post...</p>
    if (postQuery.isError) return <p className="p-8 text-red-600">{postQuery.error.message}</p>

    const post = postQuery.data

    return (
        <main className="mx-auto max-w-3xl p-8">
            <Link to="/" className="text-sm text-rose-700">
                ← Back to posts
            </Link>
            <p className="mt-4 text-xs text-gray-500">
                Post #{post.id} - User {post.userId}
            </p>
            <h1 className="mt-1 text-3xl font-bold">
                {post.title}
            </h1>
            <p className="mt-4 leading-7">
                {post.body}
            </p>
        </main>
    )
}