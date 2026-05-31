import { z } from "zod"
import { PROJECT_STATUSES } from "@/types/project"
import { defineFormConfig } from "@/platform/form/types"

export const projectFormSchema = z.object({
  name: z.string().min(1, "Project name is required"),
  code: z.string().min(1, "Project code is required"),
  description: z.string().optional(),
  zone: z.string().optional(),
  status: z.enum(PROJECT_STATUSES, { message: "Status is required" }),
})

export type ProjectFormValues = z.infer<typeof projectFormSchema>

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Planning", value: "planning" },
]

export const projectFormConfig = defineFormConfig<ProjectFormValues>({
  id: "project-form",
  schema: projectFormSchema,
  submitLabel: "Save",
  submittingLabel: "Saving...",
  defaultValues: {
    name: "",
    code: "",
    description: "",
    zone: "",
    status: "planning",
  },
  sections: [
    {
      id: "identity",
      title: "Project details",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "name",
          label: "Project name",
          required: true,
          placeholder: "Amaravati Ring Road",
          className: "md:col-span-2",
        },
        {
          type: "input",
          name: "code",
          label: "Project code",
          required: true,
          placeholder: "PRJ-ARR-001",
        },
        {
          type: "select",
          name: "status",
          label: "Status",
          required: true,
          options: statusOptions,
        },
        {
          type: "input",
          name: "zone",
          label: "Zone",
          placeholder: "Zone A",
        },
        {
          type: "textarea",
          name: "description",
          label: "Description",
          placeholder: "Brief project description",
          className: "md:col-span-2",
          rows: 3,
        },
      ],
    },
  ],
})
