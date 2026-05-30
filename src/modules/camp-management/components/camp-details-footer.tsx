import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type CampDetailsFooterProps = {
  audit: CampDetailsViewModel["audit"]
}

export function CampDetailsFooter({ audit }: CampDetailsFooterProps) {
  const items = [
    { label: "Created By", value: audit.createdByName },
    { label: "Created On", value: audit.createdAtLabel },
    { label: "Last Updated By", value: audit.updatedByName },
    { label: "Last Updated On", value: audit.updatedAtLabel },
  ]

  return (
    <footer className="rounded-xl border bg-muted/20 px-4 py-4 md:px-6">
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="space-y-1">
            <dt className="text-xs font-medium text-muted-foreground">
              {item.label}
            </dt>
            <dd className="text-sm font-medium text-foreground">
              {item.value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </footer>
  )
}
