import { z } from "zod"
import { defineFormConfig } from "@/platform/form/types"

export const userFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  role: z.string().min(1, "Role is required"),
  department: z.array(z.string()).min(1, "Select at least one department"),
  bio: z.string().optional(),
  isActive: z.boolean().default(true),
  employmentType: z.enum(["full-time", "contract", "intern"]),
  startDate: z.date({ message: "Start date is required" }),
})

export type UserFormValues = z.infer<typeof userFormSchema>

const departmentOptions = [
  { label: "Engineering", value: "engineering" },
  { label: "Operations", value: "operations" },
  { label: "Compliance", value: "compliance" },
]

export const userFormConfig = defineFormConfig<UserFormValues>({
  id: "user-form",
  schema: userFormSchema,
  submitLabel: "Save user",
  draft: {
    enabled: true,
    storageKey: "platform:draft:user-form",
    debounceMs: 600,
  },
  defaultValues: {
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    department: [],
    bio: "",
    isActive: true,
    employmentType: "full-time",
  },
  sections: [
    {
      id: "identity",
      title: "Identity",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "firstName",
          label: "First name",
          required: true,
          placeholder: "Jane",
        },
        {
          type: "input",
          name: "lastName",
          label: "Last name",
          required: true,
          placeholder: "Doe",
        },
        {
          type: "input",
          name: "email",
          label: "Email",
          inputType: "email",
          required: true,
          placeholder: "jane@company.com",
          className: "md:col-span-2",
        },
      ],
    },
    {
      id: "employment",
      title: "Employment",
      columns: 2,
      fields: [
        {
          type: "select",
          name: "role",
          label: "Role",
          required: true,
          loadOptions: async () => [
            { label: "Authority", value: "authority" },
            { label: "Contractor", value: "contractor" },
            { label: "PMC", value: "pmc" },
            { label: "PGMC", value: "pgmc" },
          ],
        },
        {
          type: "radio",
          name: "employmentType",
          label: "Employment type",
          options: [
            { label: "Full-time", value: "full-time" },
            { label: "Contract", value: "contract" },
            { label: "Intern", value: "intern" },
          ],
        },
        {
          type: "multiSelect",
          name: "department",
          label: "Departments",
          options: departmentOptions,
          className: "md:col-span-2",
        },
        {
          type: "date",
          name: "startDate",
          label: "Start date",
          required: true,
        },
        {
          type: "checkbox",
          name: "isActive",
          label: "Active user",
        },
      ],
    },
    {
      id: "notes",
      title: "Notes",
      visible: ({ values }) => values.employmentType !== "intern",
      fields: [
        {
          type: "textarea",
          name: "bio",
          label: "Bio",
          placeholder: "Optional notes about this user",
          rows: 4,
        },
      ],
    },
  ],
})
