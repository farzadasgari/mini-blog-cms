import { useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/layout/PageHeader";
import { PostList } from "@/components/posts/PostList";
import { QuickCreatePost } from "@/components/posts/QuickCreatePost";
import { usePosts, postKeys } from "@/hooks/use-posts";
import { Button } from "@/components/ui/button";


export function PostsPage() {
    const queryClient = useQueryClient()
    const postsQuery = usePosts()

    function handleRefresh() {
        queryClient.invalidateQueries({ queryKey: postKeys.all })
    }

    if (postsQuery.isPending) return <p className="p-8">Loading posts...</p>
    if (postsQuery.isError) return <p className="p-8 text-red-600">{postsQuery.error.message}</p>

    return (
        <>
            <PageHeader
                title="Posts"
                description={`${postsQuery.data.length} posts from the API`}
                actions={
                    <Button variant="soft" onClick={handleRefresh}>
                        {postsQuery.isFetching ? "Refreshing..." : "Refresh"}
                    </Button>
                }
            />
            <QuickCreatePost />
            <PostList posts={postsQuery.data} />
        </>
    ) 
}