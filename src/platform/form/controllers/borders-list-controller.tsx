import { memo } from "react"
import { Controller, useFieldArray, useFormContext } from "react-hook-form"
import type { FieldPath, FieldValues } from "react-hook-form"
import { PlusIcon, Trash2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormFieldWrapper } from "@/platform/primitives/form-field"
import { FormInput } from "@/platform/primitives/form-input"
import { FormSelect } from "@/platform/primitives/form-select"
import type { BorderDirection } from "@/types/shared"
import type { FieldControllerProps, BordersListFieldConfig } from "../types"
import { getListFieldError } from "../utils/get-list-field-error"

const DIRECTION_OPTIONS: { label: string; value: BorderDirection }[] = [
  { label: "North", value: "north" },
  { label: "South", value: "south" },
  { label: "East", value: "east" },
  { label: "West", value: "west" },
]

export type BorderListItem = {
  direction: BorderDirection
  description: string
}

export const BordersListController = memo(function BordersListController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: BordersListFieldConfig<TValues> }) {
  const { name, config, isDisabled, isReadonly } = props
  const { control, formState } = useFormContext<TValues>()
  const { fields, append, remove } = useFieldArray({
    control,
    name: name as never,
  })

  const disabled = isDisabled || isReadonly
  const listError = getListFieldError(formState.errors, String(name))

  return (
    <FormFieldWrapper
      id={`field-${String(name)}`}
      label={config.label}
      description={config.description}
      required={config.required}
      error={listError}
      className={config.className}
    >
      <div className="space-y-3">
        {fields.length === 0 ? (
          <p className="text-sm text-muted-foreground">No borders added yet.</p>
        ) : null}

        {fields.map((field, index) => (
          <div
            key={field.id}
            className="space-y-3 rounded-lg border bg-muted/20 p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium">Border {index + 1}</p>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={disabled}
                aria-label={`Remove border ${index + 1}`}
                onClick={() => remove(index)}
              >
                <Trash2Icon />
              </Button>
            </div>

            <BorderItemFields
              namePrefix={`${String(name)}.${index}` as FieldPath<TValues>}
              disabled={disabled}
            />
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() =>
            append({ direction: "north", description: "" } as never)
          }
        >
          <PlusIcon />
          Add border
        </Button>
      </div>
    </FormFieldWrapper>
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: BordersListFieldConfig<TValues> },
) => React.ReactElement

type BorderItemFieldsProps<TValues extends FieldValues> = {
  namePrefix: FieldPath<TValues>
  disabled: boolean
}

function BorderItemFields<TValues extends FieldValues>({
  namePrefix,
  disabled,
}: BorderItemFieldsProps<TValues>) {
  const { control, register } = useFormContext<TValues>()
  const directionField = `${String(namePrefix)}.direction` as FieldPath<TValues>
  const descriptionField = `${String(namePrefix)}.description` as FieldPath<TValues>

  return (
    <div className="grid grid-cols-[minmax(7rem,1fr)_minmax(0,2fr)] items-center gap-x-3 gap-y-1.5">
      <label
        className="text-sm font-medium"
        htmlFor={String(directionField)}
      >
        Direction
      </label>
      <label
        className="text-sm font-medium"
        htmlFor={String(descriptionField)}
      >
        Description
      </label>
      <Controller
        name={directionField}
        control={control}
        render={({ field }) => (
          <FormSelect
            id={String(directionField)}
            value={typeof field.value === "string" ? field.value : ""}
            options={DIRECTION_OPTIONS}
            disabled={disabled}
            placeholder="Select direction"
            className="w-full"
            onValueChange={field.onChange}
          />
        )}
      />
      <FormInput
        id={String(descriptionField)}
        placeholder="NH-16 service road"
        disabled={disabled}
        className="w-full"
        {...register(descriptionField)}
      />
    </div>
  )
}
