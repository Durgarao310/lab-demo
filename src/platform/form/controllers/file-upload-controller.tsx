import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { FormFileUpload } from "@/platform/primitives/form-file-upload"
import type { FieldControllerProps, FileUploadFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const FileUploadController = memo(function FileUploadController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: FileUploadFieldConfig<TValues> }) {
  const { config, isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, disabled, error }) => (
        <FormFileUpload
          id={id}
          value={value instanceof File || Array.isArray(value) ? value : null}
          onChange={onChange}
          accept={config.accept}
          multiple={config.multiple}
          disabled={disabled || isReadonly}
          aria-invalid={!!error}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: FileUploadFieldConfig<TValues> },
) => React.ReactElement
