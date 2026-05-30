import { memo } from "react"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { cn } from "@/lib/utils"

export type FormFieldWrapperProps = {
  id: string
  label?: string
  description?: string
  error?: string
  required?: boolean
  className?: string
  children: React.ReactNode
}

export const FormFieldWrapper = memo(function FormFieldWrapper({
  id,
  label,
  description,
  error,
  required,
  className,
  children,
}: FormFieldWrapperProps) {
  return (
    <Field className={cn(className)} data-invalid={!!error}>
      {label ? (
        <FieldLabel htmlFor={id}>
          {label}
          {required ? <span className="text-destructive"> *</span> : null}
        </FieldLabel>
      ) : null}
      {children}
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      {error ? <FieldError>{error}</FieldError> : null}
    </Field>
  )
})
