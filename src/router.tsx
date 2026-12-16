import { createBrowserRouter } from "react-router";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardPage } from "@/pages/DashboardPage";
import { PostsPage } from "@/pages/PostsPage";
import { PostDetailsPage } from "@/pages/PostDetailsPage";
import { CreatePostPage } from "@/pages/CreatePostPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <PostsPage /> },
            { path: "posts/:postId", element: <PostDetailsPage /> },
            { path: "dashboard", element: <DashboardPage /> },
            { path: "posts/new", element: <CreatePostPage /> },
        ]
    },
])