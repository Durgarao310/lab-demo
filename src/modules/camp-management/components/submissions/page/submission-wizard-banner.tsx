import { ListChecksIcon } from "lucide-react"

export function SubmissionWizardBanner({
  submissionNo,
  isNewDraft,
}: {
  submissionNo: string
  isNewDraft: boolean
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
      <ListChecksIcon className="mt-0.5 size-4 shrink-0 text-primary" />
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm font-medium">
          {isNewDraft
            ? `New submission ${submissionNo} — step-by-step wizard`
            : `Continue submission ${submissionNo} — step-by-step wizard`}
        </p>
        <p className="text-sm text-muted-foreground">
          Complete each section using the navigation panel on the left. Move
          through camp details, accommodation, sanitation, safety, utilities,
          and other domains before submitting.
        </p>
      </div>
    </div>
  )
}
