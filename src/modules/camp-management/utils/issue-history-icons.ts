import type { LucideIcon } from "lucide-react"
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  MessageSquareIcon,
  PaperclipIcon,
  SendIcon,
  XCircleIcon,
} from "lucide-react"
import type { IssueHistoryEventType } from "@/modules/camp-management/types/camp-issues"

export function getIssueHistoryEventIcon(
  type: IssueHistoryEventType | string,
): { icon: LucideIcon; className: string } {
  const normalized = type.toLowerCase()

  if (
    normalized.includes("issue") &&
    (normalized.includes("raised") ||
      normalized.includes("created") ||
      type === "ISSUE_RAISED")
  ) {
    return {
      icon: AlertTriangleIcon,
      className: "bg-red-500/10 text-red-600 dark:text-red-400",
    }
  }

  if (
    normalized.includes("contractor") ||
    normalized.includes("respond") ||
    type === "CONTRACTOR_RESPONDED" ||
    type === "MARKED_READY_FOR_VERIFICATION"
  ) {
    return {
      icon: SendIcon,
      className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    }
  }

  if (
    normalized.includes("approved") ||
    normalized.includes("verification approved") ||
    type === "VERIFICATION_APPROVED"
  ) {
    return {
      icon: CheckCircle2Icon,
      className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    }
  }

  if (
    normalized.includes("rejected") ||
    type === "VERIFICATION_REJECTED"
  ) {
    return {
      icon: XCircleIcon,
      className: "bg-red-500/10 text-red-600 dark:text-red-400",
    }
  }

  if (normalized.includes("comment") || type === "COMMENT_ADDED") {
    return {
      icon: MessageSquareIcon,
      className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    }
  }

  if (
    normalized.includes("attachment") ||
    normalized.includes("evidence") ||
    normalized.includes("upload") ||
    type === "ATTACHMENT_ADDED"
  ) {
    return {
      icon: PaperclipIcon,
      className: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
    }
  }

  if (normalized.includes("closed") || normalized.includes("resolved")) {
    return {
      icon: CheckCircle2Icon,
      className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    }
  }

  switch (type) {
    case "ISSUE_RAISED":
      return {
        icon: AlertTriangleIcon,
        className: "bg-red-500/10 text-red-600 dark:text-red-400",
      }
    case "CONTRACTOR_RESPONDED":
    case "MARKED_READY_FOR_VERIFICATION":
      return {
        icon: SendIcon,
        className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      }
    case "VERIFICATION_APPROVED":
      return {
        icon: CheckCircle2Icon,
        className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      }
    case "VERIFICATION_REJECTED":
      return {
        icon: XCircleIcon,
        className: "bg-red-500/10 text-red-600 dark:text-red-400",
      }
    case "COMMENT_ADDED":
      return {
        icon: MessageSquareIcon,
        className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
      }
    case "ATTACHMENT_ADDED":
      return {
        icon: PaperclipIcon,
        className: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
      }
    default:
      return {
        icon: AlertTriangleIcon,
        className: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
      }
  }
}

export function getIssueHistoryActionLabel(type: string): string {
  switch (type) {
    case "ISSUE_RAISED":
      return "Issue Raised"
    case "CONTRACTOR_RESPONDED":
      return "Contractor Responded"
    case "MARKED_READY_FOR_VERIFICATION":
      return "Marked Ready for Verification"
    case "VERIFICATION_APPROVED":
      return "Verification Approved"
    case "VERIFICATION_REJECTED":
      return "Verification Rejected"
    case "COMMENT_ADDED":
      return "Comment Added"
    case "ATTACHMENT_ADDED":
      return "Evidence Uploaded"
    case "STATUS_CHANGED":
      return "Status Updated"
    default:
      return "Activity"
  }
}
