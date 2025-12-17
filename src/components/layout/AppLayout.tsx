import { Outlet } from "@tanstack/react-router"
import { Navbar } from "@/components/layout/Navbar"
import { Sidebar } from "@/components/layout/Sidebar"
import { SidebarProvider, useSidebar } from "@/components/layout/sidebar-context"
import { SeasonOverlay } from "@/components/effects/season-overlay"
import { PreferencesProvider } from "@/components/preferences/preferences-context"

function LayoutInner() {
  const { collapsed } = useSidebar()
  const leftPad = collapsed ? "md:ml-16" : "md:ml-64"

  return (
    <div className="h-dvh w-full bg-muted/30 text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 h-14 border-b bg-background">
        <Navbar />
      </header>

      <Sidebar />

      <main className={"ml-0 h-full pt-14 " + leftPad}>
        <div className="h-full p-6">
          <div className="h-full rounded-2xl border bg-background p-5 shadow-sm">
            <Outlet />
          </div>
        </div>
      </main>

      {/* overlay đọc prefs từ context */}
      <SeasonOverlay />
    </div>
  )
}

export function AppLayout() {
  return (
    <PreferencesProvider>
      <SidebarProvider>
        <LayoutInner />
      </SidebarProvider>
    </PreferencesProvider>
  )
}
