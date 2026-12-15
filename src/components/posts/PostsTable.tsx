import { MoreHorizontal } from "lucide-react" 
import { useNavigate } from "react-router" 
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button" 
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu" 
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { Author, Post } from "@/types/post"

interface PostsTableProps {
  posts: Post[]
  authors: Author[]
  onDelete: (post: Post) => void
}

export function PostsTable({ posts, authors, onDelete }: PostsTableProps) {
  const navigate = useNavigate()

  function getAuthorName(userId: number) {
    return authors.find((author) => author.id === userId)?.name ?? `User ${userId}`
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-16">ID</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Author</TableHead>
          <TableHead className="w-12">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id}>
            <TableCell className="text-muted-foreground">{post.id}</TableCell>
            <TableCell className="max-w-md truncate font-medium">{post.title}</TableCell>
            <TableCell>
              <Badge variant="secondary">{getAuthorName(post.userId)}</Badge>
            </TableCell>
            <TableCell>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label={`Actions for post ${post.id}`}>
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Post #{post.id}</DropdownMenuLabel>
                  <DropdownMenuItem onSelect={() => navigate(`/posts/${post.id}`)}>View</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" onSelect={() => onDelete(post)}>
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}