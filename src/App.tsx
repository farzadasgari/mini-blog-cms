import { useState } from "react"
import { usePosts } from "./hooks/use-posts"
import { PostList } from "./components/posts/PostList"
import { PostDetails } from "./components/posts/PostDetails"

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const postsQuery = usePosts()

  if (postsQuery.isPending) return <p className="p-8">Loading posts...</p>
  if (postsQuery.isError) return <p className="p-8 text-red-600">{postsQuery.error.message}</p>

  return (
    <main className="mx-auto max-w-5xl gap-6 p-8">
      { postsQuery.isFetching && <p className="mb-2 text-xs text-gray-500">Updating</p> }
      <div className="grid gap-6 md:grid-cols-2">
        <PostList posts={postsQuery.data} selectedId={selectedId} onSelect={setSelectedId} />
        <PostDetails postId={selectedId} />
      </div>
    </main>
  )
}

export default App
