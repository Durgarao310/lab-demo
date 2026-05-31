import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type {
  SubmissionPestControlStatus,
  SubmissionPestControlType,
} from "@/modules/camp-management/types/submission-other-facilities"

export type SubmissionPestControlSchemaValues = {
  code: string
  conductedBy: string
  conductedDateLabel?: string
  images: string[]
  remark?: string
  scheduledDateLabel: string
  status: SubmissionPestControlStatus
  type: SubmissionPestControlType
}

export function SubmissionPestControlFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionPestControlSchemaValues) => void
}) {
  const [photos, setPhotos] = useState<File[] | null>(null)
  const [status, setStatus] = useState<SubmissionPestControlStatus>("scheduled")
  const [type, setType] = useState<SubmissionPestControlType>("fumigation")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) {
      setPhotos(null)
      setStatus("scheduled")
      setType("fumigation")
      setSubmitting(false)
    }
  }, [open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Create pest control record"
      description="Contractor must enter the pest control details before this record is added."
      size="xl"
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button form="submission-pest-control-form" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save pest control"}
          </Button>
        </>
      }
    >
      <form
        id="submission-pest-control-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)
          try {
            const formData = new FormData(event.currentTarget)
            onSubmit({
              code: String(formData.get("code") ?? ""),
              type,
              scheduledDateLabel: String(formData.get("scheduledDateLabel") ?? ""),
              conductedDateLabel:
                String(formData.get("conductedDateLabel") ?? "") || undefined,
              conductedBy: String(formData.get("conductedBy") ?? ""),
              status,
              images: await Promise.all((photos ?? []).map(readFileAsDataUrl)),
              remark: String(formData.get("remark") ?? "") || undefined,
            })
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Record code">
            <Input name="code" placeholder="PC-001" required />
          </Field>
          <Field label="Type">
            <select
              value={type}
              onChange={(event) =>
                setType(event.target.value as SubmissionPestControlType)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="fumigation">Fumigation</option>
              <option value="spraying">Spraying</option>
              <option value="trapping">Trapping</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Scheduled date">
            <Input name="scheduledDateLabel" placeholder="15 May 2024" required />
          </Field>
          <Field label="Conducted date">
            <Input name="conductedDateLabel" placeholder="15 May 2024" />
          </Field>
          <Field label="Conducted by">
            <Input name="conductedBy" placeholder="SafeGuard Pest Services" required />
          </Field>
          <Field label="Status">
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as SubmissionPestControlStatus)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </Field>
        </div>
        <Field label="Upload images">
          <FileUploadPreview photos={photos} setPhotos={setPhotos} />
        </Field>
        <Field label="Remark">
          <Textarea name="remark" placeholder="Add contractor notes" />
        </Field>
      </form>
    </AppDialog>
  )
}

function FileUploadPreview({
  photos,
  setPhotos,
}: {
  photos: File[] | null
  setPhotos: (photos: File[] | null) => void
}) {
  return (
    <div className="space-y-3">
      <FormFileUpload
        value={photos}
        onChange={(files) =>
          setPhotos(Array.isArray(files) ? files : files ? [files] : null)
        }
        accept="image/*"
        multiple
      />
      {photos?.length ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {photos.map((file) => (
            <div
              key={`${file.name}-${file.size}`}
              className="rounded-lg border bg-muted/20 px-3 py-2 text-xs"
            >
              <p className="truncate font-medium">{file.name}</p>
              <p className="text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ""))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}
