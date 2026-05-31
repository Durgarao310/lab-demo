import { z } from "zod"
import {
  APP_USER_ROLES,
  APP_USER_STATUSES,
  type AppUserRole,
} from "@/types/app-user"
import type { OrganizationKind } from "@/types/organization"
import { defineFormConfig } from "@/platform/form/types"

export const appUserFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  mobileNumber: z
    .string()
    .min(10, "Enter a valid mobile number")
    .max(15, "Enter a valid mobile number"),
  role: z.enum(APP_USER_ROLES, { message: "Role is required" }),
  status: z.enum(APP_USER_STATUSES, { message: "Status is required" }),
  organizationKind: z
    .union([z.literal(""), z.enum(["contractor", "pmc", "pgmc"])])
    .optional(),
  organizationId: z.string().optional(),
})

export type AppUserFormValues = z.infer<typeof appUserFormSchema>

const roleOptions = APP_USER_ROLES.map((role) => ({
  label: role.replace(/_/g, " "),
  value: role,
}))

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Pending", value: "pending" },
]

const organizationKindOptions = [
  { label: "None", value: "" },
  { label: "Contractor", value: "contractor" },
  { label: "PMC", value: "pmc" },
  { label: "PGMC", value: "pgmc" },
]

function roleNeedsOrganization(role: AppUserRole) {
  return role === "CONTRACTOR" || role === "PMC" || role === "PGMC"
}

export function createAppUserFormConfig(
  organizationOptions: Array<{ label: string; value: string }>,
) {
  return defineFormConfig<AppUserFormValues>({
    id: "app-user-form",
    schema: appUserFormSchema,
    submitLabel: "Save",
    submittingLabel: "Saving...",
    defaultValues: {
      name: "",
      email: "",
      mobileNumber: "",
      role: "CONTRACTOR",
      status: "pending",
      organizationKind: "",
      organizationId: "",
    },
    sections: [
      {
        id: "identity",
        title: "User details",
        columns: 2,
        fields: [
          {
            type: "input",
            name: "name",
            label: "Full name",
            required: true,
            placeholder: "Jane Authority",
            className: "md:col-span-2",
          },
          {
            type: "input",
            name: "email",
            label: "Email",
            required: true,
            inputType: "email",
            placeholder: "name@example.com",
          },
          {
            type: "input",
            name: "mobileNumber",
            label: "Mobile number",
            required: true,
            placeholder: "9876543210",
          },
          {
            type: "select",
            name: "role",
            label: "Role",
            required: true,
            options: roleOptions,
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
        id: "organization",
        title: "Organization link",
        columns: 2,
        visible: (context) => roleNeedsOrganization(context.values.role),
        fields: [
          {
            type: "select",
            name: "organizationKind",
            label: "Organization type",
            options: organizationKindOptions.filter((item) => item.value !== ""),
          },
          {
            type: "select",
            name: "organizationId",
            label: "Organization",
            options: organizationOptions,
            visible: (context) => Boolean(context.values.organizationKind),
          },
        ],
      },
    ],
  })
}

export function organizationKindForRole(
  role: AppUserRole,
): OrganizationKind | undefined {
  if (role === "CONTRACTOR") return "contractor"
  if (role === "PMC") return "pmc"
  if (role === "PGMC") return "pgmc"
  return undefined
}
