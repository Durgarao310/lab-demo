import { Route, Routes } from "react-router"
import { Home, LayoutDashboard, Layers, Settings } from "lucide-react"
import { AuthLayout } from "@/layouts/auth-layout"
import { DashboardLayout } from "@/layouts/dashboard-layout"
import { LoginPage } from "@/pages/login-page"
import { PlatformDemoPage } from "@/platform/examples/platform-demo-page"
import type { NavItem } from "@/components/app-sidebar"

const navItems: NavItem[] = [
  { title: "Home", url: "/", icon: Home },
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Platform", url: "/platform", icon: Layers },
  { title: "Settings", url: "/settings", icon: Settings },
]

function HomePage() {
  return (
    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
      <h2 className="text-lg font-semibold">Welcome</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Authenticated pages use the dashboard layout with a collapsible sidebar.
        Auth pages like login and register use a centered auth layout.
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

function RegisterPage() {
  return (
    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
      <h2 className="text-lg font-semibold">Create account</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Registration form goes here.
      </p>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route
        element={
          <DashboardLayout
            brand={{ name: "LBC", subtitle: "Application", icon: LayoutDashboard }}
            navItems={navItems}
          />
        }
      >
        <Route index element={<HomePage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="platform" element={<PlatformDemoPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}

export default App
