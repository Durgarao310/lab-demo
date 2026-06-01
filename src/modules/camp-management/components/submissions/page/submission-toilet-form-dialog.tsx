import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type {
  SubmissionFacilityStatus,
  SubmissionToiletType,
} from "@/modules/camp-management/types/submission-sanitation"
import type { AreaDimensions } from "@/types/shared"

export type SubmissionToiletSchemaValues = {
  area: AreaDimensions
  code: string
  images: string[]
  remark?: string
  status: SubmissionFacilityStatus
  type: SubmissionToiletType
}

export function SubmissionToiletFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initialValues,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionToiletSchemaValues) => void
  initialValues?: SubmissionToiletSchemaValues | null
}) {
  const [photos, setPhotos] = useState<File[] | null>(null)
  const [status, setStatus] = useState<SubmissionFacilityStatus>("active")
  const [type, setType] = useState<SubmissionToiletType>("indian")
  const [submitting, setSubmitting] = useState(false)
  const isEditing = Boolean(initialValues)

  useEffect(() => {
    if (open) {
      setPhotos(null)
      setStatus(initialValues?.status ?? "active")
      setType(initialValues?.type ?? "indian")
      setSubmitting(false)
      return
    }

    setPhotos(null)
    setStatus("active")
    setType("indian")
    setSubmitting(false)
  }, [initialValues, open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={isEditing ? "Edit toilet" : "Create toilet"}
      description={
        isEditing
          ? "Contractor can update the draft toilet details before submission."
          : "Contractor must enter the toilet details before this record is added."
      }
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
          <Button form="submission-toilet-form" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : isEditing ? "Update toilet" : "Save toilet"}
          </Button>
        </>
      }
    >
      <form
        id="submission-toilet-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)

          try {
            const formData = new FormData(event.currentTarget)

            onSubmit({
              code: String(formData.get("code") ?? ""),
              type,
              status,
              images: photos?.length
                ? await Promise.all(photos.map(readFileAsDataUrl))
                : (initialValues?.images ?? []),
              remark: String(formData.get("remark") ?? "") || undefined,
              area: {
                totalAreaSqFt:
                  Number(formData.get("totalAreaSqFt") ?? 0) || undefined,
                length: Number(formData.get("length") ?? 0) || undefined,
                width: Number(formData.get("width") ?? 0) || undefined,
                unit:
                  (String(formData.get("unit") ?? "sqft") as AreaDimensions["unit"]) ||
                  "sqft",
              },
            })
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Toilet code">
            <Input name="code" placeholder="T-001" defaultValue={initialValues?.code} required />
          </Field>
          <Field label="Toilet type">
            <select
              value={type}
              onChange={(event) =>
                setType(event.target.value as SubmissionToiletType)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="indian">Indian</option>
              <option value="western">Western</option>
            </select>
          </Field>
          <Field label="Total area (sq ft)">
            <Input name="totalAreaSqFt" type="number" min="0" defaultValue={initialValues?.area.totalAreaSqFt} required />
          </Field>
          <Field label="Status">
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as SubmissionFacilityStatus)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="under_construction">Under Construction</option>
            </select>
          </Field>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Field label="Length">
            <Input name="length" type="number" min="0" defaultValue={initialValues?.area.length} required />
          </Field>
          <Field label="Width">
            <Input name="width" type="number" min="0" defaultValue={initialValues?.area.width} required />
          </Field>
          <Field label="Unit">
            <select
              name="unit"
              defaultValue={initialValues?.area.unit ?? "sqft"}
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="sqft">sqft</option>
              <option value="sqm">sqm</option>
              <option value="acre">acre</option>
              <option value="hectare">hectare</option>
            </select>
          </Field>
        </div>

        <Field label="Upload images">
          <FileUploadPreview photos={photos} setPhotos={setPhotos} />
        </Field>

        <Field label="Remark">
          <Textarea name="remark" placeholder="Add contractor notes for this toilet" defaultValue={initialValues?.remark} />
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
      {photos && photos.length > 0 ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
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

function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}
