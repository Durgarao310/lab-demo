import { Outlet, Route, Routes } from "react-router"
import { Home, LayoutDashboard, Settings } from "lucide-react"
import { AppLayout } from "@/components/app-layout"
import type { NavItem } from "@/components/app-sidebar"

const navItems: NavItem[] = [
  { title: "Home", url: "/", icon: Home },
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Settings", url: "/settings", icon: Settings },
]

function RootLayout() {
  return (
    <AppLayout
      brand={{ name: "LBC", subtitle: "Application", icon: LayoutDashboard }}
      navItems={navItems}
    >
      <Outlet />
    </AppLayout>
  )
}

function HomePage() {
  return (
    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
      <h2 className="text-lg font-semibold">Welcome</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        This is a generic app layout with a collapsible shadcn sidebar. Wrap routes
        with <code className="rounded bg-muted px-1 py-0.5 text-xs">RootLayout</code>{" "}
        and pass <code className="rounded bg-muted px-1 py-0.5 text-xs">navItems</code>{" "}
        to customize navigation.
      </p>
    </div>
  )
}

function DashboardPage() {
  return (
    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
      <h2 className="text-lg font-semibold">Dashboard</h2>
      <p className="mt-2 text-sm text-muted-foreground">Page content goes here.</p>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
      <h2 className="text-lg font-semibold">Settings</h2>
      <p className="mt-2 text-sm text-muted-foreground">Page content goes here.</p>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}

export default App
