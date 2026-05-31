import { memo } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { ChevronsUpDown, LogOut } from "lucide-react"
import { APP_BRAND } from "@/config/navigation"
import { isRouteActive } from "@/config/navigation/navigation-utils"
import { useAuth } from "@/hooks/use-auth"
import { useOptionalRoleLayout } from "@/providers/role-layout-provider"
import { formatUserRole } from "@/types/auth"
import type { SidebarRoute } from "@/types/navigation"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { ChevronRightIcon } from "lucide-react"

export type AppSidebarProps = {
  routes: SidebarRoute[]
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

type SidebarNavTreeProps = {
  routes: SidebarRoute[]
  pathname: string
  level?: number
}

const SidebarNavTree = memo(function SidebarNavTree({
  routes,
  pathname,
  level = 0,
}: SidebarNavTreeProps) {
  return (
    <>
      {routes.map((route) => {
        const Icon = route.icon
        const active = isRouteActive(pathname, route.path)
        const hasChildren = Boolean(route.children?.length)

        if (hasChildren && route.children) {
          const childActive = route.children.some((child) =>
            isRouteActive(pathname, child.path),
          )

          return (
            <Collapsible
              key={route.id}
              asChild
              defaultOpen={childActive || active}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip={route.title}>
                    {Icon ? <Icon /> : null}
                    <span>{route.title}</span>
                    <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarNavTree
                      routes={route.children}
                      pathname={pathname}
                      level={level + 1}
                    />
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          )
        }

        if (level > 0) {
          return (
            <SidebarMenuSubItem key={route.id}>
              <SidebarMenuSubButton asChild isActive={active}>
                <Link to={route.path}>
                  {Icon ? <Icon /> : null}
                  <span>{route.title}</span>
                </Link>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          )
        }

        return (
          <SidebarMenuItem key={route.id}>
            <SidebarMenuButton asChild isActive={active} tooltip={route.title}>
              <Link to={route.path}>
                {Icon ? <Icon /> : null}
                <span>{route.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </>
  )
})

export const AppSidebar = memo(function AppSidebar({ routes }: AppSidebarProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const roleLayout = useOptionalRoleLayout()
  const BrandIcon = APP_BRAND.icon
  const homePath = roleLayout?.homePath ?? APP_BRAND.homePath
  const portalLabel = roleLayout?.portalLabel ?? APP_BRAND.subtitle

  const handleLogout = () => {
    logout()
    navigate("/login", { replace: true })
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to={homePath}>
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <BrandIcon className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{APP_BRAND.name}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {portalLabel}
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarNavTree routes={routes} pathname={pathname} />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="size-8 rounded-lg">
                    <AvatarFallback className="rounded-lg">
                      {user ? getInitials(user.name) : "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">
                      {user?.name ?? "User"}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {user ? formatUserRole(user.role) : "Unknown role"}
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
})
