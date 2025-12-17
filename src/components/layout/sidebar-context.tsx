/* eslint-disable react-refresh/only-export-components */
import * as React from "react"

export type SidebarContextValue = {
  open: boolean
  setOpen: (v: boolean) => void
  toggle: () => void

  collapsed: boolean
  toggleCollapsed: () => void
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [collapsed, setCollapsed] = React.useState(false)

  const toggle = React.useCallback(() => setOpen((v) => !v), [])
  const toggleCollapsed = React.useCallback(() => setCollapsed((v) => !v), [])

  const value = React.useMemo(
    () => ({ open, setOpen, toggle, collapsed, toggleCollapsed }),
    [open, toggle, collapsed, toggleCollapsed]
  )

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
}

export function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider")
  return ctx
}
