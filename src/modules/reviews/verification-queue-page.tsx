import { useAuth } from "@/hooks/use-auth"
import { ModulePage } from "@/modules/shared/module-page"
import { formatUserRole } from "@/types/auth"

export function VerificationQueuePage() {
  const { user } = useAuth()
  const roleLabel = user ? formatUserRole(user.role) : "Reviewer"

  return (
    <ModulePage
      title="Verification queue"
      description={`${roleLabel} queue for submitted camp compliance versions awaiting review.`}
    />
  )
}
