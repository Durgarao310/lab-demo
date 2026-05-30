import { useMemo, useState } from "react"
import { toast } from "sonner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FilterBuilder } from "@/platform/filter/filter-builder"
import { FormBuilder } from "@/platform/form/form-builder"
import { DataTable } from "@/platform/table/data-table"
import { employeeFiltersConfig } from "@/platform/examples/employee-filters.config"
import {
  employeeTableConfig,
  mockEmployees,
  type Employee,
} from "@/platform/examples/employee-table.config"
import { userFormConfig, type UserFormValues } from "@/platform/examples/user-form.config"

export function PlatformDemoPage() {
  const [filterValues, setFilterValues] = useState<Record<string, unknown>>({})

  const tableConfig = useMemo(
    () => ({
      ...employeeTableConfig,
      data: mockEmployees.filter((employee) => {
        const search = String(filterValues.search ?? "").toLowerCase()
        const role = String(filterValues.role ?? "")
        const status = String(filterValues.status ?? "")

        const matchesSearch =
          !search ||
          employee.name.toLowerCase().includes(search) ||
          employee.email.toLowerCase().includes(search)
        const matchesRole =
          !role || employee.role.toLowerCase() === role.toLowerCase()
        const matchesStatus = !status || employee.status === status

        return matchesSearch && matchesRole && matchesStatus
      }) satisfies Employee[],
    }),
    [filterValues],
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">UI Platform</h1>
        <p className="text-sm text-muted-foreground">
          Configuration-driven forms, filters, and tables — no hand-written field JSX in feature pages.
        </p>
      </div>

      <Tabs defaultValue="crud">
        <TabsList>
          <TabsTrigger value="crud">CRUD module</TabsTrigger>
          <TabsTrigger value="form">Form only</TabsTrigger>
        </TabsList>

        <TabsContent value="crud" className="flex flex-col gap-6 pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Filters</CardTitle>
              <CardDescription>
                <code>FilterBuilder</code> driven by{" "}
                <code>employeeFiltersConfig</code>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FilterBuilder
                config={{
                  ...employeeFiltersConfig,
                  onChange: setFilterValues,
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Employees</CardTitle>
              <CardDescription>
                <code>DataTable</code> driven by <code>employeeTableConfig</code>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable config={tableConfig} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="form" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>User form</CardTitle>
              <CardDescription>
                <code>FormBuilder</code> driven by <code>userFormConfig</code>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormBuilder
                config={{
                  ...userFormConfig,
                  onSubmit: async (values: UserFormValues) => {
                    toast.success(`Saved ${values.firstName} ${values.lastName}`)
                  },
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
