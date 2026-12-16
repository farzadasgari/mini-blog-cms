import type { ReactNode } from "react";

interface EmptyStateProprs {
    title: string
    description?: string
    action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProprs) {
    return (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed p-10 text-center">
            <p className="font-medium">{title}</p>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
            {action}
        </div>
    )
}