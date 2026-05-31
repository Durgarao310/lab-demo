import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type {
  SubmissionActiveStatus,
  SubmissionVisitSchedule,
} from "@/modules/camp-management/types/submission-medical"

export type SubmissionDoctorSchemaValues = {
  images: string[]
  mobileNumber: string
  name: string
  qualification: string
  registrationNumber: string
  remark?: string
  specialization?: string
  status: SubmissionActiveStatus
  visitSchedule: SubmissionVisitSchedule
}

export function SubmissionDoctorFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionDoctorSchemaValues) => void
}) {
  const [photos, setPhotos] = useState<File[] | null>(null)
  const [status, setStatus] = useState<SubmissionActiveStatus>("active")
  const [visitSchedule, setVisitSchedule] =
    useState<SubmissionVisitSchedule>("fulltime")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) {
      setPhotos(null)
      setStatus("active")
      setVisitSchedule("fulltime")
      setSubmitting(false)
    }
  }, [open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Create doctor"
      description="Contractor must enter the doctor details before this record is added."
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
          <Button form="submission-doctor-form" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save doctor"}
          </Button>
        </>
      }
    >
      <form
        id="submission-doctor-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)
          try {
            const formData = new FormData(event.currentTarget)
            onSubmit({
              name: String(formData.get("name") ?? ""),
              mobileNumber: String(formData.get("mobileNumber") ?? ""),
              qualification: String(formData.get("qualification") ?? ""),
              specialization: String(formData.get("specialization") ?? "") || undefined,
              registrationNumber: String(formData.get("registrationNumber") ?? ""),
              visitSchedule,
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
          <Field label="Doctor name">
            <Input name="name" placeholder="Dr. Rajesh Kumar" required />
          </Field>
          <Field label="Mobile number">
            <Input name="mobileNumber" placeholder="+91 98765 43210" required />
          </Field>
          <Field label="Qualification">
            <Input name="qualification" placeholder="MBBS" required />
          </Field>
          <Field label="Specialization">
            <Input name="specialization" placeholder="General Medicine" />
          </Field>
          <Field label="Registration number">
            <Input name="registrationNumber" placeholder="MCI-123456" required />
          </Field>
          <Field label="Visit schedule">
            <select
              value={visitSchedule}
              onChange={(event) =>
                setVisitSchedule(event.target.value as SubmissionVisitSchedule)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="fulltime">Full Time</option>
              <option value="parttime">Part Time</option>
              <option value="on-call">On Call</option>
            </select>
          </Field>
          <Field label="Status">
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as SubmissionActiveStatus)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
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
