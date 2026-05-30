import { defineFilterConfig } from "@/platform/filter/types"

export type EmployeeFilters = {
  search: string
  role: string
  departments: string[]
  status: string
  hiredOn: Date | undefined
  hiredRange: { from?: Date; to?: Date }
}

export const employeeFiltersConfig = defineFilterConfig<EmployeeFilters>({
  id: "employee-filters",
  columns: 4,
  defaultValues: {
    search: "",
    role: "",
    departments: [],
    status: "",
    hiredOn: undefined,
    hiredRange: {},
  },
  filters: [
    {
      type: "text",
      name: "search",
      label: "Search",
      placeholder: "Name or email",
    },
    {
      type: "select",
      name: "role",
      label: "Role",
      options: [
        { label: "All roles", value: "" },
        { label: "Authority", value: "authority" },
        { label: "Contractor", value: "contractor" },
        { label: "PMC", value: "pmc" },
        { label: "PGMC", value: "pgmc" },
      ],
    },
    {
      type: "multiSelect",
      name: "departments",
      label: "Departments",
      options: [
        { label: "Engineering", value: "engineering" },
        { label: "Operations", value: "operations" },
        { label: "Compliance", value: "compliance" },
      ],
    },
    {
      type: "select",
      name: "status",
      label: "Status",
      options: [
        { label: "All statuses", value: "" },
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
        { label: "Pending", value: "pending" },
      ],
    },
    {
      type: "date",
      name: "hiredOn",
      label: "Hired on",
    },
    {
      type: "dateRange",
      name: "hiredRange",
      label: "Hired between",
      className: "md:col-span-2",
    },
  ],
})
