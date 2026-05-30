import type { CampActivityData } from "@/modules/camp-management/types/camp-activity"

function buildCampOneActivity(contractorName: string): CampActivityData {
  return {
    events: [
      {
        id: "act-c1-1",
        category: "submissions",
        type: "submission",
        title: `Submission SUB-0005 (Version 5) submitted by ${contractorName}.`,
        actor: contractorName,
        timestamp: "2024-05-15T10:45:00.000Z",
      },
      {
        id: "act-c1-2",
        category: "issues",
        type: "issue",
        title:
          "Issue ISS-0012 raised by PMC on field 'Accommodation / Rooms'.",
        actor: "PMC",
        timestamp: "2024-05-15T05:00:00.000Z",
      },
      {
        id: "act-c1-3",
        category: "reviews_approvals",
        type: "approval",
        title: "Submission SUB-0004 (Version 4) approved by PMC.",
        actor: "PMC",
        timestamp: "2024-05-05T05:50:00.000Z",
      },
      {
        id: "act-c1-4",
        category: "reviews_approvals",
        type: "rejection",
        title: "Submission SUB-0002 (Version 2) rejected by PMC.",
        actor: "PMC",
        timestamp: "2024-04-10T03:40:00.000Z",
      },
      {
        id: "act-c1-5",
        category: "updates",
        type: "update",
        title: "Camp details updated.",
        actor: "Super Admin",
        timestamp: "2024-04-01T04:35:00.000Z",
      },
      {
        id: "act-c1-6",
        category: "issues",
        type: "issue",
        title:
          "Issue ISS-0011 raised by PGMC on field 'Sanitation / Toilets'.",
        actor: "PGMC",
        timestamp: "2024-05-14T11:20:00.000Z",
      },
      {
        id: "act-c1-7",
        category: "submissions",
        type: "submission",
        title: `Submission SUB-0004 (Version 4) submitted by ${contractorName}.`,
        actor: contractorName,
        timestamp: "2024-04-02T09:20:00.000Z",
      },
      {
        id: "act-c1-8",
        category: "system_events",
        type: "system",
        title: "Automated compliance reminder sent to contractor.",
        actor: "System",
        timestamp: "2024-03-15T06:00:00.000Z",
      },
      {
        id: "act-c1-9",
        category: "reviews_approvals",
        type: "approval",
        title: "Submission SUB-0001 (Version 1) approved by Authority.",
        actor: "Authority",
        timestamp: "2024-01-15T07:10:00.000Z",
      },
      {
        id: "act-c1-10",
        category: "updates",
        type: "update",
        title: "Camp occupancy details updated by contractor.",
        actor: contractorName,
        timestamp: "2024-02-10T13:25:00.000Z",
      },
    ],
  }
}

function buildGenericActivity(
  campId: string,
  contractorName: string,
): CampActivityData {
  return {
    events: [
      {
        id: `act-${campId}-1`,
        category: "submissions",
        type: "submission",
        title: `Latest submission recorded for camp ${campId}.`,
        actor: contractorName,
        timestamp: "2024-05-01T10:00:00.000Z",
      },
      {
        id: `act-${campId}-2`,
        category: "issues",
        type: "issue",
        title: "New compliance issue raised during review.",
        actor: "PMC",
        timestamp: "2024-04-28T09:30:00.000Z",
      },
      {
        id: `act-${campId}-3`,
        category: "reviews_approvals",
        type: "approval",
        title: "Previous submission approved by PGMC.",
        actor: "PGMC",
        timestamp: "2024-04-15T11:45:00.000Z",
      },
      {
        id: `act-${campId}-4`,
        category: "updates",
        type: "update",
        title: "Camp profile information updated.",
        actor: "Super Admin",
        timestamp: "2024-04-01T08:15:00.000Z",
      },
      {
        id: `act-${campId}-5`,
        category: "system_events",
        type: "system",
        title: "Scheduled audit notification generated.",
        actor: "System",
        timestamp: "2024-03-20T06:00:00.000Z",
      },
    ],
  }
}

export function getMockCampActivityData(
  campId: string,
  contractorName: string,
): CampActivityData {
  if (campId === "camp-1") {
    return buildCampOneActivity(contractorName)
  }

  return buildGenericActivity(campId, contractorName)
}
