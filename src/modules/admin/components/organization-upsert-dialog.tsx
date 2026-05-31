import { useMemo } from "react"
import { AppDialog, AppDialogActions } from "@/components/app-dialog"
import { FormBuilder } from "@/platform/form/form-builder"
import {
  organizationFormConfig,
  type OrganizationFormValues,
} from "@/modules/admin/config/organization-form.config"
import type { Organization } from "@/types/organization"
import { organizationToFormValues } from "@/modules/admin/services/organization-service"

export type OrganizationUpsertDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  organization?: Organization | null
  entityLabel: string
  onSubmit: (values: OrganizationFormValues) => void | Promise<void>
}

export function OrganizationUpsertDialog({
  open,
  onOpenChange,
  organization,
  entityLabel,
  onSubmit,
}: OrganizationUpsertDialogProps) {
  const isEdit = Boolean(organization)
  const formId = organizationFormConfig.id

  const formConfig = useMemo(
    () => ({
      ...organizationFormConfig,
      hideActions: true,
      defaultValues: organization
        ? organizationToFormValues(organization)
        : organizationFormConfig.defaultValues,
      onSubmit: async (values: OrganizationFormValues) => {
        await onSubmit(values)
        onOpenChange(false)
      },
    }),
    [onOpenChange, onSubmit, organization],
  )

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? `Edit ${entityLabel}` : `Add ${entityLabel}`}
      description={`${isEdit ? "Update" : "Register"} ${entityLabel.toLowerCase()} organization details and contact person.`}
      size="lg"
      footer={
        <AppDialogActions
          cancelLabel="Cancel"
          confirmLabel={isEdit ? "Save changes" : `Add ${entityLabel}`}
          confirmType="submit"
          confirmForm={formId}
          onCancel={() => onOpenChange(false)}
        />
      }
    >
      {open ? (
        <FormBuilder
          key={organization?.id ?? "new-organization"}
          config={formConfig}
        />
      ) : null}
    </AppDialog>
  )
}
