import { memo } from "react"
import { Link } from "react-router"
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
  labelLink?: {
    text: string
    href: string
  }
  error?: string
  required?: boolean
  className?: string
  children: React.ReactNode
}

export const FormFieldWrapper = memo(function FormFieldWrapper({
  id,
  label,
  description,
  labelLink,
  error,
  required,
  className,
  children,
}: FormFieldWrapperProps) {
  return (
    <Field className={cn(className)} data-invalid={!!error}>
      {label ? (
        <div className="flex items-center">
          <FieldLabel htmlFor={id}>
            {label}
            {required ? <span className="text-destructive"> *</span> : null}
          </FieldLabel>
          {labelLink ? (
            <Link
              to={labelLink.href}
              className="ml-auto text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              {labelLink.text}
            </Link>
          ) : null}
        </div>
      ) : null}
      {children}
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      {error ? <FieldError>{error}</FieldError> : null}
    </Field>
  )
})
