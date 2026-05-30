import { Navigate } from "react-router"
import { useAuth } from "@/hooks/use-auth"
import { AppLayout } from "@/layouts/app-layout"
import { Spinner } from "@/components/ui/spinner"

export function ProtectedLayoutRoute() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Spinner className="size-6" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <AppLayout />
}
