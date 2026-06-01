import {
  AlertTriangleIcon,
  CheckIcon,
  ExpandIcon,
  FileTextIcon,
  HistoryIcon,
  InfoIcon,
  MessageSquareIcon,
  PaperclipIcon,
  PrinterIcon,
  XCircleIcon,
} from "lucide-react"
import { type ReactNode, useMemo, useState } from "react"
import { AppDialog } from "@/components/app-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import { IssueDetailsAttachmentsTab } from "@/modules/camp-management/components/issues/issue-details-attachments-tab"
import { IssueDetailsFieldTab } from "@/modules/camp-management/components/issues/issue-details-field-tab"
import { IssueDetailsHistoryTab } from "@/modules/camp-management/components/issues/issue-details-history-tab"
import { IssueDetailsResolutionTab } from "@/modules/camp-management/components/issues/issue-details-resolution-tab"
import { getMockIssueDetails } from "@/modules/camp-management/data/mock-issue-details-data"
import {
  addIssueComment,
  contractorRespond,
  getIssueWithWorkflow,
  verifyIssue,
} from "@/modules/camp-management/data/issue-workflow-store"
import {
  IssueDetailsInfoGrid,
  IssueDetailsSection,
} from "@/modules/camp-management/components/issues/issue-details-sections"
import {
  ISSUE_DETAILS_TAB_IDS,
  ISSUE_DETAILS_TABS,
  type IssueDetailsTabId,
  type IssueStatusStep,
} from "@/modules/camp-management/types/issue-details"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  formatIssuePriority,
  formatIssueStatus,
  getIssuePriorityBadgeClassName,
  getIssueStatusBadgeClassName,
} from "@/modules/camp-management/utils/format-issue-status"
import { cn } from "@/lib/utils"
import { useAuth } from "@/hooks/use-auth"

const ISSUE_DETAILS_TAB_ICONS: Record<IssueDetailsTabId, typeof InfoIcon> = {
  information: InfoIcon,
  field_information: FileTextIcon,
  resolution: MessageSquareIcon,
  attachments: PaperclipIcon,
  history: HistoryIcon,
}

export type IssueDetailsDialogProps = {
  issue: CampIssue | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onViewSubmission?: (submissionNo: string) => void
}

export function IssueDetailsDialog({
  issue,
  open,
  onOpenChange,
  onViewSubmission,
}: IssueDetailsDialogProps) {
  const [activeTab, setActiveTab] = useState<IssueDetailsTabId>(
    ISSUE_DETAILS_TAB_IDS.information,
  )
  const [workflowRevision, setWorkflowRevision] = useState(0)
  const { user } = useAuth()
  const actorRole = user?.role
    ? (user.role === "AUTHORITY"
        ? "AUTHORITY"
        : user.role === "SUPER_ADMIN"
          ? "SUPER_ADMIN"
          : user.role) // CONTRACTOR | PMC | PGMC
    : undefined

  const details = useMemo(
    () => {
      if (!issue) return null
      // Pull latest workflow patch from session store on every revision bump.
      const workflowIssue = getIssueWithWorkflow(issue)
      return getMockIssueDetails(workflowIssue)
    },
    [issue, workflowRevision],
  )

  if (!details) {
    return null
  }

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Issue Details - ${details.issue.issueId}`}
      size="4xl"
      height="full"
      bodyClassName="px-0 py-0"
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
          <Button
            type="button"
            onClick={() => window.print()}
          >
            <PrinterIcon />
            Print Issue
          </Button>
        </>
      }
    >
      <div className="space-y-4 px-4 pb-4 pt-2">
        <IssueDetailsMetaBar details={details} />
        <IssueWorkflowPanel
          issue={details.issue}
          actorRole={actorRole}
          onMutate={() => setWorkflowRevision((v) => v + 1)}
        />

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as IssueDetailsTabId)}
          className="gap-4"
        >
          <TabsList
            variant="line"
            className="h-auto w-full justify-start overflow-x-auto"
          >
            {ISSUE_DETAILS_TABS.map((tab) => {
              const TabIcon = ISSUE_DETAILS_TAB_ICONS[tab.id]

              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="gap-1.5 px-3 py-2"
                >
                  <TabIcon className="size-4 shrink-0" />
                  {tab.label}
                </TabsTrigger>
              )
            })}
          </TabsList>

          <TabsContent value={ISSUE_DETAILS_TAB_IDS.information}>
            <IssueInformationContent
              details={details}
              onViewSubmission={onViewSubmission}
            />
          </TabsContent>

          <TabsContent value={ISSUE_DETAILS_TAB_IDS.fieldInformation}>
            <IssueDetailsFieldTab details={details} />
          </TabsContent>

          <TabsContent value={ISSUE_DETAILS_TAB_IDS.resolution}>
            <IssueDetailsResolutionTab details={details} />
          </TabsContent>

          <TabsContent value={ISSUE_DETAILS_TAB_IDS.attachments}>
            <IssueDetailsAttachmentsTab details={details} />
          </TabsContent>

          <TabsContent value={ISSUE_DETAILS_TAB_IDS.history}>
            <IssueDetailsHistoryTab details={details} />
          </TabsContent>
        </Tabs>
      </div>
    </AppDialog>
  )
}

function IssueWorkflowPanel({
  issue,
  actorRole,
  onMutate,
}: {
  issue: CampIssue
  actorRole?: string
  onMutate: () => void
}) {
  const [comment, setComment] = useState("")
  const [response, setResponse] = useState("")

  const workflowIssue = getIssueWithWorkflow(issue)

  const canContractorRespond =
    actorRole === "CONTRACTOR" &&
    (workflowIssue.status === "OPEN" ||
      workflowIssue.status === "CONTRACTOR_ACTION_REQUIRED")

  const pendingStage =
    workflowIssue.status === "PMC_VERIFICATION_PENDING"
      ? "PMC"
      : workflowIssue.status === "PGMC_VERIFICATION_PENDING"
        ? "PGMC"
        : workflowIssue.status === "AUTHORITY_VERIFICATION_PENDING"
          ? "AUTHORITY"
          : null

  const canVerify =
    Boolean(pendingStage) &&
    (actorRole === pendingStage ||
      actorRole === "SUPER_ADMIN")

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <IssueDetailsSection title="Verification Progress" className="shadow-none">
        <div className="space-y-2">
          <VerificationRow
            label="PMC"
            state={workflowIssue.verifications?.pmc}
          />
          <VerificationRow
            label="PGMC"
            state={workflowIssue.verifications?.pgmc}
          />
          <VerificationRow
            label="Authority"
            state={workflowIssue.verifications?.authority}
          />
        </div>
      </IssueDetailsSection>

      <IssueDetailsSection title="Actions" className="shadow-none">
        <div className="space-y-3">
          {canContractorRespond ? (
            <>
              <Textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Add contractor response, evidence summary, and next steps…"
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={!response.trim()}
                  onClick={() => {
                    contractorRespond(workflowIssue, response.trim(), {
                      markedReady: false,
                    })
                    setResponse("")
                    onMutate()
                  }}
                >
                  Save response
                </Button>
                <Button
                  type="button"
                  disabled={!response.trim()}
                  onClick={() => {
                    contractorRespond(workflowIssue, response.trim(), {
                      markedReady: true,
                    })
                    setResponse("")
                    onMutate()
                  }}
                >
                  Mark ready for verification
                </Button>
              </div>
            </>
          ) : null}

          {canVerify && pendingStage ? (
            <>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add verification comment…"
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    verifyIssue(
                      workflowIssue,
                      pendingStage,
                      "REJECTED",
                      (actorRole as any) ?? "PMC",
                      comment.trim() || undefined,
                    )
                    setComment("")
                    onMutate()
                  }}
                >
                  <XCircleIcon />
                  Reject
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    verifyIssue(
                      workflowIssue,
                      pendingStage,
                      "APPROVED",
                      (actorRole as any) ?? "PMC",
                      comment.trim() || undefined,
                    )
                    setComment("")
                    onMutate()
                  }}
                >
                  <CheckIcon />
                  Approve
                </Button>
              </div>
            </>
          ) : null}

          {actorRole ? (
            <>
              <div className="h-px bg-border" />
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add comment to discussion thread…"
              />
              <Button
                type="button"
                variant="outline"
                disabled={!comment.trim()}
                onClick={() => {
                  addIssueComment(
                    workflowIssue,
                    actorRole as any,
                    comment.trim(),
                  )
                  setComment("")
                  onMutate()
                }}
              >
                Add comment
              </Button>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Sign in to take actions on this issue.
            </p>
          )}
        </div>
      </IssueDetailsSection>
    </div>
  )
}

function VerificationRow({
  label,
  state,
}: {
  label: string
  state?: { status: "WAITING" | "PENDING" | "APPROVED" | "REJECTED" }
}) {
  const status = state?.status ?? "WAITING"
  const icon =
    status === "APPROVED"
      ? CheckIcon
      : status === "REJECTED"
        ? XCircleIcon
        : status === "PENDING"
          ? AlertTriangleIcon
          : ExpandIcon

  const iconClass =
    status === "APPROVED"
      ? "text-emerald-600"
      : status === "REJECTED"
        ? "text-red-600"
        : status === "PENDING"
          ? "text-orange-600"
          : "text-muted-foreground"

  const labelText =
    status === "APPROVED"
      ? "Approved"
      : status === "REJECTED"
        ? "Rejected"
        : status === "PENDING"
          ? "Pending"
          : "Waiting"

  const Icon = icon

  return (
    <div className="flex items-center justify-between rounded-lg border bg-muted/10 px-3 py-2 text-sm">
      <span className="font-medium">{label}</span>
      <span className="flex items-center gap-2 text-muted-foreground">
        <Icon className={cn("size-4", iconClass)} />
        <span className="font-medium text-foreground">{labelText}</span>
      </span>
    </div>
  )
}

function IssueDetailsMetaBar({
  details,
}: {
  details: ReturnType<typeof getMockIssueDetails>
}) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 rounded-xl border bg-muted/20 px-4 py-3 text-sm">
      <MetaItem
        label="Submission"
        value={`${details.issue.submissionNo} (${details.issue.submissionVersion})`}
      />
      <MetaItem
        label="Raised By"
        value={
          <Badge
            variant="outline"
            className="border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
          >
            {details.raisedByLabel}
          </Badge>
        }
      />
      <MetaItem
        label="Raised On"
        value={formatDisplayDateTime(details.issue.raisedAt)}
      />
      <MetaItem
        label="Status"
        value={
          <Badge
            variant="outline"
            className={cn(getIssueStatusBadgeClassName(details.status))}
          >
            {formatIssueStatus(details.status)}
          </Badge>
        }
      />
      <MetaItem
        label="Priority"
        value={
          <Badge
            variant="outline"
            className={cn(getIssuePriorityBadgeClassName(details.priority))}
          >
            {formatIssuePriority(details.priority)}
          </Badge>
        }
      />
    </div>
  )
}

function MetaItem({
  label,
  value,
}: {
  label: string
  value: ReactNode
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  )
}

function IssueInformationContent({
  details,
  onViewSubmission,
}: {
  details: ReturnType<typeof getMockIssueDetails>
  onViewSubmission?: (submissionNo: string) => void
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div className="space-y-6">
        <IssueDetailsSection title="Issue Information">
          <IssueDetailsInfoGrid
            fullWidthLabels={[
              "Issue Description",
              "Expected Standard",
              "Actual Observed",
              "Reference / Clause",
            ]}
            items={[
              { label: "Issue Description", value: details.issue.description },
              { label: "Category", value: details.category },
              { label: "Issue Type", value: details.issueType },
              {
                label: "Severity",
                value: (
                  <Badge
                    variant="outline"
                    className={cn(
                      getIssuePriorityBadgeClassName(details.severity),
                    )}
                  >
                    {formatIssuePriority(details.severity)}
                  </Badge>
                ),
              },
              { label: "Location / Block", value: details.locationBlock },
              { label: "Room / Item", value: details.roomItem },
              { label: "Expected Standard", value: details.expectedStandard },
              { label: "Actual Observed", value: details.actualObserved },
              { label: "Reference / Clause", value: details.referenceClause },
            ]}
          />
        </IssueDetailsSection>

        <IssueDetailsSection title="Current Status">
          <IssueStatusTimeline steps={details.statusSteps} />
        </IssueDetailsSection>
      </div>

      <div className="space-y-6">
        <IssueDetailsSection title="Field Information (From Submission)">
          <IssueDetailsInfoGrid
            items={[
              { label: "Section", value: details.fieldInfo.section },
              { label: "Field", value: details.fieldInfo.field },
              {
                label: "Submitted Value",
                value: details.fieldInfo.submittedValue,
              },
              {
                label: "Required Standard",
                value: details.fieldInfo.requiredStandard,
              },
              {
                label: "Compliance",
                value: (
                  <Badge
                    variant="outline"
                    className={
                      details.fieldInfo.isCompliant
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-red-200 bg-red-50 text-red-700"
                    }
                  >
                    {details.fieldInfo.complianceLabel}
                  </Badge>
                ),
              },
            ]}
          />
        </IssueDetailsSection>

        <IssueDetailsSection
          title="Submitted Data Preview"
          action={
            <button
              type="button"
              className="text-sm font-medium text-primary hover:underline"
              onClick={() =>
                onViewSubmission?.(details.issue.submissionNo)
              }
            >
              View Full Submission
            </button>
          }
        >
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Field</TableHead>
                  <TableHead>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {details.submittedDataPreview.map((row) => (
                  <TableRow key={row.label}>
                    <TableCell className="font-medium">{row.label}</TableCell>
                    <TableCell>{row.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {details.imageUrl ? (
            <div className="relative mt-4 overflow-hidden rounded-lg border">
              <img
                src={details.imageUrl}
                alt="Submitted room preview"
                className="aspect-video w-full object-cover"
              />
              <Button
                type="button"
                variant="secondary"
                size="icon-sm"
                className="absolute top-2 right-2"
                aria-label="Expand image"
                onClick={() => window.open(details.imageUrl, "_blank")}
              >
                <ExpandIcon />
              </Button>
            </div>
          ) : null}
        </IssueDetailsSection>

        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-500/30 dark:bg-orange-500/10">
          <div className="flex gap-3">
            <AlertTriangleIcon className="mt-0.5 size-5 shrink-0 text-orange-600" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-orange-900 dark:text-orange-200">
                Issue Summary
              </p>
              <p className="text-sm text-orange-800 dark:text-orange-100/90">
                {details.summaryAlert}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function IssueStatusTimeline({ steps }: { steps: IssueStatusStep[] }) {
  return (
    <ol className="space-y-0">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1

        return (
          <li key={step.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <StepIndicator step={step} stepNumber={index + 1} />
              {!isLast ? <span className="my-1 w-px flex-1 bg-border" /> : null}
            </div>
            <div className={cn("min-w-0 pb-5", isLast && "pb-0")}>
              <p className="text-sm font-medium">{step.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {step.description}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function StepIndicator({
  step,
  stepNumber,
}: {
  step: IssueStatusStep
  stepNumber: number
}) {
  if (step.status === "completed" && step.tone === "danger") {
    return (
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-red-500 text-white">
        <XCircleIcon className="size-4" />
      </span>
    )
  }

  if (step.status === "completed") {
    return (
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
        <CheckIcon className="size-4" />
      </span>
    )
  }

  if (step.status === "current") {
    return (
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
        {stepNumber}
      </span>
    )
  }

  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-muted text-xs font-semibold text-muted-foreground">
      {stepNumber}
    </span>
  )
}
