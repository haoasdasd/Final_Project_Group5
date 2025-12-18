import {
  createRouter,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router"

import { AppLayout } from "@/components/layout/AppLayout"
import SettingsAppearance from "@/components/layout/SettingsAppearance"

// Root layout
const rootRoute = createRootRoute({
  component: AppLayout,
})

// Dashboard
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => <div>Dashboard</div>,
})

// Tasks
const tasksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tasks",
  component: () => <div>Tasks</div>,
})

// Users
const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/users",
  component: () => <div>Users</div>,
})

// ✅ Settings (đã gắn UI thật)
const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: SettingsAppearance,
})

// Route tree
const routeTree = rootRoute.addChildren([
  dashboardRoute,
  tasksRoute,
  usersRoute,
  settingsRoute,
])

export const router = createRouter({ routeTree })

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
