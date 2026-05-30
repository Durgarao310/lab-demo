import { useMemo, useState } from "react"
import { useNavigate } from "react-router"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { FormBuilder } from "@/platform/form/form-builder"
import {
  loginFormConfig,
  type LoginFormValues,
} from "@/pages/login-form.config"

export function LoginPage() {
  const navigate = useNavigate()
  const [authError, setAuthError] = useState<string | null>(null)

  const formConfig = useMemo(
    () => ({
      ...loginFormConfig,
      actionsClassName: "mt-6 flex-col",
      onSubmit: async (values: LoginFormValues) => {
        setAuthError(null)

        try {
          // TODO: replace with auth API call
          await new Promise((resolve) => setTimeout(resolve, 500))

          if (values.rememberMe && typeof window !== "undefined") {
            window.localStorage.setItem("platform:auth:remember", values.email)
          }

          navigate("/", { replace: true })
        } catch {
          setAuthError("Invalid email or password. Please try again.")
        }
      },
    }),
    [navigate],
  )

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
