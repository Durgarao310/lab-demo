import type { ReactNode } from "react"
import { LayoutGridIcon, ListIcon, SearchIcon } from "lucide-react"
import { FormInput } from "@/platform/primitives/form-input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type CampsViewMode = "grid" | "list"

export type CampsViewToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  viewMode: CampsViewMode
  onViewModeChange: (mode: CampsViewMode) => void
  resultCount: number
  columnsControl?: ReactNode
}

export function CampsViewToolbar({
  search,
  onSearchChange,
  viewMode,
  onViewModeChange,
  resultCount,
  columnsControl,
}: CampsViewToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full max-w-sm">
        <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <FormInput
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search camps..."
          className="pl-8"
        />
      </div>

      <div className="flex items-center gap-3">
        <p className="text-sm text-muted-foreground">
          {resultCount} camp{resultCount === 1 ? "" : "s"}
        </p>
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          value={viewMode}
          onValueChange={(value) => {
            if (value === "grid" || value === "list") {
              onViewModeChange(value)
            }
          }}
        >
          <ToggleGroupItem value="grid" aria-label="Grid view">
            <LayoutGridIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label="List view">
            <ListIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        {columnsControl}
      </div>
    </div>
  )
}
