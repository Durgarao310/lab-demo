import { memo } from "react"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { AppBreadcrumbs } from "@/layouts/app-layout/app-breadcrumbs"
import { useAppNavigation } from "@/hooks/use-app-navigation"

export const AppHeader = memo(function AppHeader() {
  const { breadcrumbs, pageTitle } = useAppNavigation()

  return (
    <header className="flex shrink-0 flex-col gap-3 border-b bg-background px-4 py-3 md:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" aria-label="Toggle sidebar" />
        <Separator
          orientation="vertical"
          className="mr-1 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-semibold tracking-tight">{pageTitle}</h1>
      </div>
      <AppBreadcrumbs items={breadcrumbs} />
    </header>
  )
})
