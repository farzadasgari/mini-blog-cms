import { useState, type SubmitEvent } from "react";
import { useCreatePost } from "../../hooks/use-post-mutations";

export function QuickCreatePost() {
    const [title, setTitle] = useState("")
    const [body, setBody] = useState("")
    const createPost = useCreatePost()

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        createPost.mutate(
            { title, body, userId: 1 },
            {
            onSuccess: () => {
                setTitle("")
                setBody("")
                }
            }
        )
    }

    return (
        <form onSubmit={handleSubmit} className="mb-6 space-y-2 rounded-xl border p-4">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded border px-3 py-2" />
            <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Body" className="w-full rounded border px-3 py-2" />
            <button type="submit" disabled={createPost.isPending} className="rounded bg-rose-700 px-4 py-2 text-white disabled:opacity-50">
                {createPost.isPending ? "Creating..." : "Create post"}
            </button>
            {createPost.isError && <p className="text-sm text-red-600">{createPost.error.message}</p>}
            {createPost.isSuccess && <p className="text-sm text-green-600">Created post #{createPost.data.id}</p>}
        </form>
    )
}