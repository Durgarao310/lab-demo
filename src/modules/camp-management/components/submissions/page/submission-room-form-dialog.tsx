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
import type { SubmissionBlockRow } from "@/modules/camp-management/types/submission-blocks"
import type { SubmissionRoomStatus } from "@/modules/camp-management/types/submission-rooms"
import type { AreaDimensions } from "@/types/shared"

export type SubmissionRoomSchemaValues = {
  area: AreaDimensions
  blockId: string
  code: string
  name?: string
  status: SubmissionRoomStatus
  wallType: string
}

export type SubmissionRoomFormDialogProps = {
  blocks: Pick<SubmissionBlockRow, "id" | "name">[]
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionRoomSchemaValues) => void
  open: boolean
  initialValues?: SubmissionRoomSchemaValues | null
}

export function SubmissionRoomFormDialog({
  blocks,
  onOpenChange,
  onSubmit,
  open,
  initialValues,
}: SubmissionRoomFormDialogProps) {
  const [blockId, setBlockId] = useState("")
  const [status, setStatus] = useState<SubmissionRoomStatus>("active")
  const [submitting, setSubmitting] = useState(false)
  const isEditing = Boolean(initialValues)

  useEffect(() => {
    if (open) {
      setBlockId(initialValues?.blockId ?? blocks[0]?.id ?? "")
      setStatus(initialValues?.status ?? "active")
      setSubmitting(false)
      return
    }

    setBlockId("")
    setStatus("active")
    setSubmitting(false)
  }, [blocks, initialValues, open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={isEditing ? "Edit room" : "Create room"}
      description={
        isEditing
          ? "Contractor can update the draft room details before submission."
          : "Contractor must enter the room details before this record is added."
      }
      size="2xl"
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
            form="submission-room-form"
            type="submit"
            disabled={submitting || blocks.length === 0 || !blockId}
          >
            {submitting ? "Saving..." : isEditing ? "Update room" : "Save room"}
          </Button>
        </>
      }
    >
      <form
        id="submission-room-form"
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitting(true)

          try {
            const formData = new FormData(event.currentTarget)

            onSubmit({
              blockId,
              code: String(formData.get("code") ?? ""),
              name: String(formData.get("name") ?? "") || undefined,
              status,
              wallType: String(formData.get("wallType") ?? ""),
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
          <Field label="Room code">
            <Input name="code" placeholder="A-001" defaultValue={initialValues?.code} required />
          </Field>
          <Field label="Room name">
            <Input name="name" placeholder="Room A-001 (optional)" defaultValue={initialValues?.name} />
          </Field>
          <Field label="Wall type">
            <Input name="wallType" placeholder="Pre-fabricated Panel" defaultValue={initialValues?.wallType} required />
          </Field>
          <Field label="Total area (sq ft)">
            <Input name="totalAreaSqFt" type="number" min="0" defaultValue={initialValues?.area.totalAreaSqFt} required />
          </Field>
          <Field label="Status">
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as SubmissionRoomStatus)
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
      </form>
    </AppDialog>
  )
}

function Field({
  label,
  children,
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
