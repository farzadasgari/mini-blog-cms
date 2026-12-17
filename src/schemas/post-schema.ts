import { z } from "zod"

export const postFormSchema = z.object({
    title: z
        .string()
        .trim()
        .min(5, "Title must be at least 5 characters")
        .max(120, "Title must be at most 120 characters"),

    body: z.string().trim().min(20, "Body must be at lease 20 characters"),
    userId: z.number().int().min(1, "Please choose an author"),
})

export type PostFormValues = z.infer<typeof postFormSchema>