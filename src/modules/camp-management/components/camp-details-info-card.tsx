import { type ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export type CampDetailsInfoField = {
  icon: LucideIcon
  label: string
  value: ReactNode
  className?: string
}

export type CampDetailsInfoCardProps = {
  title: string
  fields: CampDetailsInfoField[]
  className?: string
  columns?: 1 | 2
}

export function CampDetailsInfoCard({
  title,
  fields,
  className,
  columns = 2,
}: CampDetailsInfoCardProps) {
  return (
    <Card className={cn("shadow-sm", className)}>
      <CardHeader className="border-b pb-3">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent
        className={cn(
          "grid gap-3 pt-4",
          columns === 2 ? "grid-cols-2" : "grid-cols-1",
        )}
      >
        {fields.map((field) => {
          const Icon = field.icon

          return (
            <div
              key={field.label}
              className={cn("flex items-start gap-3", field.className)}
            >
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="size-4" />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  {field.label}
                </p>
                <div className="text-sm font-medium text-foreground">
                  {field.value}
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
