import { useEffect, useMemo, useState } from "react"
import { Navigate, useNavigate } from "react-router"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { getHomePathForRole } from "@/config/navigation"
import { useAuth } from "@/hooks/use-auth"
import { FormBuilder } from "@/platform/form/form-builder"
import {
  loginFormConfig,
  type LoginFormValues,
} from "@/pages/login-form.config"
import type { AuthUser, UserRole } from "@/types/auth"

const MOCK_USERS: Record<UserRole, AuthUser> = {
  SUPER_ADMIN: {
    id: "super-admin-1",
    name: "Super Admin",
    role: "SUPER_ADMIN",
  },
  AUTHORITY: {
    id: "authority-1",
    name: "Jane Authority",
    role: "AUTHORITY",
  },
  CONTRACTOR: {
    id: "contractor-1",
    name: "John Contractor",
    role: "CONTRACTOR",
  },
  PMC: {
    id: "pmc-1",
    name: "Priya PMC",
    role: "PMC",
  },
  PGMC: {
    id: "pgmc-1",
    name: "Ali PGMC",
    role: "PGMC",
  },
}

export function LoginPage() {
  const navigate = useNavigate()
  const { login, isAuthenticated, user } = useAuth()
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(getHomePathForRole(user.role), { replace: true })
    }
  }, [isAuthenticated, navigate, user])

  const formConfig = useMemo(
    () => ({
      ...loginFormConfig,
      actionsClassName: "mt-6 flex-col",
      onSubmit: async (values: LoginFormValues) => {
        setAuthError(null)

        try {
          // TODO: replace with auth API call
          await new Promise((resolve) => setTimeout(resolve, 500))
          login(MOCK_USERS[values.role])
          navigate(getHomePathForRole(values.role), { replace: true })
        } catch {
          setAuthError("Invalid email or password. Please try again.")
        }
      },
    }),
    [login, navigate],
  )

  if (isAuthenticated && user) {
    return <Navigate to={getHomePathForRole(user.role)} replace />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Choose a role and enter credentials to access the LBC portal.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {authError ? (
          <FieldError className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2">
            {authError}
          </FieldError>
        ) : null}

        <FormBuilder config={formConfig} />
      </CardContent>
    </Card>
  )
}
