import { Navigate } from "react-router"
import { useAuth } from "@/hooks/use-auth"
import { AuthorityLayout } from "@/layouts/authority-layout"
import { ContractorLayout } from "@/layouts/contractor-layout"
import { PgmcLayout } from "@/layouts/pgmc-layout"
import { PmcLayout } from "@/layouts/pmc-layout"
import { SuperAdminLayout } from "@/layouts/super-admin-layout"
import type { UserRole } from "@/types/auth"
import type { ComponentType } from "react"

const ROLE_LAYOUTS: Record<UserRole, ComponentType> = {
  SUPER_ADMIN: SuperAdminLayout,
  AUTHORITY: AuthorityLayout,
  CONTRACTOR: ContractorLayout,
  PMC: PmcLayout,
  PGMC: PgmcLayout,
}

export function RoleLayoutOutlet() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const Layout = ROLE_LAYOUTS[user.role]

  return <Layout />
}
