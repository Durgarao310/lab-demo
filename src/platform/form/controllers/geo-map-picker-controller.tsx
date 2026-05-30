import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { GeoPointMapPicker } from "@/components/map/geo-point-map-picker"
import type { GeoPoint } from "@/types/shared"
import type { FieldControllerProps, GeoMapPickerFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const GeoMapPickerController = memo(function GeoMapPickerController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: GeoMapPickerFieldConfig<TValues> }) {
  const { isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ value, onChange, disabled, readOnly }) => (
        <GeoPointMapPicker
          value={value as Partial<GeoPoint> | undefined}
          disabled={disabled || readOnly}
          onChange={(next) => onChange(next)}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: GeoMapPickerFieldConfig<TValues> },
) => React.ReactElement
