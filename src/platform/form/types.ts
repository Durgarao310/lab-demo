import type { DefaultValues, FieldPath, FieldValues } from "react-hook-form"
import type { ZodType } from "zod"
import type {
  AsyncOption,
  Condition,
  OptionLoader,
  PlatformMode,
  ServerValidationErrors,
} from "@/platform/shared/types/common"

export type FieldType =
  | "input"
  | "password"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "date"
  | "multiSelect"
  | "fileUpload"
  | "geoMapPicker"
  | "borderMapPicker"
  | "landmarkMapPicker"
  | "landmarksList"
  | "bordersList"

export type BaseFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = {
  name: TName
  label?: string
  description?: string
  labelLink?: {
    text: string
    href: string
  }
  required?: boolean
  placeholder?: string
  className?: string
  visible?: Condition<TValues>
  hidden?: Condition<TValues>
  disabled?: Condition<TValues>
  readonly?: Condition<TValues>
  clearOnHide?: boolean
}

export type InputFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "input"
  inputType?: string
  autoComplete?: string
}

export type PasswordFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "password"
  autoComplete?: string
  showToggle?: boolean
}

export type TextareaFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "textarea"
  rows?: number
}

export type SelectFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "select"
  options?: AsyncOption[]
  loadOptions?: OptionLoader
}

export type CheckboxFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "checkbox"
}

export type RadioFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "radio"
  options: AsyncOption[]
}

export type DateFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "date"
}

export type MultiSelectFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "multiSelect"
  options?: AsyncOption[]
  loadOptions?: OptionLoader
}

export type FileUploadFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "fileUpload"
  accept?: string
  multiple?: boolean
}

export type GeoMapPickerFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "geoMapPicker"
}

export type BorderMapPickerFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "borderMapPicker"
  campLocationField?: FieldPath<TValues>
}

export type LandmarkMapPickerFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "landmarkMapPicker"
  campLocationField?: FieldPath<TValues>
}

export type LandmarksListFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "landmarksList"
}

export type BordersListFieldConfig<
  TValues extends FieldValues,
  TName extends FieldPath<TValues> = FieldPath<TValues>,
> = BaseFieldConfig<TValues, TName> & {
  type: "bordersList"
}

export type FieldConfig<TValues extends FieldValues> =
  | InputFieldConfig<TValues>
  | PasswordFieldConfig<TValues>
  | TextareaFieldConfig<TValues>
  | SelectFieldConfig<TValues>
  | CheckboxFieldConfig<TValues>
  | RadioFieldConfig<TValues>
  | DateFieldConfig<TValues>
  | MultiSelectFieldConfig<TValues>
  | FileUploadFieldConfig<TValues>
  | GeoMapPickerFieldConfig<TValues>
  | BorderMapPickerFieldConfig<TValues>
  | LandmarkMapPickerFieldConfig<TValues>
  | LandmarksListFieldConfig<TValues>
  | BordersListFieldConfig<TValues>

export type FormSectionConfig<TValues extends FieldValues> = {
  id: string
  title?: string
  description?: string
  visible?: Condition<TValues>
  columns?: 1 | 2 | 3
  fields: FieldConfig<TValues>[]
}

export type FormDraftConfig<TValues extends FieldValues> = {
  enabled?: boolean
  storageKey?: string
  debounceMs?: number
  onSave?: (values: Partial<TValues>) => void | Promise<void>
}

export type FormConfig<TValues extends FieldValues> = {
  id: string
  schema: ZodType<TValues>
  defaultValues?: DefaultValues<TValues>
  mode?: PlatformMode
  sections: FormSectionConfig<TValues>[]
  submitLabel?: string
  submittingLabel?: string
  submitClassName?: string
  actionsClassName?: string
  draft?: FormDraftConfig<TValues>
  serverErrors?: ServerValidationErrors
  onSubmit?: (values: TValues) => void | Promise<void>
  onCancel?: () => void
  hideActions?: boolean
}

export type FieldControllerContext<TValues extends FieldValues> = {
  config: FieldConfig<TValues>
  mode: PlatformMode
  isReadonly: boolean
  isDisabled: boolean
}

export type FieldControllerProps<TValues extends FieldValues> =
  FieldControllerContext<TValues> & {
    name: FieldPath<TValues>
  }

export function defineFormConfig<TValues extends FieldValues>(
  config: FormConfig<TValues>,
): FormConfig<TValues> {
  return config
}
