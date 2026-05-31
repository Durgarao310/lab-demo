export const USER_ROLES = [
  "SUPER_ADMIN",
  "AUTHORITY",
  "CONTRACTOR",
  "PMC",
  "PGMC",
] as const

export type UserRole = (typeof USER_ROLES)[number]

export type AuthUser = {
  id: string
  name: string
  role: UserRole
}

export type AuthState = {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
}

export type AuthContextValue = AuthState & {
  login: (user: AuthUser) => void
  logout: () => void
}

export const AUTH_STORAGE_KEY = "lbc:auth:user"

export function formatUserRole(role: UserRole) {
  return role.replace(/_/g, " ")
}
