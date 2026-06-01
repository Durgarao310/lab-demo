import { EyeIcon, TriangleAlertIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function SubmissionFieldReviewActions({
  issueCount,
  canViewIssues,
  canRaiseIssue,
  onRaiseIssue,
  onViewIssues,
}: {
  issueCount: number
  canViewIssues: boolean
  canRaiseIssue: boolean
  onRaiseIssue?: () => void
  onViewIssues?: () => void
}) {
  const hasIssues = issueCount > 0
  const showView = canViewIssues && hasIssues && onViewIssues
  const showRaise = canRaiseIssue && !hasIssues && onRaiseIssue

  if (!showView && !showRaise) {
    return null
  }

  return (
    <div className="flex shrink-0 items-center gap-0.5">
      {showView ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-6 text-muted-foreground hover:text-foreground"
              onClick={onViewIssues}
              aria-label="View issue"
            >
              <EyeIcon className="size-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>View issue</TooltipContent>
        </Tooltip>
      ) : null}
      {showRaise ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-6 text-amber-600 hover:text-amber-700"
              onClick={onRaiseIssue}
              aria-label="Raise issue"
            >
              <TriangleAlertIcon className="size-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Raise issue</TooltipContent>
        </Tooltip>
      ) : null}
    </div>
  )
}
