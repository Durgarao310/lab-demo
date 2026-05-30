import { z } from "zod"
import { defineFormConfig } from "@/platform/form/types"

export const loginFormSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean(),
})

export type LoginFormValues = z.infer<typeof loginFormSchema>

export const loginFormConfig = defineFormConfig<LoginFormValues>({
  id: "login-form",
  schema: loginFormSchema,
  submitLabel: "Sign in",
  submittingLabel: "Signing in...",
  submitClassName: "w-full",
  defaultValues: {
    email: "",
    password: "",
    rememberMe: false,
  },
  sections: [
    {
      id: "credentials",
      columns: 1,
      fields: [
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
          type: "input",
          name: "password",
          label: "Password",
          inputType: "password",
          autoComplete: "current-password",
          required: true,
        },
        {
          type: "checkbox",
          name: "rememberMe",
          label: "Remember me",
        },
      ],
    },
  ],
})
