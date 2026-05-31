import { EyeIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SubmissionImageThumbnails } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import {
  ACTIVE_STATUS_LABELS,
  CCTV_TYPE_LABELS,
  type SubmissionCctvCameraRow,
} from "@/modules/camp-management/types/submission-security"
import { cn } from "@/lib/utils"

export function SubmissionCctvCamerasPanel({
  isFreshDraft = false,
  cctvCameras,
  onViewCctvCamera,
  onViewCctvCameraIssues,
}: {
  isFreshDraft?: boolean
  cctvCameras: SubmissionCctvCameraRow[]
  onViewCctvCamera?: (cameraId: string) => void
  onViewCctvCameraIssues?: (cameraId: string) => void
}) {
  const totalIssues = cctvCameras.reduce((sum, item) => sum + item.issueCount, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">CCTV Cameras</h3>
        <p className="text-sm text-muted-foreground">
          ICCCamera surveillance units submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryPill label="Cameras" value={cctvCameras.length.toString()} />
        {isFreshDraft ? null : (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        )}
        <SummaryPill
          label="Indoor"
          value={
            cctvCameras.filter((item) => item.type === "indoor").length.toString()
          }
        />
        <SummaryPill
          label="Outdoor"
          value={
            cctvCameras.filter((item) => item.type === "outdoor").length.toString()
          }
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {isFreshDraft ? null : <TableHead>Issues</TableHead>}
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {cctvCameras.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 6 : 7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No CCTV cameras submitted.
                </TableCell>
              </TableRow>
            ) : (
              cctvCameras.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    onViewCctvCamera && "cursor-pointer hover:bg-muted/40",
                  )}
                  onClick={() => onViewCctvCamera?.(item.id)}
                >
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell>{CCTV_TYPE_LABELS[item.type]}</TableCell>
                  <TableCell>{ACTIVE_STATUS_LABELS[item.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={item.images} />
                  </TableCell>
                  {isFreshDraft ? null : (
                    <TableCell>
                      {item.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewCctvCameraIssues?.(item.id)
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            {item.issueCount}
                          </Badge>
                        </button>
                      ) : (
                        "0"
                      )}
                    </TableCell>
                  )}
                  <TableCell>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(event) => {
                        event.stopPropagation()
                        onViewCctvCamera?.(item.id)
                      }}
                    >
                      <EyeIcon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function SummaryPill({
  label,
  value,
  danger,
}: {
  label: string
  value: string
  danger?: boolean
}) {
  return (
    <div className="rounded-lg border bg-muted/20 px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>
        {value}
      </p>
    </div>
  )
}
