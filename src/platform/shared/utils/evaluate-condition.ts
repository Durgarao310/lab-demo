import type { Condition, ConditionContext } from "../types/common"

export function evaluateCondition<TValues extends Record<string, unknown>>(
  condition: Condition<TValues> | undefined,
  context: ConditionContext<TValues>,
  defaultValue = true,
): boolean {
  if (condition === undefined) {
    return defaultValue
  }

  if (typeof condition === "boolean") {
    return condition
  }

  return condition(context)
}
