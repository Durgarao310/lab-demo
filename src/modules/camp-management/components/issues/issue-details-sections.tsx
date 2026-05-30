import { type ReactNode } from "react"
import { cn } from "@/lib/utils"

export function IssueDetailsSection({
  title,
  action,
  children,
  className,
}: {
  title: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn("rounded-xl border bg-card shadow-sm", className)}>
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  )
}

export function IssueDetailsInfoGrid({
  items,
  fullWidthLabels = [],
}: {
  items: Array<{ label: string; value: ReactNode }>
  fullWidthLabels?: string[]
}) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(fullWidthLabels.includes(item.label) && "sm:col-span-2")}
        >
          <dt className="text-xs font-medium text-muted-foreground">
            {item.label}
          </dt>
          <dd className="mt-1 text-sm font-medium text-foreground">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
