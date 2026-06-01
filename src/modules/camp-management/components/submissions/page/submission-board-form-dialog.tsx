import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type {
  SubmissionActiveStatus,
  SubmissionBoardType,
} from "@/modules/camp-management/types/submission-boards"

export type SubmissionBoardSchemaValues = {
  images: string[]
  name: string
  remark?: string
  status: SubmissionActiveStatus
  type: SubmissionBoardType
}

export type SubmissionBoardFormDialogProps = {
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionBoardSchemaValues) => void
  open: boolean
  initialValues?: SubmissionBoardSchemaValues | null
}

export function SubmissionBoardFormDialog({
  onOpenChange,
  onSubmit,
  open,
  initialValues,
}: SubmissionBoardFormDialogProps) {
  const [photos, setPhotos] = useState<File[] | null>(null)
  const [status, setStatus] = useState<SubmissionActiveStatus>("active")
  const [type, setType] = useState<SubmissionBoardType>("sign")
  const [submitting, setSubmitting] = useState(false)
  const isEditing = Boolean(initialValues)

  useEffect(() => {
    if (open) {
      setPhotos(null)
      setStatus(initialValues?.status ?? "active")
      setType(initialValues?.type ?? "sign")
      setSubmitting(false)
      return
    }

    setPhotos(null)
    setStatus("active")
    setType("sign")
    setSubmitting(false)
  }, [initialValues, open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={isEditing ? "Edit board" : "Create board"}
      description={
        isEditing
          ? "Contractor can update the draft board details before submission."
          : "Contractor must enter the board details before this record is added."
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
          <Button form="submission-board-form" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : isEditing ? "Update board" : "Save board"}
          </Button>
        </>
      }
    >
      <form
        id="submission-board-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)

          try {
            const formData = new FormData(event.currentTarget)

            onSubmit({
              name: String(formData.get("name") ?? ""),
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
        }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Board name">
            <Input name="name" placeholder="Camp Entry Sign Board" defaultValue={initialValues?.name} required />
          </Field>
          <Field label="Board type">
            <select
              value={type}
              onChange={(event) =>
                setType(event.target.value as SubmissionBoardType)
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="sign">Sign</option>
              <option value="display">Display</option>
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
                    <p className="text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </Field>

        <Field label="Remark">
          <Textarea
            name="remark"
            placeholder="Add contractor notes for this board"
            defaultValue={initialValues?.remark}
          />
        </Field>
      </form>
    </AppDialog>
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
  children,
  label,
}: {
  children: ReactNode
  label: string
}) {
  return (
    <label className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}
