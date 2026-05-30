export type PlatformMode = "create" | "edit" | "view"

export type AsyncOption<TValue = string> = {
  label: string
  value: TValue
  disabled?: boolean
}

export type OptionLoader<TValue = string> = (
  query?: string,
) => Promise<AsyncOption<TValue>[]>

export type ConditionContext<TValues extends Record<string, unknown>> = {
  values: TValues
  mode: PlatformMode
}

export type Condition<TValues extends Record<string, unknown>> =
  | boolean
  | ((context: ConditionContext<TValues>) => boolean)

export type ServerValidationErrors = Record<string, string | string[]>

export function defineConfig<TConfig>(config: TConfig): TConfig {
  return config
}
