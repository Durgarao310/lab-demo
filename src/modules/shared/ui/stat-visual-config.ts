import type { LucideIcon } from "lucide-react"
import {
  AlertTriangleIcon,
  BriefcaseBusinessIcon,
  CheckCircle2Icon,
  Clock3Icon,
  FileTextIcon,
  HardHatIcon,
  ShieldCheckIcon,
  TentIcon,
  UsersIcon,
  XCircleIcon,
} from "lucide-react"

export type StatVisualConfig = {
  icon: LucideIcon
  iconClassName: string
  valueClassName: string
}

const DEFAULT_STAT_VISUAL: StatVisualConfig = {
  icon: FileTextIcon,
  iconClassName: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  valueClassName: "text-foreground",
}

const STAT_VISUAL_BY_ID: Record<string, StatVisualConfig> = {
  "total-camps": {
    icon: TentIcon,
    iconClassName: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    valueClassName: "text-blue-600 dark:text-blue-400",
  },
  "active-camps": {
    icon: CheckCircle2Icon,
    iconClassName: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    valueClassName: "text-emerald-600 dark:text-emerald-400",
  },
  "inactive-camps": {
    icon: TentIcon,
    iconClassName: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    valueClassName: "text-slate-600 dark:text-slate-400",
  },
  "under-construction-camps": {
    icon: HardHatIcon,
    iconClassName: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    valueClassName: "text-orange-600 dark:text-orange-400",
  },
  "open-issues": {
    icon: AlertTriangleIcon,
    iconClassName: "bg-red-500/10 text-red-600 dark:text-red-400",
    valueClassName: "text-red-600 dark:text-red-400",
  },
  "in-progress-issues": {
    icon: Clock3Icon,
    iconClassName: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    valueClassName: "text-blue-600 dark:text-blue-400",
  },
  "resolved-issues": {
    icon: CheckCircle2Icon,
    iconClassName: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    valueClassName: "text-emerald-600 dark:text-emerald-400",
  },
  "critical-issues": {
    icon: AlertTriangleIcon,
    iconClassName: "bg-red-600/10 text-red-700 dark:text-red-400",
    valueClassName: "text-red-700 dark:text-red-400",
  },
  "pending-submissions": {
    icon: FileTextIcon,
    iconClassName: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    valueClassName: "text-amber-600 dark:text-amber-400",
  },
  "pending-reviews": {
    icon: Clock3Icon,
    iconClassName: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    valueClassName: "text-violet-600 dark:text-violet-400",
  },
  "rejected-submissions": {
    icon: XCircleIcon,
    iconClassName: "bg-red-500/10 text-red-600 dark:text-red-400",
    valueClassName: "text-red-600 dark:text-red-400",
  },
  "approved-camps": {
    icon: ShieldCheckIcon,
    iconClassName: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    valueClassName: "text-emerald-600 dark:text-emerald-400",
  },
  "active-submissions": {
    icon: FileTextIcon,
    iconClassName: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    valueClassName: "text-blue-600 dark:text-blue-400",
  },
  "draft-submissions": {
    icon: FileTextIcon,
    iconClassName: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    valueClassName: "text-slate-600 dark:text-slate-400",
  },
  "awaiting-contractor-response": {
    icon: BriefcaseBusinessIcon,
    iconClassName: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    valueClassName: "text-amber-700 dark:text-amber-400",
  },
  "total-workers": {
    icon: UsersIcon,
    iconClassName: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    valueClassName: "text-blue-600 dark:text-blue-400",
  },
  "active-workers": {
    icon: UsersIcon,
    iconClassName: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    valueClassName: "text-emerald-600 dark:text-emerald-400",
  },
}

export function getStatVisualConfig(statId: string): StatVisualConfig {
  return STAT_VISUAL_BY_ID[statId] ?? DEFAULT_STAT_VISUAL
}
