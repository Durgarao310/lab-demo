import { memo } from "react"
import { useWatch } from "react-hook-form"
import type { FieldValues } from "react-hook-form"
import { LandmarkMapPicker } from "@/components/map/landmark-map-picker"
import type { GeoPoint } from "@/types/shared"
import type { FieldControllerProps, LandmarkMapPickerFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const LandmarkMapPickerController = memo(function LandmarkMapPickerController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: LandmarkMapPickerFieldConfig<TValues> }) {
  const { isDisabled, isReadonly, config } = props
  const campCenter = useWatch({
    name: (config.campLocationField ?? "location") as never,
  }) as Partial<GeoPoint> | undefined

  const resolvedCenter =
    typeof campCenter?.lat === "number" && typeof campCenter?.lng === "number"
      ? { lat: campCenter.lat, lng: campCenter.lng }
      : undefined

  return (
    <BaseFieldController
      {...props}
      renderInput={({ value, onChange, disabled, readOnly }) => (
        <LandmarkMapPicker
          value={
            value as
              | {
                  name?: string
                  description?: string
                  location?: Partial<GeoPoint>
                }
              | undefined
          }
          campCenter={resolvedCenter}
          disabled={disabled || readOnly}
          onChange={(next) => onChange(next)}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: LandmarkMapPickerFieldConfig<TValues> },
) => React.ReactElement
