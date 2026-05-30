import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import {
  IssueDetailsInfoGrid,
  IssueDetailsSection,
} from "@/modules/camp-management/components/issues/issue-details-sections"
import type { IssueDetailsViewModel } from "@/modules/camp-management/types/issue-details"
import { cn } from "@/lib/utils"

export type IssueDetailsFieldTabProps = {
  details: IssueDetailsViewModel
}

export function IssueDetailsFieldTab({ details }: IssueDetailsFieldTabProps) {
  const field = details.fieldInformationDetails

  return (
    <div className="space-y-6">
      <IssueDetailsSection title="Field Mapping">
        <IssueDetailsInfoGrid
          fullWidthLabels={["Section Path", "Validation Rule"]}
          items={[
            { label: "Section Path", value: field.sectionPath },
            { label: "Field Name", value: field.fieldName },
            { label: "Field Type", value: field.fieldType },
            { label: "Validation Rule", value: field.validationRule },
            { label: "Data Source", value: field.dataSource },
            {
              label: "Last Updated",
              value: formatDisplayDateTime(field.lastUpdatedAt),
            },
          ]}
        />
      </IssueDetailsSection>

      <IssueDetailsSection title="Submitted vs Required Comparison">
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Field</TableHead>
                <TableHead>Submitted Value</TableHead>
                <TableHead>Required Standard</TableHead>
                <TableHead>Compliance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {field.comparisons.map((row) => (
                <TableRow key={row.label}>
                  <TableCell className="font-medium">{row.label}</TableCell>
                  <TableCell>{row.submittedValue}</TableCell>
                  <TableCell>{row.requiredValue}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        row.isCompliant
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-red-200 bg-red-50 text-red-700"
                      }
                    >
                      {row.isCompliant ? "Compliant" : "Non Compliant"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </IssueDetailsSection>

      <div className="grid gap-6 lg:grid-cols-2">
        <IssueDetailsSection title="Related Submission Fields">
          <IssueDetailsInfoGrid
            items={field.relatedFields.map((item) => ({
              label: item.label,
              value: item.value,
            }))}
          />
        </IssueDetailsSection>

        <IssueDetailsSection title="Primary Field Snapshot">
          <IssueDetailsInfoGrid
            items={[
              { label: "Section", value: details.fieldInfo.section },
              { label: "Field", value: details.fieldInfo.field },
              {
                label: "Submitted Value",
                value: details.fieldInfo.submittedValue,
              },
              {
                label: "Required Standard",
                value: details.fieldInfo.requiredStandard,
              },
              {
                label: "Overall Compliance",
                value: (
                  <Badge
                    variant="outline"
                    className={cn(
                      details.fieldInfo.isCompliant
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-red-200 bg-red-50 text-red-700",
                    )}
                  >
                    {details.fieldInfo.complianceLabel}
                  </Badge>
                ),
              },
            ]}
          />
        </IssueDetailsSection>
      </div>
    </div>
  )
}
