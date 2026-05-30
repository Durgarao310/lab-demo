import { Outlet } from "react-router"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AppHeader } from "@/layouts/app-layout/app-header"
import { AppSidebar } from "@/layouts/app-layout/app-sidebar"
import { useSidebarRoutes } from "@/hooks/use-sidebar-routes"

export function AppLayout() {
  const sidebarRoutes = useSidebarRoutes()

  return (
    <SidebarProvider>
      <AppSidebar routes={sidebarRoutes} />
      <SidebarInset>
        <AppHeader />
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-7xl p-4 md:p-6 lg:p-8">
              <Outlet />
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
