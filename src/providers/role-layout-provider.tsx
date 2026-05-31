import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react"
import { getRoleLayoutConfig } from "@/config/navigation"
import type { UserRole } from "@/types/auth"

type RoleLayoutContextValue = {
  role: UserRole
  homePath: string
  portalLabel: string
}

const RoleLayoutContext = createContext<RoleLayoutContextValue | null>(null)

export type RoleLayoutProviderProps = {
  role: UserRole
  children: ReactNode
}

export function RoleLayoutProvider({ role, children }: RoleLayoutProviderProps) {
  const value = useMemo(() => {
    const config = getRoleLayoutConfig(role)

    return {
      role,
      homePath: config.homePath,
      portalLabel: config.portalLabel,
    }
  }, [role])

  return (
    <RoleLayoutContext.Provider value={value}>{children}</RoleLayoutContext.Provider>
  )
}

export function useRoleLayout() {
  const context = useContext(RoleLayoutContext)

  if (!context) {
    throw new Error("useRoleLayout must be used within RoleLayoutProvider")
  }

  return context
}

export function useOptionalRoleLayout() {
  return useContext(RoleLayoutContext)
}
