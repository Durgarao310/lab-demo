import { memo, useCallback, useMemo } from "react"
import { FormInput } from "@/platform/primitives/form-input"
import { FormTextarea } from "@/platform/primitives/form-textarea"
import type { GeoPoint } from "@/types/shared"
import { MapPicker } from "./map-picker"
import { formatGeoPoint } from "./reverse-geocode"

export type LandmarkMapValue = {
  name?: string
  description?: string
  location?: Partial<GeoPoint>
}

export type LandmarkMapPickerProps = {
  value?: LandmarkMapValue
  campCenter?: GeoPoint
  disabled?: boolean
  onChange: (value: LandmarkMapValue) => void
}

export const LandmarkMapPicker = memo(function LandmarkMapPicker({
  value,
  campCenter,
  disabled = false,
  onChange,
}: LandmarkMapPickerProps) {
  const landmark = useMemo(
    () => ({
      name: value?.name ?? "",
      description: value?.description ?? "",
      location: value?.location ?? {},
    }),
    [value],
  )

  const locationPoint = useMemo(() => {
    const lat = landmark.location?.lat
    const lng = landmark.location?.lng
    if (typeof lat === "number" && typeof lng === "number") {
      return { lat, lng }
    }
    return undefined
  }, [landmark.location?.lat, landmark.location?.lng])

  const update = useCallback(
    (patch: Partial<LandmarkMapValue>) => {
      onChange({
        ...landmark,
        ...patch,
        location: patch.location
          ? { ...landmark.location, ...patch.location }
          : landmark.location,
      })
    },
    [landmark, onChange],
  )

  const handleMapPick = useCallback(
    (point: GeoPoint) => {
      if (!disabled) {
        update({ location: point })
      }
    },
    [disabled, update],
  )

  return (
    <div className="space-y-3">
      <FormInput
        value={landmark.name}
        onChange={(event) => update({ name: event.target.value })}
        disabled={disabled}
        placeholder="Mangalagiri Bus Stand"
        aria-label="Landmark name"
      />

      <p className="text-xs text-muted-foreground">
        Click the map to pick the landmark location.
      </p>

      <MapPicker
        center={locationPoint ?? campCenter}
        markers={
          locationPoint
            ? [{ ...locationPoint, color: "#dc2626", label: "Landmark" }]
            : []
        }
        disabled={disabled}
        onPick={handleMapPick}
      />

      {locationPoint ? (
        <p className="text-xs text-muted-foreground">
          Picked: {formatGeoPoint(locationPoint)}
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          No landmark location selected.
        </p>
      )}

      <FormTextarea
        value={landmark.description}
        onChange={(event) => update({ description: event.target.value })}
        disabled={disabled}
        rows={2}
        placeholder="Landmark description or notes"
        aria-label="Landmark description"
      />
    </div>
  )
})
