import { useMemo } from "react"
import { AppDialog, AppDialogActions } from "@/components/app-dialog"
import { FormBuilder } from "@/platform/form/form-builder"
import {
  createAppUserFormConfig,
  type AppUserFormValues,
} from "@/modules/admin/config/user-form.config"
import type { AppUser } from "@/types/app-user"
import { appUserToFormValues } from "@/modules/admin/services/user-service"

export type AppUserUpsertDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  user?: AppUser | null
  organizationOptions: Array<{ label: string; value: string }>
  onSubmit: (values: AppUserFormValues) => void | Promise<void>
}

export function AppUserUpsertDialog({
  open,
  onOpenChange,
  user,
  organizationOptions,
  onSubmit,
}: AppUserUpsertDialogProps) {
  const isEdit = Boolean(user)
  const baseFormConfig = useMemo(
    () => createAppUserFormConfig(organizationOptions),
    [organizationOptions],
  )

  const formConfig = useMemo(
    () => ({
      ...baseFormConfig,
      hideActions: true,
      defaultValues: user
        ? appUserToFormValues(user)
        : baseFormConfig.defaultValues,
      onSubmit: async (values: AppUserFormValues) => {
        await onSubmit(values)
        onOpenChange(false)
      },
    }),
    [baseFormConfig, onOpenChange, onSubmit, user],
  )

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit user" : "Add user"}
      description={`${isEdit ? "Update" : "Create"} user account, role, and organization assignment.`}
      size="lg"
      footer={
        <AppDialogActions
          cancelLabel="Cancel"
          confirmLabel={isEdit ? "Save changes" : "Add user"}
          confirmType="submit"
          confirmForm={baseFormConfig.id}
          onCancel={() => onOpenChange(false)}
        />
      }
    >
      {open ? (
        <FormBuilder key={user?.id ?? "new-user"} config={formConfig} />
      ) : null}
    </AppDialog>
  )
}
