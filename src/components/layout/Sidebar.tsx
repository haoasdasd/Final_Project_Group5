import { Link, useRouterState } from "@tanstack/react-router"
import { cn } from "@/lib/utils"
import { useSidebar } from "@/components/layout/sidebar-context"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Settings,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tasks", label: "Công việc", icon: ClipboardList },
  { to: "/users", label: "Nhân sự", icon: Users },
  { to: "/settings", label: "Cài đặt", icon: Settings },
]

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { location } = useRouterState()
  const pathname = location.pathname
  const { collapsed, toggleCollapsed } = useSidebar()

  return (
    <div className="flex h-full flex-col p-3">
      {/* Header + collapse btn */}
      <div
        className={cn(
          "mb-2 flex items-center",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <div className="px-2 text-xs font-medium tracking-wide text-muted-foreground">
            MENU
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="hidden md:inline-flex"
          onClick={toggleCollapsed}
          aria-label="Toggle sidebar"
          title="Thu gọn / Mở rộng"
        >
          {collapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <ChevronsLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.to || pathname.startsWith(item.to + "/")
          const Icon = item.icon

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => onNavigate?.()}
              title={collapsed ? item.label : undefined}
              className={cn(
                "group relative flex items-center rounded-lg px-3 py-2 text-sm transition",
                "hover:bg-accent hover:text-accent-foreground active:scale-[0.98]",
                active && "bg-primary/10 text-primary",
                collapsed ? "justify-center gap-0" : "gap-3"
              )}
            >
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-transparent transition",
                  active && "bg-primary"
                )}
              />
              <Icon
                className={cn(
                  "h-4 w-4 transition",
                  active
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
              />
              {!collapsed && (
                <span className={cn("transition", active && "font-medium")}>
                  {item.label}
                </span>
              )}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

export function Sidebar() {
  const { open, setOpen, collapsed } = useSidebar()
  const desktopWidth = collapsed ? "w-16" : "w-64"

  return (
    <>
      {/* DESKTOP */}
      <aside
        className={cn(
          "fixed left-0 top-14 z-40 hidden h-[calc(100dvh-3.5rem)] border-r bg-background md:block transition-all duration-200",
          desktopWidth
        )}
      >
        <SidebarNav />
      </aside>

      {/* MOBILE */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0 md:hidden">
          <SheetHeader className="border-b px-4 py-3">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <SidebarNav onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  )
}
