import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type {
  SubmissionFencingType,
} from "@/modules/camp-management/types/submission-safety"
import type { SubmissionFacilityStatus } from "@/modules/camp-management/types/submission-sanitation"

export type SubmissionFencingSchemaValues = {
  code: string
  images: string[]
  lengthMeters: number
  remark?: string
  status: SubmissionFacilityStatus
  type: SubmissionFencingType
}

export function SubmissionFencingFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initialValues,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionFencingSchemaValues) => void
  initialValues?: SubmissionFencingSchemaValues | null
}) {
  const [photos, setPhotos] = useState<File[] | null>(null)
  const [status, setStatus] = useState<SubmissionFacilityStatus>("active")
  const [type, setType] = useState<SubmissionFencingType>("chain-link")
  const [submitting, setSubmitting] = useState(false)
  const isEditing = Boolean(initialValues)

  useEffect(() => {
    if (open) {
      setPhotos(null)
      setStatus(initialValues?.status ?? "active")
      setType(initialValues?.type ?? "chain-link")
      setSubmitting(false)
      return
    }

    setPhotos(null)
    setStatus("active")
    setType("chain-link")
    setSubmitting(false)
  }, [initialValues, open])

  return (
    <AppDialog open={open} onOpenChange={onOpenChange} title={isEditing ? "Edit fencing" : "Create fencing"} description={isEditing ? "Contractor can update the draft fencing details before submission." : "Contractor must enter the fencing details before this record is added."} size="2xl" footer={<><Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>Cancel</Button><Button form="submission-fencing-form" type="submit" disabled={submitting}>{submitting ? "Saving..." : isEditing ? "Update fencing" : "Save fencing"}</Button></>}>
      <form id="submission-fencing-form" className="space-y-4" onSubmit={async (event) => {
        event.preventDefault()
        setSubmitting(true)
        try {
          const formData = new FormData(event.currentTarget)
          onSubmit({
            code: String(formData.get("code") ?? ""),
            lengthMeters: Number(formData.get("lengthMeters") ?? 0),
            type,
            status,
            images: photos?.length
              ? await Promise.all(photos.map(readFileAsDataUrl))
              : (initialValues?.images ?? []),
            remark: String(formData.get("remark") ?? "") || undefined,
          })
        } finally {
          setSubmitting(false)
        }
      }}>
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Fencing code"><Input name="code" placeholder="FNC-001" defaultValue={initialValues?.code} required /></Field>
          <Field label="Type">
            <select value={type} onChange={(e) => setType(e.target.value as SubmissionFencingType)} className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50">
              <option value="barbed-wire">Barbed Wire</option>
              <option value="chain-link">Chain Link</option>
              <option value="wall">Wall</option>
              <option value="wooden">Wooden</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Length (m)"><Input name="lengthMeters" type="number" min="0" defaultValue={initialValues?.lengthMeters} required /></Field>
          <Field label="Status">
            <select value={status} onChange={(e) => setStatus(e.target.value as SubmissionFacilityStatus)} className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="under_construction">Under Construction</option>
            </select>
          </Field>
        </div>
        <Field label="Upload images"><FileUploadPreview photos={photos} setPhotos={setPhotos} /></Field>
        <Field label="Remark"><Textarea name="remark" placeholder="Add contractor notes" defaultValue={initialValues?.remark} /></Field>
      </form>
    </AppDialog>
  )
}

function FileUploadPreview({ photos, setPhotos }: { photos: File[] | null; setPhotos: (photos: File[] | null) => void }) {
  return (
    <div className="space-y-3">
      <FormFileUpload value={photos} onChange={(files) => setPhotos(Array.isArray(files) ? files : files ? [files] : null)} accept="image/*" multiple />
      {photos?.length ? <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">{photos.map((file) => <div key={`${file.name}-${file.size}`} className="rounded-lg border bg-muted/20 px-3 py-2 text-xs"><p className="truncate font-medium">{file.name}</p><p className="text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p></div>)}</div> : null}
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
  return <label className="space-y-1.5"><span className="text-sm font-medium">{label}</span>{children}</label>
}
