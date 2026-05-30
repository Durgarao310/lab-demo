import { useCallback, useMemo, useState } from "react"
import { useNavigate } from "react-router"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/platform/table/data-table"
import { CONTRACTOR_NAME_BY_ID } from "@/modules/camp/data/organizations"
import { useCampContext } from "@/modules/camp/providers/camp-provider"
import { AddCampDialog } from "@/modules/dashboard/add-camp-dialog"
import type { AddCampFormValues } from "@/modules/dashboard/add-camp-form.config"
import { getMockActiveIssues } from "@/modules/dashboard/mock-camp-active-issues"
import { createCampsTableConfig } from "@/modules/camp-management/camps-table.config"
import { campDetailsPath } from "@/modules/camp-management/routes"
import { toCampListRow, type Camp } from "@/types/camp"

function toCampListRows(camps: Camp[]) {
  return camps.map((camp) =>
    toCampListRow(
      camp,
      CONTRACTOR_NAME_BY_ID,
      getMockActiveIssues(camp.id),
    ),
  )
}

export function CampsManagementView() {
  const navigate = useNavigate()
  const { camps, addCamp } = useCampContext()
  const [addCampOpen, setAddCampOpen] = useState(false)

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

  const tableConfig = useMemo(
    () => ({
      ...createCampsTableConfig({ onViewCamp: handleViewCamp }),
      data: toCampListRows(camps),
    }),
    [camps, handleViewCamp],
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

        <Button type="button" onClick={() => setAddCampOpen(true)}>
          <PlusIcon />
          Add camp
        </Button>
      </div>

      <DataTable config={tableConfig} />

      <AddCampDialog
        open={addCampOpen}
        onOpenChange={setAddCampOpen}
        onSubmit={handleAddCamp}
      />
    </div>
  )
}
