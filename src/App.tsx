import { useState, useEffect } from "react"
import { PostList } from "./components/posts/PostList" 
import { fetchJson } from "./lib/api-client"
import { PostDetails } from "./components/posts/PostDetails"
import { findById } from "./lib/collection"
import type { Post } from "./types/post"

function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  useEffect(() => {
    let ignore = false
    fetchJson<Post[]>("/posts?_limit=10").then((data) => {
      if (!ignore) setPosts(data)
    }).catch((err: unknown) => {
      if (!ignore) setError(err instanceof Error ? err.message : "Unknown error")
    }).finally(() => {
      if (!ignore) setIsLoading(false)
    })
    return () => {
      ignore = true
    }
  }, [])

  if (isLoading) return <p className="p-8">Loading posts...</p>
  if (error) return <p className="p-8 text-red-600">{error}</p>

  const selectedPost = selectedId === null ? undefined : findById(posts, selectedId)

  return (
    <main className="mx-auto grid max-w-5xl gap-6 p-8 md:grid-cols-2">
      <PostList posts={posts} selectedId={selectedId} onSelect={setSelectedId} />
      <PostDetails post={selectedPost} />
    </main>
  )
}

export default App
