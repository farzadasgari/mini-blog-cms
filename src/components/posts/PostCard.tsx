import type { ReactNode } from "react";
import type { Post } from "../../types/post";


interface PostCardProps {
    post: Post
    isSelected?: boolean
    onSelect: (postId: number) => void
    children?: ReactNode
}

export function PostCard({ post, isSelected = false, onSelect, children }: PostCardProps) {
    return (
        <article className={`rounded-xl border p-4 ${isSelected ? "border-rose-600 bg-rose-50" : "border-gray-200"}`}>
            <h3 className="font-semibold">{post.title}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-gray-600">{post.body}</p>

            <div className="mt-3 flex gap-3">
                <button type="button"
                    onClick={() => onSelect(post.id)}
                    className="text-sm text-rose-700"
                >
                    Read more
                </button>
                {children}
            </div>
        </article>
    )
}