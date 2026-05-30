import { memo, useId } from "react"
import { UploadIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type FormFileUploadProps = {
  id?: string
  value?: File | File[] | null
  onChange?: (files: File | File[] | null) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  className?: string
  "aria-invalid"?: boolean
}

function formatFileLabel(value: File | File[] | null | undefined): string {
  if (!value) {
    return "Choose file"
  }

  if (Array.isArray(value)) {
    return value.length === 1
      ? value[0].name
      : `${value.length} files selected`
  }

  return value.name
}

export const FormFileUpload = memo(function FormFileUpload({
  id: providedId,
  value,
  onChange,
  accept,
  multiple,
  disabled,
  className,
  "aria-invalid": ariaInvalid,
}: FormFileUploadProps) {
  const generatedId = useId()
  const id = providedId ?? generatedId

  return (
    <label
      htmlFor={id}
      className={cn(
        "flex h-8 w-full cursor-pointer items-center gap-2 rounded-lg border border-input bg-transparent px-2.5 text-sm transition-colors hover:bg-muted/50",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <UploadIcon className="size-4 shrink-0 text-muted-foreground" />
      <span className="truncate text-muted-foreground">
        {formatFileLabel(value)}
      </span>
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        aria-invalid={ariaInvalid}
        className="sr-only"
        onChange={(event) => {
          const files = event.target.files
          if (!files || files.length === 0) {
            onChange?.(null)
            return
          }

          onChange?.(multiple ? Array.from(files) : files[0])
        }}
      />
    </label>
  )
})
