import { memo, useState } from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { FormInput } from "@/platform/primitives/form-input"
import { cn } from "@/lib/utils"

export type FormPasswordInputProps = {
  id?: string
  value?: string
  onChange?: (value: string) => void
  onBlur?: () => void
  placeholder?: string
  autoComplete?: string
  disabled?: boolean
  readOnly?: boolean
  showToggle?: boolean
  className?: string
  "aria-invalid"?: boolean
}

export const FormPasswordInput = memo(function FormPasswordInput({
  id,
  value = "",
  onChange,
  onBlur,
  placeholder,
  autoComplete = "current-password",
  disabled,
  readOnly,
  showToggle = true,
  className,
  "aria-invalid": ariaInvalid,
}: FormPasswordInputProps) {
  const [visible, setVisible] = useState(false)

  if (!showToggle) {
    return (
      <FormInput
        id={id}
        type="password"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={ariaInvalid}
        className={className}
      />
    )
  }

  return (
    <InputGroup className={cn(className)}>
      <InputGroupInput
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={ariaInvalid}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          aria-label={visible ? "Hide password" : "Show password"}
          disabled={disabled || readOnly}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
})
