import type { CampIssuesData } from "@/modules/camp-management/types/camp-issues"

function buildCampOneIssues(): CampIssuesData {
  return {
    issues: [
      {
        id: "issue-c1-12",
        issueId: "ISS-0012",
        submissionNo: "SUB-0005",
        submissionVersion: "V5",
        fieldSection: "Accommodation / Rooms",
        description: "Room size is less than required standard.",
        raisedBy: "PMC",
        raisedAt: "2024-05-15T05:00:00.000Z",
        status: "open",
        priority: "high",
      },
      {
        id: "issue-c1-11",
        issueId: "ISS-0011",
        submissionNo: "SUB-0005",
        submissionVersion: "V5",
        fieldSection: "Sanitation / Toilets",
        description: "Insufficient toilet blocks for current occupancy.",
        raisedBy: "PGMC",
        raisedAt: "2024-05-14T11:20:00.000Z",
        status: "in_progress",
        priority: "high",
      },
      {
        id: "issue-c1-10",
        issueId: "ISS-0010",
        submissionNo: "SUB-0005",
        submissionVersion: "V5",
        fieldSection: "Water Supply",
        description: "Water storage capacity documentation is incomplete.",
        raisedBy: "PMC",
        raisedAt: "2024-05-13T09:45:00.000Z",
        status: "in_progress",
        priority: "medium",
      },
      {
        id: "issue-c1-9",
        issueId: "ISS-0009",
        submissionNo: "SUB-0004",
        submissionVersion: "V4",
        fieldSection: "Safety / Fire",
        description: "Fire extinguisher placement does not match layout plan.",
        raisedBy: "PGMC",
        raisedAt: "2024-04-28T07:30:00.000Z",
        status: "resolved",
        priority: "medium",
      },
      {
        id: "issue-c1-8",
        issueId: "ISS-0008",
        submissionNo: "SUB-0004",
        submissionVersion: "V4",
        fieldSection: "Kitchen / Dining",
        description: "Dining area ventilation needs improvement.",
        raisedBy: "PMC",
        raisedAt: "2024-04-20T10:15:00.000Z",
        status: "closed",
        priority: "low",
      },
      {
        id: "issue-c1-7",
        issueId: "ISS-0007",
        submissionNo: "SUB-0003",
        submissionVersion: "V3",
        fieldSection: "Boundary / Fencing",
        description: "Perimeter fencing height is below approved specification.",
        raisedBy: "Authority",
        raisedAt: "2024-02-20T08:00:00.000Z",
        status: "open",
        priority: "high",
      },
      {
        id: "issue-c1-6",
        issueId: "ISS-0006",
        submissionNo: "SUB-0003",
        submissionVersion: "V3",
        fieldSection: "Medical / First Aid",
        description: "First aid kit inventory list is outdated.",
        raisedBy: "PMC",
        raisedAt: "2024-02-18T14:30:00.000Z",
        status: "resolved",
        priority: "low",
      },
      {
        id: "issue-c1-5",
        issueId: "ISS-0005",
        submissionNo: "SUB-0003",
        submissionVersion: "V3",
        fieldSection: "Waste Management",
        description: "Segregation bins are not labelled correctly.",
        raisedBy: "PGMC",
        raisedAt: "2024-02-17T06:20:00.000Z",
        status: "in_progress",
        priority: "medium",
      },
      {
        id: "issue-c1-4",
        issueId: "ISS-0004",
        submissionNo: "SUB-0002",
        submissionVersion: "V2",
        fieldSection: "Power Supply",
        description: "Backup generator logbook entries are missing.",
        raisedBy: "Contractor",
        raisedAt: "2024-01-28T12:10:00.000Z",
        status: "closed",
        priority: "medium",
      },
      {
        id: "issue-c1-3",
        issueId: "ISS-0003",
        submissionNo: "SUB-0002",
        submissionVersion: "V2",
        fieldSection: "Accommodation / Rooms",
        description: "Occupancy count exceeds declared room capacity.",
        raisedBy: "PMC",
        raisedAt: "2024-01-26T09:00:00.000Z",
        status: "open",
        priority: "high",
      },
      {
        id: "issue-c1-2",
        issueId: "ISS-0002",
        submissionNo: "SUB-0001",
        submissionVersion: "V1",
        fieldSection: "Site Layout",
        description: "Camp layout drawing revision number mismatch.",
        raisedBy: "PGMC",
        raisedAt: "2024-01-12T15:40:00.000Z",
        status: "resolved",
        priority: "low",
      },
      {
        id: "issue-c1-1",
        issueId: "ISS-0001",
        submissionNo: "SUB-0001",
        submissionVersion: "V1",
        fieldSection: "Documentation",
        description: "Contractor declaration form signature is missing.",
        raisedBy: "PMC",
        raisedAt: "2024-01-11T08:25:00.000Z",
        status: "open",
        priority: "medium",
      },
    ],
  }
}

function buildGenericIssues(campId: string, count: number): CampIssuesData {
  const statuses = ["open", "in_progress", "resolved", "closed"] as const
  const priorities = ["high", "medium", "low"] as const
  const raisedBy = ["PMC", "PGMC", "Contractor", "Authority"] as const
  const fields = [
    "Accommodation / Rooms",
    "Sanitation / Toilets",
    "Safety / Fire",
    "Water Supply",
    "Kitchen / Dining",
  ]

  return {
    issues: Array.from({ length: count }, (_, index) => {
      const num = count - index

      return {
        id: `issue-${campId}-${num}`,
        issueId: `ISS-${String(num).padStart(4, "0")}`,
        submissionNo: `SUB-${String(Math.max(num, 1)).padStart(4, "0")}`,
        submissionVersion: `V${Math.max(num, 1)}`,
        fieldSection: fields[index % fields.length],
        description: `Mock issue description for review item ${num}.`,
        raisedBy: raisedBy[index % raisedBy.length],
        raisedAt: new Date(2024, index % 12, 5 + index, 10, 30).toISOString(),
        status: statuses[index % statuses.length],
        priority: priorities[index % priorities.length],
      }
    }),
  }
}

const ISSUE_COUNT_BY_CAMP: Record<string, number> = {
  "camp-1": 12,
  "camp-2": 7,
  "camp-3": 5,
  "camp-4": 12,
  "camp-5": 1,
  "camp-6": 5,
}

export function getMockCampIssuesData(campId: string): CampIssuesData {
  if (campId === "camp-1") {
    return buildCampOneIssues()
  }

  return buildGenericIssues(campId, ISSUE_COUNT_BY_CAMP[campId] ?? 6)
}
