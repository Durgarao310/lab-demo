import { type ReactNode, useEffect, useState } from "react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import {
  SUBMISSION_ROOM_AMENITY_FIELDS,
  type SubmissionRoomAmenityKey,
} from "@/modules/camp-management/types/submission-room-amenities"

type AmenityValue = {
  available: boolean
  images: string[]
  remark: string
  type?: string
}

export type SubmissionRoomAmenitiesSchemaValues = Record<
  SubmissionRoomAmenityKey,
  AmenityValue
>

const TYPE_FIELD_KEYS = new Set<SubmissionRoomAmenityKey>([
  "light",
  "ceiling",
  "floor",
])

function createEmptyPhotoState() {
  return Object.fromEntries(
    SUBMISSION_ROOM_AMENITY_FIELDS.map(({ key }) => [key, null]),
  ) as Record<SubmissionRoomAmenityKey, File[] | null>
}

function createEmptyAvailabilityState() {
  return Object.fromEntries(
    SUBMISSION_ROOM_AMENITY_FIELDS.map(({ key }) => [key, false]),
  ) as Record<SubmissionRoomAmenityKey, boolean>
}

function createEmptyTypeState() {
  return {
    light: "",
    ceiling: "",
    floor: "",
  } as Record<"light" | "ceiling" | "floor", string>
}

export function SubmissionRoomAmenitiesFormDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: SubmissionRoomAmenitiesSchemaValues) => void
}) {
  const [photos, setPhotos] = useState(createEmptyPhotoState)
  const [availability, setAvailability] = useState(createEmptyAvailabilityState)
  const [types, setTypes] = useState(createEmptyTypeState)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) {
      setPhotos(createEmptyPhotoState())
      setAvailability(createEmptyAvailabilityState())
      setTypes(createEmptyTypeState())
      setSubmitting(false)
    }
  }, [open])

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Submit room amenities"
      description="Contractor must enter the room amenities before this record is added."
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
            form="submission-room-amenities-form"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save amenities"}
          </Button>
        </>
      }
    >
      <form
        id="submission-room-amenities-form"
        className="space-y-4"
        onSubmit={async (event) => {
          event.preventDefault()
          setSubmitting(true)
          try {
            const formData = new FormData(event.currentTarget)
            const entries = await Promise.all(
              SUBMISSION_ROOM_AMENITY_FIELDS.map(async ({ key }) => [
                key,
                {
                  available: availability[key],
                  remark: String(formData.get(`${key}-remark`) ?? ""),
                  images: await Promise.all((photos[key] ?? []).map(readFileAsDataUrl)),
                  ...(TYPE_FIELD_KEYS.has(key)
                    ? {
                        type: types[key as keyof typeof types],
                      }
                    : {}),
                },
              ]),
            )

            onSubmit(
              Object.fromEntries(entries) as SubmissionRoomAmenitiesSchemaValues,
            )
          } finally {
            setSubmitting(false)
          }
        }}
      >
        <div className="grid gap-4">
          {SUBMISSION_ROOM_AMENITY_FIELDS.map(({ key, label }) => (
            <AmenityFields
              key={key}
              amenityKey={key}
              label={label}
              available={availability[key]}
              onAvailableChange={(nextAvailable) =>
                setAvailability((current) => ({
                  ...current,
                  [key]: nextAvailable,
                }))
              }
              typeValue={
                TYPE_FIELD_KEYS.has(key)
                  ? types[key as keyof typeof types]
                  : undefined
              }
              onTypeChange={
                TYPE_FIELD_KEYS.has(key)
                  ? (nextType) =>
                      setTypes((current) => ({
                        ...current,
                        [key]: nextType,
                      }))
                  : undefined
              }
              photos={photos[key]}
              setPhotos={(nextPhotos) =>
                setPhotos((current) => ({
                  ...current,
                  [key]: nextPhotos,
                }))
              }
            />
          ))}
        </div>
      </form>
    </AppDialog>
  )
}

function AmenityFields({
  amenityKey,
  label,
  available,
  onAvailableChange,
  typeValue,
  onTypeChange,
  photos,
  setPhotos,
}: {
  amenityKey: SubmissionRoomAmenityKey
  label: string
  available: boolean
  onAvailableChange: (available: boolean) => void
  typeValue?: string
  onTypeChange?: (type: string) => void
  photos: File[] | null
  setPhotos: (photos: File[] | null) => void
}) {
  return (
    <div className="space-y-3 rounded-lg border p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">{label}</p>
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={available}
            onChange={(event) => onAvailableChange(event.target.checked)}
          />
          Available
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {onTypeChange ? (
          <Field label="Type">
            <Input
              value={typeValue}
              onChange={(event) => onTypeChange(event.target.value)}
              placeholder={`${label} type`}
            />
          </Field>
        ) : null}
        <Field label="Remark">
          <Textarea
            name={`${amenityKey}-remark`}
            placeholder={`Add ${label.toLowerCase()} notes`}
          />
        </Field>
      </div>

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
