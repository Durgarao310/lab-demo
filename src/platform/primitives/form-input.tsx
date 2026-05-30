import { forwardRef, memo } from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export type FormInputProps = React.ComponentProps<typeof Input>

export const FormInput = memo(
  forwardRef<HTMLInputElement, FormInputProps>(function FormInput(
    { className, ...props },
    ref,
  ) {
    return <Input ref={ref} className={cn("w-full", className)} {...props} />
  }),
)
