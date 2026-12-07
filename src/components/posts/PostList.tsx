import { useState, type ChangeEvent, type SubmitEvent } from "react";
import type { Post } from "../../types/post";
import { PostCard } from "./PostCard";

interface PostListProps {
    posts: Post[]
    selectedId: number | null
    onSelect: (postId: number) => void
}

export function PostList({ posts, selectedId, onSelect }: PostListProps) {
    const [query, setQuery] = useState("")

    function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
        setQuery(event.target.value)
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
    }

    const visiblePosts = posts.filter((post) => post.title.toLowerCase().includes(query.trim().toLowerCase()),)

    return (
        <section className="space-y-3">
            <form onSubmit={handleSubmit}>
                <input value={query} onChange={handleQueryChange} placeholder="Search posts..." className="w-full rounded-lg border px-3 py-2" />
            </form>
            {visiblePosts.length === 0 && <p className="text-sm text-gray-500">
                No posts match your search
                </p>}
            
            {
                visiblePosts.map((post) => (
                    <PostCard key={post.id} post={post} isSelected={post.id === selectedId} onSelect={onSelect} />
                ))
            }
        </section>
    )
}