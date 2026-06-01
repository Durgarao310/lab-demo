import { useCallback, useMemo, useState } from "react"
import { useNavigate } from "react-router"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DataTableView } from "@/platform/table/data-table"
import { useDataTable } from "@/platform/table/hooks/use-data-table"
import { TableColumnVisibilityMenu } from "@/platform/table/table-column-visibility-menu"
import { toOrganizationOptions } from "@/modules/camp/data/organizations"
import { useAdminData } from "@/modules/admin/providers/admin-data-provider"
import { useCampContext } from "@/modules/camp/providers/camp-provider"
import { AddCampDialog } from "@/modules/dashboard/add-camp-dialog"
import type { AddCampFormValues } from "@/modules/dashboard/add-camp-form.config"
import { getMockActiveIssues } from "@/modules/dashboard/mock-camp-active-issues"
import { createCampsTableConfig } from "@/modules/camp-management/camps-table.config"
import { CampsGridView } from "@/modules/camp-management/components/camps-grid-view"
import {
  CampsViewToolbar,
  type CampsViewMode,
} from "@/modules/camp-management/components/camps-view-toolbar"
import { campDetailsPath } from "@/modules/camp-management/routes"
import { filterCampRows } from "@/modules/camp-management/utils/filter-camp-rows"
import { useAuth } from "@/hooks/use-auth"
import { toCampListRow } from "@/types/camp"

export function CampsManagementView() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { camps, addCamp } = useCampContext()
  const canAddCamp = user?.role !== "PMC" && user?.role !== "PGMC"
  const {
    contractors,
    pmcs,
    pgmcs,
    contractorNameById,
  } = useAdminData()
  const [addCampOpen, setAddCampOpen] = useState(false)
  const [viewMode, setViewMode] = useState<CampsViewMode>("grid")
  const [search, setSearch] = useState("")

  const handleViewCamp = useCallback(
    (campId: string) => {
      navigate(campDetailsPath(campId))
    },
    [navigate],
  )

  const handleAddCamp = useCallback(
    async (values: AddCampFormValues) => {
      addCamp(values)
    },
    [addCamp],
  )

  const allRows = useMemo(
    () =>
      camps.map((camp) =>
        toCampListRow(
          camp,
          contractorNameById,
          getMockActiveIssues(camp.id),
        ),
      ),
    [camps, contractorNameById],
  )
  const filteredRows = useMemo(
    () => filterCampRows(allRows, search),
    [allRows, search],
  )

  const tableConfig = useMemo(
    () => ({
      ...createCampsTableConfig({ onViewCamp: handleViewCamp }),
      data: filteredRows,
      enableGlobalSearch: false,
      showToolbar: false,
    }),
    [filteredRows, handleViewCamp],
  )

  const tableState = useDataTable(tableConfig)

  const organizationOptions = useMemo(
    () => ({
      contractors: toOrganizationOptions(contractors),
      pmcs: toOrganizationOptions(pmcs),
      pgmcs: toOrganizationOptions(pgmcs),
    }),
    [contractors, pmcs, pgmcs],
  )

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Camps list</h2>
          <p className="text-sm text-muted-foreground">
            View registered camps with zone, village, contractor, and compliance
            status.
          </p>
        </div>

        {canAddCamp ? (
          <Button type="button" onClick={() => setAddCampOpen(true)}>
            <PlusIcon />
            Add camp
          </Button>
        ) : null}
      </div>

      <CampsViewToolbar
        search={search}
        onSearchChange={setSearch}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        resultCount={filteredRows.length}
        columnsControl={
          viewMode === "list" ? (
            <TableColumnVisibilityMenu table={tableState.table} />
          ) : null
        }
      />

      {viewMode === "grid" ? (
        <CampsGridView rows={filteredRows} onViewCamp={handleViewCamp} />
      ) : (
        <DataTableView config={tableConfig} tableState={tableState} />
      )}

      <AddCampDialog
        open={addCampOpen}
        onOpenChange={setAddCampOpen}
        organizationOptions={organizationOptions}
        onSubmit={handleAddCamp}
      />
    </div>
  )
}
