import { memo, useCallback } from "react"
import { FormInput } from "@/platform/primitives/form-input"
import type { GeoPoint } from "@/types/shared"
import { MapPicker } from "./map-picker"
import { formatGeoPoint } from "./reverse-geocode"

export type GeoPointMapPickerProps = {
  value?: Partial<GeoPoint>
  disabled?: boolean
  onChange: (value: GeoPoint) => void
}

export const GeoPointMapPicker = memo(function GeoPointMapPicker({
  value,
  disabled = false,
  onChange,
}: GeoPointMapPickerProps) {
  const point =
    typeof value?.lat === "number" && typeof value?.lng === "number"
      ? { lat: value.lat, lng: value.lng }
      : undefined

  const handleMapPick = useCallback(
    (next: GeoPoint) => {
      if (!disabled) {
        onChange(next)
      }
    },
    [disabled, onChange],
  )

  const handleLatChange = useCallback(
    (lat: number) => {
      onChange({
        lat,
        lng: point?.lng ?? 0,
      })
    },
    [onChange, point?.lng],
  )

  const handleLngChange = useCallback(
    (lng: number) => {
      onChange({
        lat: point?.lat ?? 0,
        lng,
      })
    },
    [onChange, point?.lat],
  )

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        Click the map to set the camp location coordinates.
      </p>

      <MapPicker
        center={point}
        markers={point ? [{ ...point, color: "#2563eb", label: "Camp" }] : []}
        disabled={disabled}
        onPick={handleMapPick}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <FormInput
          value={point ? String(point.lat) : ""}
          type="number"
          disabled={disabled}
          placeholder="16.5062"
          aria-label="Latitude"
          onChange={(event) => handleLatChange(Number(event.target.value))}
        />
        <FormInput
          value={point ? String(point.lng) : ""}
          type="number"
          disabled={disabled}
          placeholder="80.6480"
          aria-label="Longitude"
          onChange={(event) => handleLngChange(Number(event.target.value))}
        />
      </div>

      {point ? (
        <p className="text-xs text-muted-foreground">
          Selected: {formatGeoPoint(point)}
        </p>
      ) : null}
    </div>
  )
})
