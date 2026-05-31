import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type { SubmissionMusterShift } from "@/modules/camp-management/types/submission-muster-roll"

export type SubmissionMusterRollSchemaValues = {
  absentCount: number
  code: string
  dateLabel: string
  images: string[]
  presentCount: number
  remark?: string
  shift: SubmissionMusterShift
}

export function SubmissionMusterRollFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionMusterRollSchemaValues) => void
}) {
  const [photos, setPhotos] = useState<File[] | null>(null)
  const [shift, setShift] = useState<SubmissionMusterShift>("morning")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) {
      setPhotos(null)
      setShift("morning")
      setSubmitting(false)
    }
  }, [open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Create muster roll"
      description="Contractor must enter the muster roll details before this record is added."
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
          <Button form="submission-muster-roll-form" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save muster roll"}
          </Button>
        </>
      }
    >
      <form
        id="submission-muster-roll-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)
          try {
            const formData = new FormData(event.currentTarget)
            onSubmit({
              code: String(formData.get("code") ?? ""),
              dateLabel: String(formData.get("dateLabel") ?? ""),
              shift,
              presentCount: Number(formData.get("presentCount") ?? 0),
              absentCount: Number(formData.get("absentCount") ?? 0),
              images: await Promise.all((photos ?? []).map(readFileAsDataUrl)),
              remark: String(formData.get("remark") ?? "") || undefined,
            })
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Muster roll code">
            <Input name="code" placeholder="MR-001" required />
          </Field>
          <Field label="Date">
            <Input name="dateLabel" placeholder="14 May 2024" required />
          </Field>
          <Field label="Shift">
            <select
              value={shift}
              onChange={(event) =>
                setShift(event.target.value as SubmissionMusterShift)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="morning">Morning</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select>
          </Field>
          <Field label="Present count">
            <Input name="presentCount" type="number" min="0" required />
          </Field>
          <Field label="Absent count">
            <Input name="absentCount" type="number" min="0" required />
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
