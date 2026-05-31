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
  VISIT_SCHEDULE_LABELS,
  type SubmissionDoctorRow,
} from "@/modules/camp-management/types/submission-medical"
import { cn } from "@/lib/utils"

export function SubmissionDoctorsPanel({
  isFreshDraft = false,
  doctors,
  onViewDoctor,
  onViewDoctorIssues,
}: {
  isFreshDraft?: boolean
  doctors: SubmissionDoctorRow[]
  onViewDoctor?: (id: string) => void
  onViewDoctorIssues?: (id: string) => void
}) {
  const totalIssues = doctors.reduce((sum, item) => sum + item.issueCount, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Doctor</h3>
        <p className="text-sm text-muted-foreground">
          IDoctor staff submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Doctors" value={doctors.length.toString()} />
        {isFreshDraft ? null : (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        )}
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Qualification</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {isFreshDraft ? null : <TableHead>Issues</TableHead>}
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {doctors.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 6 : 7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No doctors submitted.
                </TableCell>
              </TableRow>
            ) : (
              doctors.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(onViewDoctor && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewDoctor?.(item.id)}
                >
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.qualification}</TableCell>
                  <TableCell>{VISIT_SCHEDULE_LABELS[item.visitSchedule]}</TableCell>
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
                          onClick={(e) => {
                            e.stopPropagation()
                            onViewDoctorIssues?.(item.id)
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
                      onClick={(e) => {
                        e.stopPropagation()
                        onViewDoctor?.(item.id)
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
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
