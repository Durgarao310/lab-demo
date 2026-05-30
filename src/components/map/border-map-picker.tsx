import { memo, useCallback, useMemo, useState } from "react"
import { MapPinIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { GeoPoint } from "@/types/shared"
import {
  BORDER_DIRECTION_COLORS,
  BORDER_DIRECTION_LABELS,
  BORDER_DIRECTIONS,
  type BorderDirectionKey,
} from "./constants"
import { MapPicker } from "./map-picker"
import { formatGeoPoint } from "./reverse-geocode"

export type BorderPointsMapValue = Partial<Record<BorderDirectionKey, GeoPoint>>

export type BorderMapPickerProps = {
  value?: BorderPointsMapValue
  campCenter?: GeoPoint
  disabled?: boolean
  onChange: (value: BorderPointsMapValue) => void
}

function isCompletePoint(
  point: GeoPoint | undefined,
): point is GeoPoint {
  return (
    typeof point?.lat === "number" &&
    !Number.isNaN(point.lat) &&
    typeof point?.lng === "number" &&
    !Number.isNaN(point.lng)
  )
}

export const BorderMapPicker = memo(function BorderMapPicker({
  value,
  campCenter,
  disabled = false,
  onChange,
}: BorderMapPickerProps) {
  const [activeDirection, setActiveDirection] =
    useState<BorderDirectionKey>("north")

  const points = useMemo<BorderPointsMapValue>(() => value ?? {}, [value])

  const markers = useMemo(
    () =>
      BORDER_DIRECTIONS.flatMap((direction) => {
        const point = points[direction]
        if (!isCompletePoint(point)) {
          return []
        }

        return [
          {
            ...point,
            color: BORDER_DIRECTION_COLORS[direction],
            label: BORDER_DIRECTION_LABELS[direction],
          },
        ]
      }),
    [points],
  )

  const mapCenter = useMemo(() => {
    const activePoint = points[activeDirection]
    if (isCompletePoint(activePoint)) {
      return activePoint
    }

    const firstPicked = BORDER_DIRECTIONS.map((direction) => points[direction]).find(
      isCompletePoint,
    )
    if (firstPicked) {
      return firstPicked
    }

    return campCenter
  }, [activeDirection, campCenter, points])

  const handleMapPick = useCallback(
    (point: GeoPoint) => {
      if (disabled) {
        return
      }

      onChange({
        ...points,
        [activeDirection]: point,
      })
    },
    [activeDirection, disabled, onChange, points],
  )

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Border directions"
        className="flex flex-wrap gap-2"
      >
        {BORDER_DIRECTIONS.map((direction) => {
          const isActive = activeDirection === direction
          const isPicked = isCompletePoint(points[direction])

          return (
            <Button
              key={direction}
              type="button"
              size="sm"
              role="tab"
              aria-selected={isActive}
              disabled={disabled}
              variant={isActive ? "default" : "outline"}
              className={cn(
                isActive && "ring-2 ring-offset-2",
                isPicked && !isActive && "border-solid",
              )}
              style={
                isActive
                  ? {
                      backgroundColor: BORDER_DIRECTION_COLORS[direction],
                      borderColor: BORDER_DIRECTION_COLORS[direction],
                    }
                  : isPicked
                    ? { borderColor: BORDER_DIRECTION_COLORS[direction] }
                    : undefined
              }
              onClick={() => setActiveDirection(direction)}
            >
              {BORDER_DIRECTION_LABELS[direction]}
              {isPicked ? (
                <span className="sr-only"> (coordinate selected)</span>
              ) : null}
            </Button>
          )
        })}
      </div>

      <div
        className="flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm"
        style={{ borderColor: BORDER_DIRECTION_COLORS[activeDirection] }}
      >
        <MapPinIcon
          className="size-4 shrink-0"
          style={{ color: BORDER_DIRECTION_COLORS[activeDirection] }}
        />
        <span>
          Click the map to set the{" "}
          <span
            className="font-semibold"
            style={{ color: BORDER_DIRECTION_COLORS[activeDirection] }}
          >
            {BORDER_DIRECTION_LABELS[activeDirection]}
          </span>{" "}
          coordinate.
        </span>
      </div>

      <MapPicker
        center={mapCenter}
        markers={markers}
        disabled={disabled}
        heightClassName="h-80"
        onPick={handleMapPick}
      />

      <div className="grid gap-2 sm:grid-cols-2">
        {BORDER_DIRECTIONS.map((direction) => {
          const point = points[direction]
          const isActive = activeDirection === direction
          const picked = isCompletePoint(point)

          return (
            <div
              key={direction}
              className={cn(
                "rounded-lg border px-3 py-2 text-sm transition-colors",
                isActive && "border-2 bg-muted/30",
                !isActive && "border-border",
              )}
              style={
                isActive
                  ? { borderColor: BORDER_DIRECTION_COLORS[direction] }
                  : undefined
              }
            >
              <p
                className="font-medium"
                style={{ color: BORDER_DIRECTION_COLORS[direction] }}
              >
                {BORDER_DIRECTION_LABELS[direction]}
              </p>
              <p className="mt-1 text-muted-foreground">
                {picked ? formatGeoPoint(point) : "Not selected"}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
})
