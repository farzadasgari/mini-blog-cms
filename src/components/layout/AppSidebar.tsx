import { LayoutDashboard, Newspaper, SquarePen, type LucideIcon } from "lucide-react";
import { NavLink } from "react-router";
import { cn } from "@/lib/utils";

interface NavItem {
    to: string
    label: string
    icon: LucideIcon
    end?: boolean
}

const navItems: NavItem[] = [
    { to: "/", label: "Posts", icon: Newspaper, end: true },
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/posts/new", label: "New post", icon: SquarePen }
]

function linkClass({ isActive }: {isActive: boolean}) {
    return cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
    )
}

export function AppSidebar() {
    return (
        <aside className="hidden w-56 shrink-0 md:block">
            <nav className="sticky top-20 flex flex-col gap-1">
                {
                    navItems.map(({ to, label, icon: Icon, end }) => (
                        <NavLink key={to} to={to} end={end} className={linkClass}>
                            <Icon className="size-4" />
                            {label}
                        </NavLink>
                    ))
                }
            </nav>
        </aside>
    )
}

export function MobileNav() {
    return (
        <nav className="ms-auto flex gap-1 md:hidden">
            {
                navItems.map(({ to, label, icon: Icon, end }) => (
                    <NavLink key={to} to={to} end={end} className={linkClass}>
                        <Icon className="size-4" />
                        {label}
                    </NavLink>
                ))
            }
        </nav>
    )
}