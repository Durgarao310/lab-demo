import { type CSSProperties } from "react"
import { Cell, Label, Pie, PieChart } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { SubmissionIssueBreakdown } from "@/modules/camp-management/types/camp-submissions"

export type SubmissionsIssuesSummaryCardProps = {
  breakdown: SubmissionIssueBreakdown
  onViewAllIssues?: () => void
}

const chartConfig = {
  open: {
    label: "Open",
    color: "var(--color-open)",
  },
  inProgress: {
    label: "In Progress",
    color: "var(--color-inProgress)",
  },
  resolved: {
    label: "Resolved",
    color: "var(--color-resolved)",
  },
  closed: {
    label: "Closed",
    color: "var(--color-closed)",
  },
} satisfies ChartConfig

const LEGEND_ITEMS = [
  { key: "open", label: "Open", className: "bg-red-500" },
  { key: "inProgress", label: "In Progress", className: "bg-orange-500" },
  { key: "resolved", label: "Resolved", className: "bg-emerald-500" },
  { key: "closed", label: "Closed", className: "bg-slate-400" },
] as const

export function SubmissionsIssuesSummaryCard({
  breakdown,
  onViewAllIssues,
}: SubmissionsIssuesSummaryCardProps) {
  const chartData = [
    { name: "open", value: breakdown.open, fill: "var(--color-open)" },
    {
      name: "inProgress",
      value: breakdown.inProgress,
      fill: "var(--color-inProgress)",
    },
    {
      name: "resolved",
      value: breakdown.resolved,
      fill: "var(--color-resolved)",
    },
    { name: "closed", value: breakdown.closed, fill: "var(--color-closed)" },
  ]

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b pb-4">
        <CardTitle className="text-base font-semibold">
          Issues Summary (All Submissions)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-5">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[220px] w-full [&_.recharts-pie-label-text]:fill-foreground"
          style={
            {
              "--color-open": "hsl(var(--destructive))",
              "--color-inProgress": "hsl(25 95% 53%)",
              "--color-resolved": "hsl(142 71% 45%)",
              "--color-closed": "hsl(215 16% 65%)",
            } as CSSProperties
          }
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={82}
              strokeWidth={4}
            >
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) {
                    return null
                  }

                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-foreground text-2xl font-semibold"
                    >
                      {breakdown.total}
                    </text>
                  )
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <div className="space-y-2">
          {LEGEND_ITEMS.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">
                <span className={`size-2.5 rounded-full ${item.className}`} />
                <span className="text-muted-foreground">{item.label}</span>
              </div>
              <span className="font-medium tabular-nums">
                {breakdown[item.key]}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="text-sm font-medium text-primary hover:underline"
          onClick={onViewAllIssues}
        >
          View all issues →
        </button>
      </CardContent>
    </Card>
  )
}
