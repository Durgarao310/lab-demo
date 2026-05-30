import { Outlet } from "react-router"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { AppSidebar, type AppSidebarProps } from "@/components/app-sidebar"

export type DashboardLayoutProps = AppSidebarProps & {
  header?: React.ReactNode
  title?: string
}

export function DashboardLayout({
  header,
  title,
  ...sidebarProps
}: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar {...sidebarProps} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-16"
          />
          {header ?? (title ? <h1 className="text-sm font-medium">{title}</h1> : null)}
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
