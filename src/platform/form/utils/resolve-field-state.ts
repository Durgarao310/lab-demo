import type { FieldValues } from "react-hook-form"
import type { ConditionContext, PlatformMode } from "@/platform/shared/types/common"
import { evaluateCondition } from "@/platform/shared/utils/evaluate-condition"
import type { FieldConfig } from "../types"

export type ResolvedFieldState = {
  isVisible: boolean
  isHidden: boolean
  isDisabled: boolean
  isReadonly: boolean
}

export function resolveFieldState<TValues extends FieldValues>(
  field: FieldConfig<TValues>,
  context: ConditionContext<TValues>,
  mode: PlatformMode,
): ResolvedFieldState {
  const isHidden = evaluateCondition(field.hidden, context, false)
  const isVisible =
    !isHidden && evaluateCondition(field.visible, context, true)
  const isDisabled =
    mode === "view" ||
    evaluateCondition(field.disabled, context, false) ||
    evaluateCondition(field.readonly, context, false)
  const isReadonly = mode === "view" || evaluateCondition(field.readonly, context, false)

  return {
    isVisible,
    isHidden,
    isDisabled,
    isReadonly,
  }
}
