import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/theme/mode-toggle"
import { useSidebar } from "@/components/layout/sidebar-context"
import { Menu } from "lucide-react"

function LogoBlock() {
  return (
    <div className="flex items-center gap-3">
      {/* Logo */}
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <span className="text-base font-bold">TM</span>
      </div>

      {/* Title */}
      <div className="leading-tight">
        <div className="text-xl font-bold tracking-tight md:text-2xl">
          Hệ Thống Quản Lý Công Việc
        </div>
        <div className="text-xs text-muted-foreground md:text-sm">
          Enterprise Task Manager
        </div>
      </div>
    </div>
  )
}

export function Navbar() {
  const { toggle } = useSidebar()
  const userName = "Admin"

  return (
    <header className="flex h-16 w-full items-center border-b bg-background px-6">
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggle}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <LogoBlock />
      </div>

      {/* RIGHT */}
      <div className="ml-auto flex items-center gap-3">
        <span className="hidden sm:block text-sm text-muted-foreground">
          Hi, <span className="font-medium text-foreground">{userName}</span>
        </span>

        <ModeToggle />

        <Button variant="outline" size="sm">
          Đăng xuất
        </Button>
      </div>
    </header>
  )
}
