import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export type SubmissionSectionHeaderProps = {
  title: string
  description: string
  createLabel?: string
  onCreate?: () => void
}

export function SubmissionSectionHeader({
  title,
  description,
  createLabel = "Create",
  onCreate,
}: SubmissionSectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {onCreate ? (
        <Button type="button" className="shrink-0" onClick={onCreate}>
          <PlusIcon />
          {createLabel}
        </Button>
      ) : null}
    </div>
  )
}
