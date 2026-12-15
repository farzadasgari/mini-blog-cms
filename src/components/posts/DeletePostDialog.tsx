import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useDeletePost } from "@/hooks/use-post-mutations"
import type { Post } from "@/types/post"

interface DeletePostDialogProps {
  post: Post | null
  onClose: () => void
}

export function DeletePostDialog({ post, onClose }: DeletePostDialogProps) {
  const deletePost = useDeletePost()

  function handleConfirm() {
    if (!post) return
    const { id } = post
    deletePost.mutate(id, {
      onSuccess: () => {
        toast.success(`Post #${id} deleted`)
        onClose()
      },
      onError: (error) => toast.error(error.message),
    })
  }

  return (
    <Dialog open={post !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this post?</DialogTitle>
          <DialogDescription>
            “{post?.title}” will be removed. JSONPlaceholder only simulates this request.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button variant="destructive" onClick={handleConfirm} disabled={deletePost.isPending}>
            {deletePost.isPending ? "Deleting…" : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}