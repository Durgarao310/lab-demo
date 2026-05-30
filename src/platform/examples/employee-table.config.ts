import { PencilIcon, Trash2Icon } from "lucide-react"
import { defineTableConfig } from "@/platform/table/types"

export type Employee = {
  id: string
  name: string
  email: string
  role: string
  department: string
  status: "active" | "inactive" | "pending"
  startDate: string
  salary: number
}

export const employeeTableConfig = defineTableConfig<Employee>({
  id: "employees-table",
  mode: "client",
  enableRowSelection: true,
  enableGlobalSearch: true,
  enableColumnVisibility: true,
  pageSize: 10,
  getRowId: (row) => row.id,
  emptyTitle: "No employees found",
  emptyDescription: "Adjust filters or add a new employee.",
  columns: [
    {
      id: "name",
      accessorKey: "name",
      header: "Name",
      cell: "text",
      sortable: true,
      searchable: true,
    },
    {
      id: "email",
      accessorKey: "email",
      header: "Email",
      cell: "text",
      sortable: true,
    },
    {
      id: "role",
      accessorKey: "role",
      header: "Role",
      cell: "badge",
      badgeVariant: () => "secondary",
    },
    {
      id: "department",
      accessorKey: "department",
      header: "Department",
      cell: "text",
    },
    {
      id: "status",
      accessorKey: "status",
      header: "Status",
      cell: "badge",
      badgeVariant: (value) => {
        if (value === "active") return "default"
        if (value === "inactive") return "destructive"
        return "outline"
      },
    },
    {
      id: "startDate",
      accessorKey: "startDate",
      header: "Start date",
      cell: "date",
      sortable: true,
    },
    {
      id: "salary",
      accessorKey: "salary",
      header: "Salary",
      cell: "number",
      sortable: true,
    },
    {
      id: "actions",
      header: "Actions",
      cell: "actions",
      enableHiding: false,
      sortable: false,
    },
  ],
  rowActions: [
    {
      id: "edit",
      label: "Edit",
      icon: PencilIcon,
      onClick: (row) => {
        console.info("Edit employee", row.id)
      },
    },
    {
      id: "delete",
      label: "Delete",
      icon: Trash2Icon,
      variant: "destructive",
      hidden: (row) => row.status === "active",
      onClick: (row) => {
        console.info("Delete employee", row.id)
      },
    },
  ],
  bulkActions: [
    {
      id: "export",
      label: "Export selected",
      onClick: (rows) => {
        console.info("Export", rows.length)
      },
    },
  ],
})

export const mockEmployees: Employee[] = [
  {
    id: "1",
    name: "Jane Authority",
    email: "jane@lbc.gov",
    role: "Authority",
    department: "Compliance",
    status: "active",
    startDate: "2024-01-15",
    salary: 98000,
  },
  {
    id: "2",
    name: "John Contractor",
    email: "john@contractor.com",
    role: "Contractor",
    department: "Operations",
    status: "pending",
    startDate: "2025-03-01",
    salary: 72000,
  },
  {
    id: "3",
    name: "Priya PMC",
    email: "priya@pmc.com",
    role: "PMC",
    department: "Engineering",
    status: "inactive",
    startDate: "2023-08-20",
    salary: 86000,
  },
]
