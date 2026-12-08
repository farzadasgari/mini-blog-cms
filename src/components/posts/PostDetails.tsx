import { usePost } from "../../hooks/use-posts"

interface PostDetailsProps {
    postId: number | null
}

export function PostDetails({ postId }: PostDetailsProps) {
    const postQuery = usePost(postId)

    if (postId === null) return <p className="text-gray-500">Select a post to see its details</p>
    if (postQuery.isPending) return <p className="text-gray-500">Loading post...</p>
    if (postQuery.isError) return <p className="text-red-600">{postQuery.error.message}</p>

    const post = postQuery.data

    return (
        <article className="rounded-xl border p-6">
            <p className="text-xs text-gray-500">
                Post #{post.id} - User {post.userId}
            </p>
            <h2 className="mt-1 text-2xl font-bold">
                {post.title}
            </h2>
            <p className="mt-4 leading-7">
                {post.body}
            </p>
        </article>
    )
}