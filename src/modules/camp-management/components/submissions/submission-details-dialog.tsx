import { PrinterIcon } from "lucide-react"
import { type ReactNode, useMemo, useState } from "react"
import { AppDialog } from "@/components/app-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import { getMockSubmissionDetails } from "@/modules/camp-management/data/mock-submission-details-data"
import { SubmissionDetailsApprovalTab } from "@/modules/camp-management/components/submissions/submission-details-approval-tab"
import { SubmissionDetailsAttachmentsTab } from "@/modules/camp-management/components/submissions/submission-details-attachments-tab"
import { SubmissionDetailsFormDataTab } from "@/modules/camp-management/components/submissions/submission-details-form-data-tab"
import { SubmissionDetailsHistoryTab } from "@/modules/camp-management/components/submissions/submission-details-history-tab"
import { SubmissionDetailsIssuesTab } from "@/modules/camp-management/components/submissions/submission-details-issues-tab"
import { SubmissionDetailsOverviewTab } from "@/modules/camp-management/components/submissions/submission-details-overview-tab"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import {
  SUBMISSION_DETAILS_TAB_IDS,
  SUBMISSION_DETAILS_TABS,
  type SubmissionDetailsTabId,
} from "@/modules/camp-management/types/submission-details"
import {
  formatSubmissionStatus,
  getSubmissionStatusBadgeClassName,
  getSubmissionStatusBadgeVariant,
} from "@/modules/camp-management/utils/format-submission-status"
import { cn } from "@/lib/utils"

export type SubmissionDetailsDialogProps = {
  submission: CampSubmission | null
  campName: string
  campCode: string
  projectName: string
  contractorName: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onViewIssue?: (issueId: string) => void
}

export function SubmissionDetailsDialog({
  submission,
  campName,
  campCode,
  projectName,
  contractorName,
  open,
  onOpenChange,
  onViewIssue,
}: SubmissionDetailsDialogProps) {
  const [activeTab, setActiveTab] = useState<SubmissionDetailsTabId>(
    SUBMISSION_DETAILS_TAB_IDS.overview,
  )

  const details = useMemo(
    () =>
      submission
        ? getMockSubmissionDetails({
            submission,
            campName,
            campCode,
            projectName,
            contractorName,
          })
        : null,
    [submission, campName, campCode, projectName, contractorName],
  )

  if (!details) {
    return null
  }

  const tabs = SUBMISSION_DETAILS_TABS.map((tab) =>
    tab.id === SUBMISSION_DETAILS_TAB_IDS.issues
      ? { ...tab, label: `Issues (${details.relatedIssues.length})` }
      : tab,
  )

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Submission Details - ${details.submission.submissionNo} (${details.submission.version})`}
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
          <Button type="button" onClick={() => window.print()}>
            <PrinterIcon />
            Print Submission
          </Button>
        </>
      }
    >
      <div className="space-y-4 px-4 pb-4 pt-2">
        <SubmissionDetailsMetaBar details={details} />

        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as SubmissionDetailsTabId)}
          className="gap-4"
        >
          <TabsList
            variant="line"
            className="h-auto w-full justify-start overflow-x-auto"
          >
            {tabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id} className="px-3 py-2">
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={SUBMISSION_DETAILS_TAB_IDS.overview}>
            <SubmissionDetailsOverviewTab details={details} />
          </TabsContent>

          <TabsContent value={SUBMISSION_DETAILS_TAB_IDS.formData}>
            <SubmissionDetailsFormDataTab details={details} />
          </TabsContent>

          <TabsContent value={SUBMISSION_DETAILS_TAB_IDS.issues}>
            <SubmissionDetailsIssuesTab
              details={details}
              onViewIssue={onViewIssue}
            />
          </TabsContent>

          <TabsContent value={SUBMISSION_DETAILS_TAB_IDS.approval}>
            <SubmissionDetailsApprovalTab details={details} />
          </TabsContent>

          <TabsContent value={SUBMISSION_DETAILS_TAB_IDS.attachments}>
            <SubmissionDetailsAttachmentsTab details={details} />
          </TabsContent>

          <TabsContent value={SUBMISSION_DETAILS_TAB_IDS.history}>
            <SubmissionDetailsHistoryTab details={details} />
          </TabsContent>
        </Tabs>
      </div>
    </AppDialog>
  )
}

function SubmissionDetailsMetaBar({
  details,
}: {
  details: NonNullable<ReturnType<typeof getMockSubmissionDetails>>
}) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 rounded-xl border bg-muted/20 px-4 py-3 text-sm">
      <MetaItem label="Submitted By" value={details.submission.submittedByName} />
      <MetaItem
        label="Role"
        value={
          <Badge variant="outline">{details.submission.submittedByRole}</Badge>
        }
      />
      <MetaItem
        label="Submitted On"
        value={formatDisplayDateTime(details.submission.submittedAt)}
      />
      <MetaItem
        label="Status"
        value={
          <Badge
            variant={getSubmissionStatusBadgeVariant(details.submission.status)}
            className={cn(
              getSubmissionStatusBadgeClassName(details.submission.status),
            )}
          >
            {formatSubmissionStatus(details.submission.status)}
          </Badge>
        }
      />
      <MetaItem
        label="Issues"
        value={details.submission.issueCount.toString()}
      />
    </div>
  )
}

function MetaItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  )
}
