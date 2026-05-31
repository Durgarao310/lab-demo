import { Navigate, Outlet } from "react-router"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { getHomePathForRole } from "@/config/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useSidebarRoutes } from "@/hooks/use-sidebar-routes"
import { AppHeader } from "@/layouts/app-layout/app-header"
import { AppSidebar } from "@/layouts/app-layout/app-sidebar"
import { BreadcrumbProvider } from "@/providers/breadcrumb-provider"
import { RoleLayoutProvider } from "@/providers/role-layout-provider"
import type { UserRole } from "@/types/auth"

export type RoleAppLayoutProps = {
  role: UserRole
}

export function RoleAppLayout({ role }: RoleAppLayoutProps) {
  const { user } = useAuth()
  const sidebarRoutes = useSidebarRoutes()

  if (user && user.role !== role) {
    return <Navigate to={getHomePathForRole(user.role)} replace />
  }

  return (
    <RoleLayoutProvider role={role}>
      <BreadcrumbProvider>
        <SidebarProvider className="h-svh overflow-hidden">
          <AppSidebar routes={sidebarRoutes} />
          <SidebarInset className="min-h-0 min-w-0 overflow-hidden">
            <AppHeader />
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
              <main className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto">
                <div className="mx-auto w-full min-w-0 max-w-7xl p-4 md:p-6 lg:p-8">
                  <Outlet />
                </div>
              </main>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </BreadcrumbProvider>
    </RoleLayoutProvider>
  )
}
