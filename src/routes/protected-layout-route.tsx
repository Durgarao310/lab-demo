import { Navigate, Outlet } from "react-router"
import { useAuth } from "@/hooks/use-auth"
import { Spinner } from "@/components/ui/spinner"
import { AdminDataProvider } from "@/modules/admin/providers/admin-data-provider"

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

  return (
    <AdminDataProvider>
      <Outlet />
    </AdminDataProvider>
  )
}
