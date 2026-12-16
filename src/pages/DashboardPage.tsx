import { useState } from "react"
import { PostsTable } from "@/components/posts/PostsTable"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { usePosts } from "@/hooks/use-posts"
import { useUsers } from "@/hooks/use-users"
import { DeletePostDialog } from "@/components/posts/DeletePostDialog"
import { EmptyState } from "@/components/layout/EmptyState"
import type { Post } from "@/types/post"

export function DashboardPage() {
  const postsQuery = usePosts()
  const { data: authors = [] } = useUsers()
  const [query, setQuery] = useState("")
  const [authorFilter, setAuthorFilter] = useState("all")
  const [postToDelete, setPostToDelete] = useState<Post | null>(null)

  if (postsQuery.isPending) return <p>Loading posts...</p>
  if (postsQuery.isError) return <p className="text-destructive">{postsQuery.error.message}</p>
  
  const visiblePosts = postsQuery.data.filter((post) => {
    const matchesAuthor = authorFilter === "all" || post.userId === Number(authorFilter)
    const matchesQuery = post.title.toLowerCase().includes(query.trim().toLowerCase())
    return matchesAuthor && matchesQuery
  })

  return (
    <main className="mx-auto max-w-5xl p-8">
      <Card>
        <CardHeader>
          <CardTitle>Posts</CardTitle>
          <CardDescription>
            Showing {visiblePosts.length} of {postsQuery.data.length} posts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Search by title…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="sm:max-w-xs"
            />
            <Select value={authorFilter} onValueChange={setAuthorFilter}>
              <SelectTrigger className="sm:w-56">
                <SelectValue placeholder="Filter by author" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All authors</SelectItem>
                {authors.map((author) => (
                  <SelectItem key={author.id} value={String(author.id)}>
                    {author.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {visiblePosts.length === 0 ? (
            <EmptyState title="No posts found" description="Try another title or author"
            action={
              <Button variant="outline" size="sm" onClick={() => {
                setQuery("")
                setAuthorFilter("all")
                }}
              >
                Clear filters
              </Button>
            }
            />
          ) : (
            <PostsTable posts={visiblePosts} authors={authors} onDelete={setPostToDelete} />
          )}
        </CardContent>
      </Card>
      <DeletePostDialog post={postToDelete} onClose={() => setPostToDelete(null)} />
    </main>
  )
}