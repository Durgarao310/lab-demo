import { EyeIcon, PencilIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SubmissionTableRowActions({
  onEdit,
  onView,
  showEdit = false,
}: {
  onEdit?: () => void
  onView?: () => void
  showEdit?: boolean
}) {
  return (
    <div className="flex items-center justify-end gap-0.5">
      {showEdit && onEdit ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Edit record"
          onClick={(event) => {
            event.stopPropagation()
            onEdit()
          }}
        >
          <PencilIcon />
        </Button>
      ) : null}
      {onView ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="View record"
          onClick={(event) => {
            event.stopPropagation()
            onView()
          }}
        >
          <EyeIcon />
        </Button>
      ) : null}
    </div>
  )
}
