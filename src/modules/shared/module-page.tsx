import { type ReactNode } from "react"

export type ModulePageProps = {
  title: string
  description: string
  children?: ReactNode
}

export function ModulePage({ title, description, children }: ModulePageProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children ?? (
        <div className="rounded-xl border bg-card p-6 text-sm text-muted-foreground shadow-sm">
          Module content will be implemented here.
        </div>
      )}
    </div>
  )
}
