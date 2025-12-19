import {
  createRouter,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router"

import { AppLayout } from "@/components/layout/AppLayout"
import SettingsAppearance from "@/components/layout/SettingsAppearance"
import DashboardPage from "@/pages/dashboard/DashboardPage"
import LoginPage from "@/pages/auth/LoginPage"

// Root layout
const rootRoute = createRootRoute({
  component: AppLayout,
})

// Dashboard
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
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

// Settings
const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: SettingsAppearance,
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
})

// Route tree
const routeTree = rootRoute.addChildren([
  dashboardRoute,
  tasksRoute,
  usersRoute,
  settingsRoute,
  loginRoute
])

export const router = createRouter({ routeTree })

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
