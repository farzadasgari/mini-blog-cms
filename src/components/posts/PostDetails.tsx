import type { Post } from "../../types/post"

interface PostDetailsProps {
    post: Post | undefined
}

export function PostDetails({ post }: PostDetailsProps) {
    if (!post) {
        return <p className="text-gray-500">Select a post to see its details</p>
    }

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