import { memo } from "react"
import { PlusIcon, Trash2Icon } from "lucide-react"
import { useFieldArray, useFormContext } from "react-hook-form"
import type { FieldPath, FieldValues } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { FormFieldWrapper } from "@/platform/primitives/form-field"
import { FormInput } from "@/platform/primitives/form-input"
import type { FieldControllerProps, LandmarksListFieldConfig } from "../types"
import { getListFieldError } from "../utils/get-list-field-error"

export type LandmarkListItem = {
  name: string
  description?: string
}

export const LandmarksListController = memo(function LandmarksListController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: LandmarksListFieldConfig<TValues> }) {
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
          <p className="text-sm text-muted-foreground">
            No landmarks added yet.
          </p>
        ) : null}

        {fields.map((field, index) => (
          <div
            key={field.id}
            className="space-y-3 rounded-lg border bg-muted/20 p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium">Landmark {index + 1}</p>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={disabled}
                aria-label={`Remove landmark ${index + 1}`}
                onClick={() => remove(index)}
              >
                <Trash2Icon />
              </Button>
            </div>

            <LandmarkItemFields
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
          onClick={() => append({ name: "", description: "" } as never)}
        >
          <PlusIcon />
          Add landmark
        </Button>
      </div>
    </FormFieldWrapper>
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: LandmarksListFieldConfig<TValues> },
) => React.ReactElement

type LandmarkItemFieldsProps<TValues extends FieldValues> = {
  namePrefix: FieldPath<TValues>
  disabled: boolean
}

function LandmarkItemFields<TValues extends FieldValues>({
  namePrefix,
  disabled,
}: LandmarkItemFieldsProps<TValues>) {
  const { register } = useFormContext<TValues>()
  const nameField = `${String(namePrefix)}.name` as FieldPath<TValues>
  const descriptionField = `${String(namePrefix)}.description` as FieldPath<TValues>

  return (
    <div className="grid grid-cols-[minmax(7rem,1fr)_minmax(0,2fr)] items-center gap-x-3 gap-y-1.5">
      <label className="text-sm font-medium" htmlFor={String(nameField)}>
        Name
      </label>
      <label className="text-sm font-medium" htmlFor={String(descriptionField)}>
        Description
      </label>
      <FormInput
        id={String(nameField)}
        placeholder="Mangalagiri Bus Stand"
        disabled={disabled}
        className="w-full"
        {...register(nameField)}
      />
      <FormInput
        id={String(descriptionField)}
        placeholder="2 km from camp entrance"
        disabled={disabled}
        className="w-full"
        {...register(descriptionField)}
      />
    </div>
  )
}
