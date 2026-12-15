import { createBrowserRouter } from "react-router";
import { PostsPage } from "@/pages/PostsPage";
import { PostDetailsPage } from "@/pages/PostDetailsPage";
import { DashboardPage } from "@/pages/DashboardPage";

export const router = createBrowserRouter([
    {path: "/", element: <PostsPage />},
    {path: "/posts/:postId", element: <PostDetailsPage />},
    {path: "/dashboard", element: <DashboardPage />}
])