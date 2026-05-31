import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionGeneratorRoomComponents } from "@/modules/camp-management/data/mock-submission-utilities-data"
import { getSubmissionGeneratorRoomIssues } from "@/modules/camp-management/data/mock-submission-utilities-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import { FACILITY_STATUS_LABELS } from "@/modules/camp-management/types/submission-sanitation"
import {
  SUBMISSION_GENERATOR_ROOM_COMPONENT_FIELDS,
  getGeneratorComponentExtraFields,
  type SubmissionGeneratorRoomRow,
} from "@/modules/camp-management/types/submission-utilities"
import { cn } from "@/lib/utils"

export function SubmissionGeneratorRoomDetailPanel({
  generatorRoom,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  generatorRoom: SubmissionGeneratorRoomRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionGeneratorRoomIssues(submissionNo, generatorRoom.id)
  const components = getSubmissionGeneratorRoomComponents(
    submissionNo,
    generatorRoom.id,
  )

  const extraFieldsByKey = components
    ? Object.fromEntries(
        SUBMISSION_GENERATOR_ROOM_COMPONENT_FIELDS.map(({ key }) => {
          const fields = getGeneratorComponentExtraFields(key, components)
          return fields.length > 0 ? [key, fields] : null
        }).filter(Boolean) as [string, { label: string; value: string }[]][],
      )
    : undefined

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Generator
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{generatorRoom.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{generatorRoom.code}</h3>
          <p className="text-sm text-muted-foreground">
            IGeneratorRoom submitted details
          </p>
        </div>
        <Badge variant="outline">
          {FACILITY_STATUS_LABELS[generatorRoom.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Code" value={generatorRoom.code} />
        <DetailPill label="Area" value={generatorRoom.areaLabel} />
        {!isFreshDraft ? (
          <DetailPill label="Issues" value={generatorRoom.issueCount.toString()} danger={generatorRoom.issueCount > 0} />
        ) : null}
      </div>

      <SubmissionSubmittedImages images={generatorRoom.images} />

      {generatorRoom.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{generatorRoom.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Generator Room Components"
          fields={SUBMISSION_GENERATOR_ROOM_COMPONENT_FIELDS}
          components={{
            generator: components.generator,
            fuelTank: components.fuelTank,
            exhaust: components.exhaust,
            light: components.light,
            ventilation: components.ventilation,
            fireExtinguisher: components.fireExtinguisher,
          }}
          extraFieldsByKey={extraFieldsByKey}
        />
      ) : null}

      {!isFreshDraft && generatorRoom.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`gen-issues-${generatorRoom.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {generatorRoom.issueCount} issue
          {generatorRoom.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`gen-issues-${generatorRoom.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Generator ${generatorRoom.code}`}
            issues={issues}
            focusOnMount={focusIssues}
            onViewIssue={onViewIssue}
          />
        </div>
      ) : null}
    </div>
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
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
