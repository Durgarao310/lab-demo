import { memo } from "react"
import { useWatch } from "react-hook-form"
import type { FieldValues } from "react-hook-form"
import {
  BorderMapPicker,
  type BorderPointsMapValue,
} from "@/components/map/border-map-picker"
import type { GeoPoint } from "@/types/shared"
import type { BorderMapPickerFieldConfig, FieldControllerProps } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const BorderMapPickerController = memo(function BorderMapPickerController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: BorderMapPickerFieldConfig<TValues> }) {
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
        <BorderMapPicker
          value={value as BorderPointsMapValue | undefined}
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
  props: FieldControllerProps<TValues> & { config: BorderMapPickerFieldConfig<TValues> },
) => React.ReactElement
