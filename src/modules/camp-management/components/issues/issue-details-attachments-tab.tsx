import {
  DownloadIcon,
  EyeIcon,
  FileImageIcon,
  FileTextIcon,
  FileTypeIcon,
} from "lucide-react"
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
import type { IssueDetailsViewModel } from "@/modules/camp-management/types/issue-details"
import type { IssueAttachment } from "@/modules/camp-management/types/issue-details-tabs"

export type IssueDetailsAttachmentsTabProps = {
  details: IssueDetailsViewModel
}

const CATEGORY_LABELS: Record<IssueAttachment["category"], string> = {
  photo: "Photo",
  document: "Document",
  report: "Report",
}

const CATEGORY_ICONS: Record<IssueAttachment["category"], typeof FileTextIcon> = {
  photo: FileImageIcon,
  document: FileTextIcon,
  report: FileTypeIcon,
}

export function IssueDetailsAttachmentsTab({
  details,
}: IssueDetailsAttachmentsTabProps) {
  const grouped = {
    photo: details.attachments.filter((item) => item.category === "photo"),
    document: details.attachments.filter((item) => item.category === "document"),
    report: details.attachments.filter((item) => item.category === "report"),
  }

  return (
    <div className="space-y-6">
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
              {details.attachments.map((attachment) => (
                <AttachmentRow key={attachment.id} attachment={attachment} />
              ))}
            </TableBody>
          </Table>
        </div>
      </IssueDetailsSection>

      <div className="grid gap-4 md:grid-cols-3">
        {(Object.keys(grouped) as Array<IssueAttachment["category"]>).map(
          (category) => {
            const Icon = CATEGORY_ICONS[category]
            const items = grouped[category]

            return (
              <div
                key={category}
                className="rounded-xl border bg-muted/10 p-4"
              >
                <div className="flex items-center gap-2">
                  <Icon className="size-4 text-muted-foreground" />
                  <p className="text-sm font-semibold">
                    {CATEGORY_LABELS[category]}s
                  </p>
                  <Badge variant="secondary">{items.length}</Badge>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {items.map((item) => (
                    <li key={item.id} className="truncate">
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            )
          },
        )}
      </div>
    </div>
  )
}

function AttachmentRow({ attachment }: { attachment: IssueAttachment }) {
  const Icon = CATEGORY_ICONS[attachment.category]

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <Icon className="size-4 shrink-0 text-muted-foreground" />
          <span className="font-medium">{attachment.name}</span>
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="outline">{CATEGORY_LABELS[attachment.category]}</Badge>
      </TableCell>
      <TableCell>{attachment.fileType}</TableCell>
      <TableCell>{attachment.sizeLabel}</TableCell>
      <TableCell>{attachment.uploadedBy}</TableCell>
      <TableCell>{formatDisplayDateTime(attachment.uploadedAt)}</TableCell>
      <TableCell>
        <div className="flex items-center justify-end gap-0.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="View attachment"
                onClick={() => console.info("View attachment", attachment.id)}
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
}
