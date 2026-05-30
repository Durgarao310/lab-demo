import { DownloadIcon, EyeIcon, FileImageIcon, FileTextIcon, FileTypeIcon } from "lucide-react"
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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import { IssueDetailsSection } from "@/modules/camp-management/components/issues/issue-details-sections"
import type { SubmissionDetailsViewModel } from "@/modules/camp-management/types/submission-details"
import type { SubmissionAttachment } from "@/modules/camp-management/types/submission-details"

export type SubmissionDetailsAttachmentsTabProps = {
  details: SubmissionDetailsViewModel
}

const CATEGORY_LABELS: Record<SubmissionAttachment["category"], string> = {
  photo: "Photo",
  document: "Document",
  report: "Report",
}

const CATEGORY_ICONS: Record<
  SubmissionAttachment["category"],
  typeof FileTextIcon
> = {
  photo: FileImageIcon,
  document: FileTextIcon,
  report: FileTypeIcon,
}

export function SubmissionDetailsAttachmentsTab({
  details,
}: SubmissionDetailsAttachmentsTabProps) {
  return (
    <IssueDetailsSection
      title="Attachments"
      action={
        <span className="text-sm text-muted-foreground">
          {details.attachments.length} file
          {details.attachments.length === 1 ? "" : "s"}
        </span>
      }
    >
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Uploaded By</TableHead>
              <TableHead>Uploaded On</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {details.attachments.map((attachment) => {
              const Icon = CATEGORY_ICONS[attachment.category]

              return (
                <TableRow key={attachment.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Icon className="size-4 shrink-0 text-muted-foreground" />
                      <span className="font-medium">{attachment.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {CATEGORY_LABELS[attachment.category]}
                    </Badge>
                  </TableCell>
                  <TableCell>{attachment.fileType}</TableCell>
                  <TableCell>{attachment.sizeLabel}</TableCell>
                  <TableCell>{attachment.uploadedBy}</TableCell>
                  <TableCell>
                    {formatDisplayDateTime(attachment.uploadedAt)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-0.5">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label="View attachment"
                            onClick={() =>
                              console.info("View attachment", attachment.id)
                            }
                          >
                            <EyeIcon />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>View</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label="Download attachment"
                            onClick={() =>
                              console.info("Download attachment", attachment.id)
                            }
                          >
                            <DownloadIcon />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Download</TooltipContent>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </IssueDetailsSection>
  )
}
