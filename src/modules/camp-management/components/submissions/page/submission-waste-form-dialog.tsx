import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type { SubmissionActiveStatus } from "@/modules/camp-management/types/submission-waste"

type WasteBinValues = {
  count: number
  images: string[]
  remark?: string
}

export type SubmissionWasteSchemaValues = {
  blockId: string
  blue: WasteBinValues
  green: WasteBinValues
  status: SubmissionActiveStatus
  yellow: WasteBinValues
}

export function SubmissionWasteFormDialog({
  blocks,
  open,
  onOpenChange,
  onSubmit,
}: {
  blocks: Array<{ id: string; name: string }>
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionWasteSchemaValues) => void
}) {
  const [blockId, setBlockId] = useState("")
  const [status, setStatus] = useState<SubmissionActiveStatus>("active")
  const [bluePhotos, setBluePhotos] = useState<File[] | null>(null)
  const [greenPhotos, setGreenPhotos] = useState<File[] | null>(null)
  const [yellowPhotos, setYellowPhotos] = useState<File[] | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) {
      setBlockId("")
      setStatus("active")
      setBluePhotos(null)
      setGreenPhotos(null)
      setYellowPhotos(null)
      setSubmitting(false)
    } else if (blocks.length > 0 && !blockId) {
      setBlockId(blocks[0].id)
    }
  }, [blockId, blocks, open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Create waste record"
      description="Contractor must enter the waste details before this record is added."
      size="3xl"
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
          <Button
            form="submission-waste-form"
            type="submit"
            disabled={submitting || blocks.length === 0 || !blockId}
          >
            {submitting ? "Saving..." : "Save waste record"}
          </Button>
        </>
      }
    >
      <form
        id="submission-waste-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)
          try {
            const formData = new FormData(event.currentTarget)
            onSubmit({
              blockId,
              status,
              blue: {
                count: Number(formData.get("blueCount") ?? 0),
                images: await Promise.all((bluePhotos ?? []).map(readFileAsDataUrl)),
                remark: String(formData.get("blueRemark") ?? "") || undefined,
              },
              green: {
                count: Number(formData.get("greenCount") ?? 0),
                images: await Promise.all((greenPhotos ?? []).map(readFileAsDataUrl)),
                remark: String(formData.get("greenRemark") ?? "") || undefined,
              },
              yellow: {
                count: Number(formData.get("yellowCount") ?? 0),
                images: await Promise.all((yellowPhotos ?? []).map(readFileAsDataUrl)),
                remark: String(formData.get("yellowRemark") ?? "") || undefined,
              },
            })
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Block">
            <Select value={blockId} onValueChange={setBlockId} disabled={blocks.length === 0}>
              <SelectTrigger>
                <SelectValue placeholder="Select block" />
              </SelectTrigger>
              <SelectContent>
                {blocks.map((block) => (
                  <SelectItem key={block.id} value={block.id}>
                    {block.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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

        <div className="grid gap-4 xl:grid-cols-3">
          <WasteBinFields
            prefix="blue"
            title="Blue Bin"
            photos={bluePhotos}
            setPhotos={setBluePhotos}
          />
          <WasteBinFields
            prefix="green"
            title="Green Bin"
            photos={greenPhotos}
            setPhotos={setGreenPhotos}
          />
          <WasteBinFields
            prefix="yellow"
            title="Yellow Bin"
            photos={yellowPhotos}
            setPhotos={setYellowPhotos}
          />
        </div>
      </form>
    </AppDialog>
  )
}

function WasteBinFields({
  prefix,
  title,
  photos,
  setPhotos,
}: {
  prefix: "blue" | "green" | "yellow"
  title: string
  photos: File[] | null
  setPhotos: (photos: File[] | null) => void
}) {
  return (
    <div className="space-y-3 rounded-lg border p-4">
      <p className="text-sm font-semibold">{title}</p>
      <Field label="Count">
        <Input name={`${prefix}Count`} type="number" min="0" required />
      </Field>
      <Field label="Remark">
        <Textarea name={`${prefix}Remark`} placeholder={`Add ${title.toLowerCase()} notes`} />
      </Field>
      <Field label="Upload images">
        <FileUploadPreview photos={photos} setPhotos={setPhotos} />
      </Field>
    </div>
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
        <div className="grid gap-2">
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
