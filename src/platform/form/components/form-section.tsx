import { memo, useMemo } from "react"
import { useFormContext, useWatch } from "react-hook-form"
import type { FieldValues } from "react-hook-form"
import type { PlatformMode } from "@/platform/shared/types/common"
import { evaluateCondition } from "@/platform/shared/utils/evaluate-condition"
import { cn } from "@/lib/utils"
import type { FormSectionConfig } from "../types"
import { FormFieldRenderer } from "./form-field-renderer"

export type FormSectionProps<TValues extends FieldValues> = {
  section: FormSectionConfig<TValues>
  mode: PlatformMode
}

const columnClassNames: Record<1 | 2 | 3, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
}

export const FormSection = memo(function FormSection<
  TValues extends FieldValues,
>({ section, mode }: FormSectionProps<TValues>) {
  const { control } = useFormContext<TValues>()
  const values = useWatch({ control }) as TValues

  const isVisible = useMemo(
    () =>
      evaluateCondition(
        section.visible,
        { values: values ?? ({} as TValues), mode },
        true,
      ),
    [section.visible, values, mode],
  )

  if (!isVisible) {
    return null
  }

  const columns = section.columns ?? 1

  return (
    <section className="flex flex-col gap-4">
      {section.title || section.description ? (
        <header className="space-y-1">
          {section.title ? (
            <h3 className="text-sm font-medium">{section.title}</h3>
          ) : null}
          {section.description ? (
            <p className="text-sm text-muted-foreground">{section.description}</p>
          ) : null}
        </header>
      ) : null}

      <div className={cn("grid gap-4", columnClassNames[columns])}>
        {section.fields.map((field) => (
          <FormFieldRenderer
            key={field.name}
            field={field}
            mode={mode}
          />
        ))}
      </div>
    </section>
  )
}) as <TValues extends FieldValues>(
  props: FormSectionProps<TValues>,
) => React.ReactElement | null
