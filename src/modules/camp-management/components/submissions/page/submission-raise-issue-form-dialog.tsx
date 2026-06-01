import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { IssuePriority } from "@/modules/camp-management/types/camp-issues"

export type SubmissionRaiseIssueFormValues = {
  description: string
  priority: IssuePriority
  remark?: string
}

export function SubmissionRaiseIssueFormDialog({
  open,
  onOpenChange,
  context,
  campName,
  submissionNo,
  submissionVersion,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  context: FieldIssueContext | null
  campName: string
  submissionNo: string
  submissionVersion: string
  onSubmit: (values: SubmissionRaiseIssueFormValues) => void
}) {
  const [priority, setPriority] = useState<IssuePriority>("medium")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setPriority("medium")
      setSubmitting(false)
    }
  }, [open])

  if (!context) {
    return null
  }

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Raise issue"
      description="Record a field-level issue against the submitted value."
      size="xl"
      footer={
        <>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>
            Cancel
          </Button>
          <Button form="submission-raise-issue-form" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Raise issue"}
          </Button>
        </>
      }
    >
      <form
        id="submission-raise-issue-form"
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitting(true)
          try {
            const formData = new FormData(event.currentTarget)
            onSubmit({
              description: String(formData.get("description") ?? ""),
              priority,
              remark: String(formData.get("remark") ?? "") || undefined,
            })
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <div className="grid gap-3 rounded-lg border bg-muted/20 p-4 text-sm sm:grid-cols-2">
          <ContextItem label="Camp" value={campName} />
          <ContextItem label="Submission" value={submissionNo} />
          <ContextItem label="Version" value={submissionVersion} />
          <ContextItem label="Section" value={context.sectionGroup} />
          <ContextItem label="Record" value={context.recordName} />
          <ContextItem label="Field" value={context.fieldLabel} />
        </div>

        <Field label="Description">
          <Textarea
            name="description"
            placeholder="Describe the issue with this submitted field"
            required
          />
        </Field>

        <Field label="Priority">
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value as IssuePriority)}
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </Field>

        <Field label="Remark (optional)">
          <Textarea name="remark" placeholder="Add reviewer notes" />
        </Field>
      </form>
    </AppDialog>
  )
}

function ContextItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}
