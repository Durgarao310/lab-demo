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
import { useAuth } from "@/hooks/use-auth"
import { FormBuilder } from "@/platform/form/form-builder"
import {
  loginFormConfig,
  type LoginFormValues,
} from "@/pages/login-form.config"
import type { AuthUser } from "@/types/auth"

const MOCK_SUPER_ADMIN: AuthUser = {
  id: "super-admin-1",
  name: "Super Admin",
  role: "SUPER_ADMIN",
}

export function LoginPage() {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true })
    }
  }, [isAuthenticated, navigate])

  const formConfig = useMemo(
    () => ({
      ...loginFormConfig,
      actionsClassName: "mt-6 flex-col",
      onSubmit: async (_values: LoginFormValues) => {
        setAuthError(null)

        try {
          // TODO: replace with auth API call
          await new Promise((resolve) => setTimeout(resolve, 500))
          login(MOCK_SUPER_ADMIN)
          navigate("/dashboard", { replace: true })
        } catch {
          setAuthError("Invalid email or password. Please try again.")
        }
      },
    }),
    [login, navigate],
  )

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Enter your credentials to access the LBC portal.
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
