import {
  ClipboardListIcon,
  EyeIcon,
  PencilIcon,
  ZoomInIcon,
} from "lucide-react"
import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type {
  SubmissionComplianceField,
  SubmissionComplianceStatus,
  SubmissionPageViewModel,
  SubmissionSectionContent,
  SubmissionSectionNavItem,
} from "@/modules/camp-management/types/submission-page"
import {
  formatIssueStatus,
  getIssueStatusBadgeClassName,
} from "@/modules/camp-management/utils/format-issue-status"
import { cn } from "@/lib/utils"

export type SubmissionDataPanelProps = {
  data: SubmissionPageViewModel
  onViewIssue?: (issueId: string) => void
}

const IMAGE_TONE_CLASS: Record<
  NonNullable<SubmissionComplianceField["imageTone"]>,
  string
> = {
  room: "bg-gradient-to-br from-slate-200 via-slate-100 to-slate-300",
  facility: "bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200",
  water: "bg-gradient-to-br from-sky-100 via-blue-50 to-sky-200",
  medical: "bg-gradient-to-br from-rose-100 via-red-50 to-rose-200",
  general: "bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-300",
}

export function SubmissionDataPanel({
  data,
  onViewIssue,
}: SubmissionDataPanelProps) {
  const defaultSectionId =
    data.sectionNav.find((section) => section.status === "in_progress")?.id ??
    data.sectionNav[0]?.id ??
    ""

  const [activeSectionId, setActiveSectionId] = useState(defaultSectionId)

  const activeSection = data.sectionContentById[activeSectionId]
  const activeIndex = data.sectionNav.findIndex(
    (section) => section.id === activeSectionId,
  )

  const progressValue = useMemo(
    () => (data.completedSections / data.totalSections) * 100,
    [data.completedSections, data.totalSections],
  )

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="rounded-xl border bg-card shadow-sm">
        <div className="space-y-3 border-b px-4 py-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">Sections</h3>
            <span className="text-xs text-muted-foreground">
              {data.completedSections} of {data.totalSections} Completed
            </span>
          </div>
          <Progress
            value={progressValue}
            className="h-1.5 bg-muted [&>[data-slot=progress-indicator]]:bg-emerald-500"
          />
        </div>

        <nav className="max-h-[560px] space-y-0.5 overflow-y-auto p-2">
          {data.sectionNav.map((section) => (
            <SectionNavItem
              key={section.id}
              section={section}
              isActive={section.id === activeSectionId}
              onClick={() => setActiveSectionId(section.id)}
            />
          ))}
        </nav>
      </aside>

      <section className="min-w-0 rounded-xl border bg-card shadow-sm">
        {activeSection ? (
          <SectionDetail
            content={activeSection}
            onViewIssue={onViewIssue}
            onPrevious={
              activeIndex > 0
                ? () =>
                    setActiveSectionId(data.sectionNav[activeIndex - 1].id)
                : undefined
            }
            onNext={
              activeIndex < data.sectionNav.length - 1
                ? () =>
                    setActiveSectionId(data.sectionNav[activeIndex + 1].id)
                : undefined
            }
          />
        ) : null}
      </section>
    </div>
  )
}

function SectionNavItem({
  section,
  isActive,
  onClick,
}: {
  section: SubmissionSectionNavItem
  isActive: boolean
  onClick: () => void
}) {
  const Icon = section.icon ?? ClipboardListIcon

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
        isActive
          ? "bg-primary/10 text-primary"
          : "text-foreground hover:bg-muted/60",
      )}
    >
      <Icon
        className={cn(
          "size-4 shrink-0",
          isActive ? "text-primary" : "text-muted-foreground",
        )}
      />
      <span className="min-w-0 flex-1 truncate font-medium">
        {section.number}. {section.title}
      </span>
      <SectionStatusBadge status={section.status} />
    </button>
  )
}

function SectionStatusBadge({
  status,
}: {
  status: SubmissionSectionNavItem["status"]
}) {
  if (status === "completed") {
    return (
      <Badge
        variant="outline"
        className="shrink-0 border-emerald-200 bg-emerald-50 px-1.5 text-[10px] text-emerald-700"
      >
        Completed
      </Badge>
    )
  }

  if (status === "in_progress") {
    return (
      <Badge
        variant="outline"
        className="shrink-0 border-amber-200 bg-amber-50 px-1.5 text-[10px] text-amber-700"
      >
        In Progress
      </Badge>
    )
  }

  return (
    <Badge
      variant="outline"
      className="shrink-0 px-1.5 text-[10px] text-muted-foreground"
    >
      Pending
    </Badge>
  )
}

function SectionDetail({
  content,
  onPrevious,
  onNext,
  onViewIssue,
}: {
  content: SubmissionSectionContent
  onPrevious?: () => void
  onNext?: () => void
  onViewIssue?: (issueId: string) => void
}) {
  return (
    <div className="flex min-h-[560px] flex-col">
      <div className="flex items-start justify-between gap-3 border-b px-5 py-4">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">{content.title}</h3>
          <p className="text-sm text-muted-foreground">{content.description}</p>
        </div>
        <Button type="button" variant="outline" size="sm">
          <PencilIcon />
          Edit Section
        </Button>
      </div>

      <div className="flex-1 px-5 py-5">
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="min-w-[180px] whitespace-normal">
                  Field / Item
                </TableHead>
                <TableHead className="min-w-[140px] whitespace-normal">
                  Submitted Value
                </TableHead>
                <TableHead className="min-w-[140px] whitespace-normal">
                  Required Standard
                </TableHead>
                <TableHead className="w-[120px]">Compliance</TableHead>
                <TableHead className="w-[120px]">Issue</TableHead>
                <TableHead className="w-[96px] text-center">
                  Submitted Image
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {content.fields.map((field) => (
                <TableRow key={field.id} className="align-top">
                  <TableCell className="whitespace-normal py-3 font-medium">
                    {field.label}
                  </TableCell>
                  <TableCell className="whitespace-normal py-3">
                    {field.submittedValue}
                  </TableCell>
                  <TableCell className="whitespace-normal py-3 text-muted-foreground">
                    {field.requiredStandard}
                  </TableCell>
                  <TableCell className="py-3">
                    <ComplianceBadge compliance={field.compliance} />
                  </TableCell>
                  <TableCell className="py-3">
                    <FieldIssueCell field={field} onViewIssue={onViewIssue} />
                  </TableCell>
                  <TableCell className="py-3 align-middle">
                    {field.showImage ? (
                      <SubmittedImageThumbnail field={field} />
                    ) : (
                      <span className="block text-center text-muted-foreground">
                        —
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t px-5 py-4">
        <Button
          type="button"
          variant="outline"
          disabled={!onPrevious}
          onClick={onPrevious}
        >
          Previous Section
        </Button>
        <Button type="button" disabled={!onNext} onClick={onNext}>
          Next Section
        </Button>
      </div>
    </div>
  )
}

function FieldIssueCell({
  field,
  onViewIssue,
}: {
  field: SubmissionComplianceField
  onViewIssue?: (issueId: string) => void
}) {
  if (!field.linkedIssue) {
    return <span className="text-muted-foreground">—</span>
  }

  const { linkedIssue } = field

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="text-sm font-medium text-primary hover:underline"
          onClick={() => onViewIssue?.(linkedIssue.id)}
        >
          {linkedIssue.issueId}
        </button>
        {onViewIssue ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`View ${linkedIssue.issueId}`}
                onClick={() => onViewIssue(linkedIssue.id)}
              >
                <EyeIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>View issue</TooltipContent>
          </Tooltip>
        ) : null}
      </div>
      <Badge
        variant="outline"
        className={cn(
          "font-normal",
          getIssueStatusBadgeClassName(linkedIssue.status),
        )}
      >
        {formatIssueStatus(linkedIssue.status)}
      </Badge>
    </div>
  )
}

function ComplianceBadge({
  compliance,
}: {
  compliance: SubmissionComplianceStatus
}) {
  if (compliance === "na") {
    return (
      <Badge variant="outline" className="font-normal">
        N/A
      </Badge>
    )
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        "font-normal",
        compliance === "compliant"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-red-200 bg-red-50 text-red-700",
      )}
    >
      {compliance === "compliant" ? "Compliant" : "Non Compliant"}
    </Badge>
  )
}

function SubmittedImageThumbnail({
  field,
}: {
  field: SubmissionComplianceField
}) {
  const tone = field.imageTone ?? "general"

  return (
    <div className="flex justify-center">
      <button
        type="button"
        aria-label={`View image for ${field.label}`}
        className="group relative size-16 overflow-hidden rounded-md border shadow-sm"
        onClick={() => console.info("View submitted image", field.id)}
      >
        <div
          className={cn("size-full", IMAGE_TONE_CLASS[tone])}
          aria-hidden="true"
        />
        <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
        <span className="absolute bottom-1 right-1 flex size-5 items-center justify-center rounded bg-black/55 text-white">
          <ZoomInIcon className="size-3" />
        </span>
      </button>
    </div>
  )
}
