import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionImageThumbnails } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionWasteIssues } from "@/modules/camp-management/data/mock-submission-waste-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  SUBMISSION_WASTE_BIN_FIELDS,
  WASTE_STATUS_LABELS,
  type SubmissionWasteBin,
  type SubmissionWasteRow,
} from "@/modules/camp-management/types/submission-waste"
import { cn } from "@/lib/utils"

export function SubmissionWasteDetailPanel({
  isFreshDraft = false,
  waste,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  waste: SubmissionWasteRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionWasteIssues(submissionNo, waste.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Waste
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{waste.blockName}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{waste.blockName}</h3>
          <p className="text-sm text-muted-foreground">
            IWaste submitted details for {waste.blockCode}
          </p>
        </div>
        <Badge variant="outline">{WASTE_STATUS_LABELS[waste.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <DetailPill label="Block" value={waste.blockName} />
        <DetailPill label="Code" value={waste.blockCode} />
        <DetailPill label="Blue Bins" value={waste.blue.count.toString()} />
        <DetailPill label="Green Bins" value={waste.green.count.toString()} />
        <DetailPill label="Yellow Bins" value={waste.yellow.count.toString()} />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={waste.issueCount.toString()}
            danger={waste.issueCount > 0}
          />
        )}
      </div>

      <section className="space-y-2">
        <h4 className="text-sm font-semibold">Waste Bins</h4>
        <div className="grid gap-2 lg:grid-cols-3">
          {SUBMISSION_WASTE_BIN_FIELDS.map(({ key, label, color }) => (
            <WasteBinCard
              key={key}
              label={label}
              colorClass={color}
              bin={waste[key]}
            />
          ))}
        </div>
      </section>

      {!isFreshDraft && waste.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`waste-issues-${waste.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {waste.issueCount} issue{waste.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`waste-issues-${waste.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Waste ${waste.blockName}`}
            issues={issues}
            focusOnMount={focusIssues}
            onViewIssue={onViewIssue}
          />
        </div>
      )}
    </div>
  )
}

function WasteBinCard({
  label,
  colorClass,
  bin,
}: {
  label: string
  colorClass: string
  bin: SubmissionWasteBin
}) {
  return (
    <article className="rounded-md border px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">{label}</span>
        <Badge variant="outline" className={cn("h-5 px-1.5 text-[11px]", colorClass)}>
          {bin.count}
        </Badge>
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
        <span className="text-muted-foreground">
          <span className="font-medium text-foreground">Count:</span> {bin.count}
        </span>
        <span className="min-w-0 flex-1 truncate text-muted-foreground">
          <span className="font-medium text-foreground">Remark:</span>{" "}
          {bin.remark || "—"}
        </span>
        <SubmissionImageThumbnails images={bin.images} max={2} />
      </div>
    </article>
  )
}

function DetailPill({
  label,
  value,
  danger,
}: {
  label: string
  value: string
  danger?: boolean
}) {
  return (
    <div className="rounded-lg border bg-muted/20 px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>
        {value}
      </p>
    </div>
  )
}
