import { Outlet } from "react-router";
import { AppSidebar, MobileNav } from "@/components/layout/AppSidebar";

export function AppLayout() {
    return (
        <div className="min-h-svh bg-muted/30">
            <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
                <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
                    <span className="font-semibold text-primary">
                        Mini Blog CMS
                    </span>
                    <MobileNav />
                </div>
            </header>
            <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6">
                <AppSidebar />
                <main className="min-w-0 flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}