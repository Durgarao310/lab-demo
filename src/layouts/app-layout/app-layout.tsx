import { Outlet } from "react-router"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppHeader } from "@/layouts/app-layout/app-header"
import { AppSidebar } from "@/layouts/app-layout/app-sidebar"
import { useSidebarRoutes } from "@/hooks/use-sidebar-routes"
import { BreadcrumbProvider } from "@/providers/breadcrumb-provider"

export function AppLayout() {
  const sidebarRoutes = useSidebarRoutes()

  return (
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
  )
}
