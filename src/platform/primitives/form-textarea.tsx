import { forwardRef, memo } from "react"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export type FormTextareaProps = React.ComponentProps<typeof Textarea>

export const FormTextarea = memo(
  forwardRef<HTMLTextAreaElement, FormTextareaProps>(function FormTextarea(
    { className, ...props },
    ref,
  ) {
    return (
      <Textarea ref={ref} className={cn("w-full", className)} {...props} />
    )
  }),
)
