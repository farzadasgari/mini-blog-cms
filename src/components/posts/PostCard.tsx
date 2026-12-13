import type { ReactNode } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils";
import type { Post } from "@/types/post";


interface PostCardProps {
    post: Post
    className?: string
    children?: ReactNode
}

export function PostCard({ post, className, children }: PostCardProps) {
    return (
        <Card className={cn("transition-shadow hover:shadow-md", className)}>
            <CardHeader>
                <CardTitle className="line-clamp-1">{post.title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                    {post.body}
                </p>
            </CardContent>
            <CardFooter className="gap-2">
                <Button asChild size="sm">
                    <Link to={`/posts/${post.id}`}>Read more</Link>
                </Button>
                {children}
            </CardFooter>
        </Card>
    )
}