import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormProvider, type FieldValues, type Resolver, useForm, useWatch } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useDebounce } from "@/platform/shared/hooks/use-debounce"
import type { PlatformMode } from "@/platform/shared/types/common"
import { FormSection } from "./components/form-section"
import type { FormConfig } from "./types"

export function useFormBuilder<TValues extends FieldValues>(
  config: FormConfig<TValues>,
  mode: PlatformMode,
) {
  const form = useForm<TValues>({
    resolver: zodResolver(config.schema as never) as Resolver<TValues>,
    defaultValues: config.defaultValues,
    mode: "onBlur",
  })

  const watchedValues = useWatch({ control: form.control })
  const debouncedValues = useDebounce(
    watchedValues,
    config.draft?.debounceMs ?? 500,
  )

  useEffect(() => {
    if (!config.serverErrors) {
      return
    }

    for (const [field, message] of Object.entries(config.serverErrors)) {
      const resolvedMessage = Array.isArray(message) ? message[0] : message
      if (resolvedMessage) {
        form.setError(field as never, { type: "server", message: resolvedMessage })
      }
    }
  }, [config.serverErrors, form])

  useEffect(() => {
    if (!config.draft?.enabled) {
      return
    }

    const storageKey =
      config.draft.storageKey ?? `platform:draft:${config.id}:${mode}`

    if (config.draft.onSave) {
      void config.draft.onSave(debouncedValues as Partial<TValues>)
    } else if (typeof window !== "undefined") {
      window.localStorage.setItem(storageKey, JSON.stringify(debouncedValues))
    }
  }, [config.draft, config.id, debouncedValues, mode])

  return form
}

export type FormBuilderProps<TValues extends FieldValues> = {
  config: FormConfig<TValues>
  mode?: PlatformMode
  className?: string
}

export function FormBuilder<TValues extends FieldValues>({
  config,
  mode = config.mode ?? "create",
  className,
}: FormBuilderProps<TValues>) {
  const form = useFormBuilder(config, mode)
  const isViewMode = mode === "view"

  const handleSubmit = form.handleSubmit(async (values) => {
    await config.onSubmit?.(values)
  })

  return (
    <FormProvider {...form}>
      <form id={config.id} onSubmit={handleSubmit} noValidate>
        <div className={cn("flex flex-col gap-6", className)}>
          {config.sections.map((section) => (
            <FormSection key={section.id} section={section} mode={mode} />
          ))}
        </div>

        {!isViewMode && !config.hideActions ? (
          <div className={cn("mt-8 flex items-center gap-3", config.actionsClassName)}>
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className={config.submitClassName}
            >
              {form.formState.isSubmitting
                ? (config.submittingLabel ?? "Saving...")
                : (config.submitLabel ?? "Save")}
            </Button>
            {config.onCancel ? (
              <Button type="button" variant="outline" onClick={config.onCancel}>
                Cancel
              </Button>
            ) : null}
          </div>
        ) : null}
      </form>
    </FormProvider>
  )
}
