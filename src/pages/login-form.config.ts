import { z } from "zod"
import { USER_ROLES } from "@/types/auth"
import { defineFormConfig } from "@/platform/form/types"

export const loginFormSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  role: z.enum(USER_ROLES, { message: "Select a role" }),
})

export type LoginFormValues = z.infer<typeof loginFormSchema>

const roleOptions = USER_ROLES.map((role) => ({
  label: role.replace(/_/g, " "),
  value: role,
}))

export const loginFormConfig = defineFormConfig<LoginFormValues>({
  id: "login-form",
  schema: loginFormSchema,
  submitLabel: "Sign in",
  submittingLabel: "Signing in...",
  submitClassName: "w-full",
  defaultValues: {
    email: "",
    password: "",
    role: "SUPER_ADMIN",
  },
  sections: [
    {
      id: "credentials",
      columns: 1,
      fields: [
        {
          type: "select",
          name: "role",
          label: "Sign in as",
          required: true,
          options: roleOptions,
        },
        {
          type: "input",
          name: "email",
          label: "Email",
          inputType: "email",
          autoComplete: "email",
          placeholder: "name@example.com",
          required: true,
        },
        {
          type: "password",
          name: "password",
          label: "Password",
          autoComplete: "current-password",
          placeholder: "Enter your password",
          required: true,
        },
      ],
    },
  ],
})
