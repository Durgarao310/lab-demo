import { useMemo } from "react"
import { AppDialog, AppDialogActions } from "@/components/app-dialog"
import { FormBuilder } from "@/platform/form/form-builder"
import {
  addCampFormConfig,
  type AddCampFormValues,
} from "@/modules/dashboard/add-camp-form.config"

export type AddCampDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: AddCampFormValues) => void | Promise<void>
}

export function AddCampDialog({
  open,
  onOpenChange,
  onSubmit,
}: AddCampDialogProps) {
  const formConfig = useMemo(
    () => ({
      ...addCampFormConfig,
      hideActions: true,
      onSubmit: async (values: AddCampFormValues) => {
        await onSubmit(values)
        onOpenChange(false)
      },
    }),
    [onOpenChange, onSubmit],
  )

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Add camp"
      description="Register a new camp and assign it to a project and contractor."
      size="2xl"
      height="full"
      footer={
        <AppDialogActions
          cancelLabel="Cancel"
          confirmLabel="Add camp"
          confirmType="submit"
          confirmForm={addCampFormConfig.id}
          onCancel={() => onOpenChange(false)}
        />
      }
    >
      {open ? <FormBuilder key="add-camp-form" config={formConfig} /> : null}
    </AppDialog>
  )
}
