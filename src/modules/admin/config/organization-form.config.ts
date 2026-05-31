import { z } from "zod"
import { ORGANIZATION_STATUSES } from "@/types/organization"
import { defineFormConfig } from "@/platform/form/types"

export const organizationFormSchema = z.object({
  name: z.string().min(1, "Organization name is required"),
  status: z.enum(ORGANIZATION_STATUSES, { message: "Status is required" }),
  contactPerson: z.object({
    name: z.string().min(1, "Contact name is required"),
    mobileNumber: z
      .string()
      .min(10, "Enter a valid mobile number")
      .max(15, "Enter a valid mobile number"),
    email: z.string().email("Enter a valid email").optional().or(z.literal("")),
    designation: z.string().optional(),
  }),
})

export type OrganizationFormValues = z.infer<typeof organizationFormSchema>

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
]

export const organizationFormConfig = defineFormConfig<OrganizationFormValues>({
  id: "organization-form",
  schema: organizationFormSchema,
  submitLabel: "Save",
  submittingLabel: "Saving...",
  defaultValues: {
    name: "",
    status: "active",
    contactPerson: {
      name: "",
      mobileNumber: "",
      email: "",
      designation: "",
    },
  },
  sections: [
    {
      id: "identity",
      title: "Organization",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "name",
          label: "Name",
          required: true,
          placeholder: "Organization name",
          className: "md:col-span-2",
        },
        {
          type: "select",
          name: "status",
          label: "Status",
          required: true,
          options: statusOptions,
        },
      ],
    },
    {
      id: "contact",
      title: "Contact person",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "contactPerson.name",
          label: "Name",
          required: true,
          placeholder: "Contact name",
        },
        {
          type: "input",
          name: "contactPerson.mobileNumber",
          label: "Mobile number",
          required: true,
          placeholder: "9876543210",
        },
        {
          type: "input",
          name: "contactPerson.email",
          label: "Email",
          inputType: "email",
          placeholder: "name@company.com",
        },
        {
          type: "input",
          name: "contactPerson.designation",
          label: "Designation",
          placeholder: "Site In-charge",
        },
      ],
    },
  ],
})
