import type {
  CampIssue,
  IssueActorRole,
  IssueAttachment,
  IssueComment,
  IssueHistoryEntry,
  IssueStatus,
  IssueVerificationDecision,
  IssueVerificationStage,
  IssueVerificationState,
} from "@/modules/camp-management/types/camp-issues"

const ISSUE_WORKFLOW_STORE_KEY = "camp-management:issue-workflow:v1"

type StoredIssuePatch = Partial<
  Pick<
    CampIssue,
    | "status"
    | "comments"
    | "attachments"
    | "history"
    | "contractorResponses"
    | "verifications"
  >
>

const issueOverridesById = new Map<string, StoredIssuePatch>()
let hydrated = false

function safeNowIso() {
  return new Date().toISOString()
}

function ensureHydrated() {
  if (hydrated) return
  hydrated = true

  if (typeof window === "undefined") return

  const raw = window.sessionStorage.getItem(ISSUE_WORKFLOW_STORE_KEY)
  if (!raw) return

  try {
    const parsed = JSON.parse(raw) as Record<string, StoredIssuePatch>
    if (!parsed || typeof parsed !== "object") return
    for (const [id, patch] of Object.entries(parsed)) {
      issueOverridesById.set(id, patch ?? {})
    }
  } catch {
    // ignore
  }
}

function persist() {
  if (typeof window === "undefined") return
  window.sessionStorage.setItem(
    ISSUE_WORKFLOW_STORE_KEY,
    JSON.stringify(Object.fromEntries(issueOverridesById.entries())),
  )
}

function defaultVerificationState(
  stage: IssueVerificationStage,
  status: IssueStatus,
): IssueVerificationState {
  // "waiting" vs "pending" depends on current workflow status.
  const isPending =
    (stage === "PMC" && status === "PMC_VERIFICATION_PENDING") ||
    (stage === "PGMC" && status === "PGMC_VERIFICATION_PENDING") ||
    (stage === "AUTHORITY" && status === "AUTHORITY_VERIFICATION_PENDING")

  const statusValue: IssueVerificationState["status"] = isPending
    ? "PENDING"
    : "WAITING"

  return { stage, status: statusValue }
}

function normalizeIssueForWorkflow(issue: CampIssue): CampIssue {
  // If issue is still using legacy statuses, keep it readable but treat it as OPEN for workflow defaults.
  const normalizedStatus: IssueStatus =
    issue.status === "open"
      ? "OPEN"
      : issue.status === "in_progress"
        ? "CONTRACTOR_ACTION_REQUIRED"
        : issue.status === "resolved"
          ? "AUTHORITY_VERIFICATION_PENDING"
          : issue.status === "closed"
            ? "CLOSED"
            : issue.status

  const verifications = issue.verifications ?? {
    pmc: defaultVerificationState("PMC", normalizedStatus),
    pgmc: defaultVerificationState("PGMC", normalizedStatus),
    authority: defaultVerificationState("AUTHORITY", normalizedStatus),
  }

  return {
    ...issue,
    status: normalizedStatus,
    comments: issue.comments ?? [],
    attachments: issue.attachments ?? [],
    history: issue.history ?? [],
    contractorResponses: issue.contractorResponses ?? [],
    verifications,
    section: issue.section ?? issue.fieldSection.split("/")[0]?.trim() ?? undefined,
    field: issue.field ?? issue.fieldSection.split("/").at(-1)?.trim() ?? undefined,
  }
}

export function getIssueWithWorkflow(issue: CampIssue): CampIssue {
  ensureHydrated()
  const base = normalizeIssueForWorkflow(issue)
  const patch = issueOverridesById.get(issue.id)
  if (!patch) return base

  return {
    ...base,
    ...patch,
    verifications: patch.verifications ?? base.verifications,
    comments: patch.comments ?? base.comments,
    attachments: patch.attachments ?? base.attachments,
    contractorResponses: patch.contractorResponses ?? base.contractorResponses,
    history: patch.history ?? base.history,
  }
}

function updateIssuePatch(issueId: string, patch: StoredIssuePatch) {
  ensureHydrated()
  const current = issueOverridesById.get(issueId) ?? {}
  issueOverridesById.set(issueId, { ...current, ...patch })
  persist()
}

function appendHistory(issue: CampIssue, entry: Omit<IssueHistoryEntry, "id">) {
  const next: IssueHistoryEntry = { id: crypto.randomUUID(), ...entry }
  return [...(issue.history ?? []), next]
}

function setVerification(
  issue: CampIssue,
  stage: IssueVerificationStage,
  patch: Partial<IssueVerificationState>,
) {
  const v = issue.verifications!
  if (stage === "PMC") return { ...v, pmc: { ...v.pmc, ...patch } }
  if (stage === "PGMC") return { ...v, pgmc: { ...v.pgmc, ...patch } }
  return { ...v, authority: { ...v.authority, ...patch } }
}

export function addIssueComment(issue: CampIssue, actorRole: IssueActorRole, message: string) {
  const merged = getIssueWithWorkflow(issue)
  const comment: IssueComment = {
    id: crypto.randomUUID(),
    message,
    createdAt: safeNowIso(),
    createdByRole: actorRole,
  }

  updateIssuePatch(issue.id, {
    comments: [...(merged.comments ?? []), comment],
    history: appendHistory(merged, {
      type: "COMMENT_ADDED",
      createdAt: safeNowIso(),
      createdByRole: actorRole,
      comment: message,
    }),
  })
}

export function addIssueAttachment(
  issue: CampIssue,
  actorRole: IssueActorRole,
  attachment: Omit<IssueAttachment, "id" | "uploadedAt" | "uploadedByRole">,
) {
  const merged = getIssueWithWorkflow(issue)
  const next: IssueAttachment = {
    id: crypto.randomUUID(),
    uploadedAt: safeNowIso(),
    uploadedByRole: actorRole,
    ...attachment,
  }

  updateIssuePatch(issue.id, {
    attachments: [...(merged.attachments ?? []), next],
    history: appendHistory(merged, {
      type: "ATTACHMENT_ADDED",
      createdAt: safeNowIso(),
      createdByRole: actorRole,
      comment: next.name,
    }),
  })
}

export function contractorRespond(
  issue: CampIssue,
  message: string,
  options?: { markedReady?: boolean },
) {
  const merged = getIssueWithWorkflow(issue)
  const markedReady = Boolean(options?.markedReady)

  const response = {
    id: crypto.randomUUID(),
    message,
    createdAt: safeNowIso(),
    markedReady,
  }

  const nextStatus: IssueStatus =
    merged.status === "OPEN" || merged.status === "CONTRACTOR_ACTION_REQUIRED"
      ? markedReady
        ? "PMC_VERIFICATION_PENDING"
        : "CONTRACTOR_ACTION_REQUIRED"
      : merged.status

  const nextHistory = appendHistory(merged, {
    type: "CONTRACTOR_RESPONDED",
    createdAt: safeNowIso(),
    createdByRole: "CONTRACTOR",
    comment: message,
    fromStatus: merged.status,
    toStatus: nextStatus,
  })

  updateIssuePatch(issue.id, {
    contractorResponses: [...(merged.contractorResponses ?? []), response],
    status: nextStatus,
    verifications: {
      ...merged.verifications!,
      pmc: defaultVerificationState("PMC", nextStatus),
      pgmc: defaultVerificationState("PGMC", nextStatus),
      authority: defaultVerificationState("AUTHORITY", nextStatus),
    },
    history: markedReady
      ? appendHistory(
          { ...merged, history: nextHistory },
          {
            type: "MARKED_READY_FOR_VERIFICATION",
            createdAt: safeNowIso(),
            createdByRole: "CONTRACTOR",
            fromStatus: merged.status,
            toStatus: nextStatus,
          },
        )
      : nextHistory,
  })
}

export function verifyIssue(
  issue: CampIssue,
  stage: IssueVerificationStage,
  decision: IssueVerificationDecision,
  actorRole: IssueActorRole,
  comment?: string,
) {
  const merged = getIssueWithWorkflow(issue)

  const nextStatus: IssueStatus =
    decision === "REJECTED"
      ? "CONTRACTOR_ACTION_REQUIRED"
      : stage === "PMC"
        ? "PGMC_VERIFICATION_PENDING"
        : stage === "PGMC"
          ? "AUTHORITY_VERIFICATION_PENDING"
          : "CLOSED"

  const nextVerificationStatus: IssueVerificationState["status"] =
    decision === "APPROVED" ? "APPROVED" : "REJECTED"

  const nextVerifications = setVerification(merged, stage, {
    status: nextVerificationStatus,
    decidedAt: safeNowIso(),
    decidedByRole: actorRole,
    comment,
  })

  // After approving current stage, set next stage to pending.
  const after = (() => {
    if (decision === "REJECTED") {
      return {
        pmc: defaultVerificationState("PMC", nextStatus),
        pgmc: defaultVerificationState("PGMC", nextStatus),
        authority: defaultVerificationState("AUTHORITY", nextStatus),
      }
    }
    if (stage === "PMC") {
      return setVerification(
        { ...merged, verifications: nextVerifications } as CampIssue,
        "PGMC",
        { status: "PENDING" },
      )
    }
    if (stage === "PGMC") {
      return setVerification(
        { ...merged, verifications: nextVerifications } as CampIssue,
        "AUTHORITY",
        { status: "PENDING" },
      )
    }
    return nextVerifications
  })()

  const historyType =
    decision === "APPROVED" ? "VERIFICATION_APPROVED" : "VERIFICATION_REJECTED"

  updateIssuePatch(issue.id, {
    status: nextStatus,
    verifications: after as CampIssue["verifications"],
    history: appendHistory(merged, {
      type: historyType,
      createdAt: safeNowIso(),
      createdByRole: actorRole,
      stage,
      decision,
      comment,
      fromStatus: merged.status,
      toStatus: nextStatus,
    }),
  })
}

