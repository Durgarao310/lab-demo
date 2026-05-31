import { useMemo } from "react"
import { AppDialog, AppDialogActions } from "@/components/app-dialog"
import { FormBuilder } from "@/platform/form/form-builder"
import {
  projectFormConfig,
  type ProjectFormValues,
} from "@/modules/admin/config/project-form.config"
import type { Project } from "@/types/project"
import { projectToFormValues } from "@/modules/admin/services/project-service"

export type ProjectUpsertDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  project?: Project | null
  onSubmit: (values: ProjectFormValues) => void | Promise<void>
}

export function ProjectUpsertDialog({
  open,
  onOpenChange,
  project,
  onSubmit,
}: ProjectUpsertDialogProps) {
  const isEdit = Boolean(project)

  const formConfig = useMemo(
    () => ({
      ...projectFormConfig,
      hideActions: true,
      defaultValues: project
        ? projectToFormValues(project)
        : projectFormConfig.defaultValues,
      onSubmit: async (values: ProjectFormValues) => {
        await onSubmit(values)
        onOpenChange(false)
      },
    }),
    [onOpenChange, onSubmit, project],
  )

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit project" : "Add project"}
      description={`${isEdit ? "Update" : "Create"} project identity, zone, and status.`}
      size="lg"
      footer={
        <AppDialogActions
          cancelLabel="Cancel"
          confirmLabel={isEdit ? "Save changes" : "Add project"}
          confirmType="submit"
          confirmForm={projectFormConfig.id}
          onCancel={() => onOpenChange(false)}
        />
      }
    >
      {open ? (
        <FormBuilder key={project?.id ?? "new-project"} config={formConfig} />
      ) : null}
    </AppDialog>
  )
}
