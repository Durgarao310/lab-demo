import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"

export type SubmissionRoomMemberSchemaValues = {
  aadhaarUrl?: string
  age: string
  gender: string
  name: string
  origin: "local" | "migrated"
  skillLevel: "skilled" | "semi-skilled" | "unskilled"
}

export function SubmissionRoomMemberFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionRoomMemberSchemaValues) => void
}) {
  const [aadhaarFile, setAadhaarFile] = useState<File | null>(null)
  const [origin, setOrigin] =
    useState<SubmissionRoomMemberSchemaValues["origin"]>("local")
  const [skillLevel, setSkillLevel] =
    useState<SubmissionRoomMemberSchemaValues["skillLevel"]>("skilled")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) {
      setAadhaarFile(null)
      setOrigin("local")
      setSkillLevel("skilled")
      setSubmitting(false)
    }
  }, [open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Add room member"
      description="Contractor must enter the room member details before this record is added."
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
          <Button form="submission-room-member-form" type="submit" disabled={submitting}>
            {submitting ? "Saving..." : "Save member"}
          </Button>
        </>
      }
    >
      <form
        id="submission-room-member-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)
          try {
            const formData = new FormData(event.currentTarget)
            onSubmit({
              name: String(formData.get("name") ?? ""),
              gender: String(formData.get("gender") ?? ""),
              age: String(formData.get("age") ?? ""),
              origin,
              skillLevel,
              aadhaarUrl: aadhaarFile ? await readFileAsDataUrl(aadhaarFile) : undefined,
            })
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Member name">
            <Input name="name" placeholder="Rajesh Kumar" required />
          </Field>
          <Field label="Gender">
            <Input name="gender" placeholder="Male" required />
          </Field>
          <Field label="Age">
            <Input name="age" placeholder="32" required />
          </Field>
          <Field label="Origin">
            <select
              value={origin}
              onChange={(event) =>
                setOrigin(event.target.value as SubmissionRoomMemberSchemaValues["origin"])
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="local">Local</option>
              <option value="migrated">Migrated</option>
            </select>
          </Field>
          <Field label="Skill level">
            <select
              value={skillLevel}
              onChange={(event) =>
                setSkillLevel(
                  event.target.value as SubmissionRoomMemberSchemaValues["skillLevel"],
                )
              }
              className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="skilled">Skilled</option>
              <option value="semi-skilled">Semi-skilled</option>
              <option value="unskilled">Unskilled</option>
            </select>
          </Field>
          <Field label="Upload Aadhaar">
            <div className="space-y-3">
              <FormFileUpload
                value={aadhaarFile}
                onChange={(file) =>
                  setAadhaarFile(Array.isArray(file) ? (file[0] ?? null) : (file ?? null))
                }
                accept="image/*,application/pdf"
              />
              {aadhaarFile ? (
                <div className="rounded-lg border bg-muted/20 px-3 py-2 text-xs">
                  <p className="truncate font-medium">{aadhaarFile.name}</p>
                  <p className="text-muted-foreground">
                    {(aadhaarFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              ) : null}
            </div>
          </Field>
        </div>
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

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}
