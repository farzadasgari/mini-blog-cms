import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUsers } from "@/hooks/use-users";
import { useCreatePost } from "@/hooks/use-post-mutations";

interface CreatePostValues {
    title: string
    body: string
    userId: number
}

export function CreatePostPage() {
    const navigate = useNavigate()
    const createPost = useCreatePost()
    const { data: authors = [] } = useUsers()

    const {
        register,
        handleSubmit,
        formState: { errors, isDirty },
        control,
        reset,
    } = useForm<CreatePostValues>({
        defaultValues: {title: "", body: "", userId: 0},
        mode: "onTouched"
    })

    function onSubmit(values: CreatePostValues) {
        createPost.mutate(values, {
            onSuccess: (post) => {
                toast.success(`Post #${post.id} created`)
                reset()
                navigate("/dashboard")
            },
            onError: (error) => toast.error(error.message)
        })
    }

    return (
        <>
            <PageHeader title="New post" description="Create a post for the blog." />
            <Card>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                id="title" 
                                aria-invalid={!!errors.title}
                                {...register("title", {required: "Title is required", minLength: {value:5, message: "Title must be at lease 5 characters"}})}
                            />
                            {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="body">Body</Label>
                            <Textarea
                                id="body"
                                rows={6}
                                aria-invalid={!!errors.body}
                                {...register("body", {required: "Body is required"})}
                            />
                            {errors.body && <p className="text-sm text-destructive">{errors.body.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="author">Author</Label>
                            <Controller
                                control={control}
                                name="userId"
                                rules={{ min: {value: 1, message: "Please choose and author"} }}
                                render={({field}) => (
                                    <Select
                                        value={field.value ? String(field.value) : ""}
                                        onValueChange={(value) => field.onChange(Number(value))}
                                    >
                                        <SelectTrigger id="author" className="w-full" aria-invalid={!!errors.userId}>
                                            <SelectValue placeholder="Choose and author" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {authors.map((author) => (
                                                <SelectItem key={author.id} value={String(author.id)}>{author.name}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.userId && <p className="text-sm text-destructive">{errors.userId.message}</p>}
                        </div>
                        <Button type="submit" disabled={!isDirty || createPost.isPending}>
                            {createPost.isPending ? "Creating..." : "Create post"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </>
    )
}
