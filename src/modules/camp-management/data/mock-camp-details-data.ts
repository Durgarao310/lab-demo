import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import {
  CONTRACTOR_NAME_BY_ID,
  PGMC_NAME_BY_ID,
  PMC_NAME_BY_ID,
} from "@/modules/camp/data/organizations"
import { getMockActiveIssues } from "@/modules/dashboard/mock-camp-active-issues"
import type { Camp } from "@/types/camp"
import type { CampDetailsEnrichment } from "@/modules/camp-management/types/camp-details"

const MOCK_USER_NAME = "Super Admin"

const SUMMARY_BY_CAMP_ID: Record<
  string,
  Pick<
    CampDetailsEnrichment,
    "summary"
  >["summary"]
> = {
  "camp-1": {
    totalSubmissions: 5,
    openIssues: 12,
    resolvedIssues: 8,
    pendingReviews: 2,
  },
  "camp-2": {
    totalSubmissions: 3,
    openIssues: 7,
    resolvedIssues: 4,
    pendingReviews: 1,
  },
  "camp-3": {
    totalSubmissions: 9,
    openIssues: 5,
    resolvedIssues: 14,
    pendingReviews: 3,
  },
  "camp-4": {
    totalSubmissions: 11,
    openIssues: 12,
    resolvedIssues: 22,
    pendingReviews: 6,
  },
  "camp-5": {
    totalSubmissions: 2,
    openIssues: 1,
    resolvedIssues: 6,
    pendingReviews: 1,
  },
  "camp-6": {
    totalSubmissions: 6,
    openIssues: 5,
    resolvedIssues: 11,
    pendingReviews: 2,
  },
}

const ENRICHMENT_BY_CAMP_ID: Record<string, Omit<CampDetailsEnrichment, "summary">> = {
  "camp-1": {
    project: {
      name: "Amaravati Capital City",
      code: "PROJ-0001",
      location: "Amaravati, Andhra Pradesh",
    },
    contractor: {
      name: "L&T Construction",
      contactPerson: "Ramesh Kumar",
      phone: "+91 98765 43210",
      email: "ramesh.kumar@lt.com",
    },
    pmc: {
      name: "APCRDA PMC",
      contactPerson: "Suresh Babu",
      phone: "+91 91234 56789",
      email: "suresh.babu@apcrda.gov.in",
    },
    pgmc: {
      name: "Alpha PGMC",
      contactPerson: "Venkatesh Rao",
      phone: "+91 99887 66554",
      email: "venkatesh.rao@alphapgmc.com",
    },
    profile: {
      fullAddress:
        "Thulluru Village, Tadepalli Mandal, Guntur District, Andhra Pradesh - 522501",
      establishedDate: "2024-01-10",
      capacity: 500,
      currentOccupancy: 320,
      description:
        "Primary labour camp for Amaravati Capital City development works.",
    },
    audit: {
      createdByName: MOCK_USER_NAME,
      createdAtLabel: "10 Jan 2024 10:30 AM",
      updatedByName: MOCK_USER_NAME,
      updatedAtLabel: "15 May 2024 04:15 PM",
    },
  },
  "camp-2": {
    project: {
      name: "Seed Access Infrastructure",
      code: "PROJ-0002",
      location: "Thullur, Andhra Pradesh",
    },
    contractor: {
      name: "GVK Infra",
      contactPerson: "Anitha Reddy",
      phone: "+91 91234 56780",
      email: "anitha.reddy@gvk.com",
    },
    pmc: {
      name: "APCRDA PMC",
      contactPerson: "Lakshmi Devi",
      phone: "+91 90123 45678",
      email: "lakshmi.devi@apcrda.gov.in",
    },
    pgmc: {
      name: "Beta PGMC",
      contactPerson: "Rajesh Kumar",
      phone: "+91 98765 12345",
      email: "rajesh.kumar@betapgmc.com",
    },
    profile: {
      fullAddress:
        "Thulluru Village, Tadepalli Mandal, Guntur District, Andhra Pradesh - 522501",
      establishedDate: "2025-03-01",
      capacity: 350,
      currentOccupancy: 180,
      description:
        "Temporary labour camp supporting seed access road and site preparation activities.",
    },
    audit: {
      createdByName: MOCK_USER_NAME,
      createdAtLabel: "01 Mar 2025 09:00 AM",
      updatedByName: MOCK_USER_NAME,
      updatedAtLabel: "27 May 2026 02:15 PM",
    },
  },
  "camp-3": {
    project: {
      name: "Capital City Core Works",
      code: "PROJ-0003",
      location: "Orvakal, Andhra Pradesh",
    },
    contractor: {
      name: "Shapoorji Pallonji",
      contactPerson: "Suresh Naidu",
      phone: "+91 99887 76655",
      email: "suresh.naidu@sp.com",
    },
    pmc: {
      name: "Infra Solutions PMC",
      contactPerson: "Karthik Reddy",
      phone: "+91 91234 99887",
      email: "karthik.reddy@infrasolutions.com",
    },
    pgmc: {
      name: "Gamma PGMC",
      contactPerson: "Prasad Murthy",
      phone: "+91 98760 55443",
      email: "prasad.murthy@gammapgmc.com",
    },
    profile: {
      fullAddress:
        "Orvakal Village, Kurnool District, Andhra Pradesh - 518010",
      establishedDate: "2024-08-20",
      capacity: 600,
      currentOccupancy: 445,
      description:
        "Industrial corridor labour camp for core infrastructure and utility corridor works.",
    },
    audit: {
      createdByName: MOCK_USER_NAME,
      createdAtLabel: "20 Aug 2024 11:00 AM",
      updatedByName: MOCK_USER_NAME,
      updatedAtLabel: "25 May 2026 04:45 PM",
    },
  },
  "camp-4": {
    project: {
      name: "Amaravati Ring Road Project",
      code: "PROJ-0004",
      location: "Vijayawada Rural, Andhra Pradesh",
    },
    contractor: {
      name: "Megha Engineering",
      contactPerson: "Kiran Babu",
      phone: "+91 90123 45678",
      email: "kiran.babu@meil.com",
    },
    pmc: {
      name: "APCRDA PMC",
      contactPerson: "Srinivas Rao",
      phone: "+91 91234 11223",
      email: "srinivas.rao@apcrda.gov.in",
    },
    pgmc: {
      name: "Gamma PGMC",
      contactPerson: "Anil Kumar",
      phone: "+91 99887 22110",
      email: "anil.kumar@gammapgmc.com",
    },
    profile: {
      fullAddress:
        "Vijayawada Rural Mandal, Krishna District, Andhra Pradesh - 521001",
      establishedDate: "2024-06-01",
      capacity: 200,
      currentOccupancy: 95,
      description:
        "Water supply depot camp supporting pipeline distribution and storage operations.",
    },
    audit: {
      createdByName: MOCK_USER_NAME,
      createdAtLabel: "01 Jun 2024 07:30 AM",
      updatedByName: MOCK_USER_NAME,
      updatedAtLabel: "29 May 2026 09:00 AM",
    },
  },
  "camp-5": {
    project: {
      name: "Smart City Utilities",
      code: "PROJ-0005",
      location: "Guntur East, Andhra Pradesh",
    },
    contractor: {
      name: "NCC Limited",
      contactPerson: "Priya Sharma",
      phone: "+91 88990 01122",
      email: "priya.sharma@ncc.com",
    },
    pmc: {
      name: "Urban Development PMC",
      contactPerson: "Mohan Krishna",
      phone: "+91 91234 66778",
      email: "mohan.krishna@urbanpmc.com",
    },
    pgmc: {
      name: "Alpha PGMC",
      contactPerson: "Divya Sree",
      phone: "+91 98765 88990",
      email: "divya.sree@alphapgmc.com",
    },
    profile: {
      fullAddress:
        "Guntur East Village, Guntur District, Andhra Pradesh - 522001",
      establishedDate: "2026-03-01",
      capacity: 280,
      currentOccupancy: 120,
      description:
        "Utilities labour camp for smart city underground cabling and street infrastructure.",
    },
    audit: {
      createdByName: MOCK_USER_NAME,
      createdAtLabel: "01 Mar 2026 10:00 AM",
      updatedByName: MOCK_USER_NAME,
      updatedAtLabel: "26 May 2026 12:20 PM",
    },
  },
  "camp-6": {
    project: {
      name: "Amaravati Ring Road Project",
      code: "PROJ-0006",
      location: "Pedakakani, Andhra Pradesh",
    },
    contractor: {
      name: "L&T Construction",
      contactPerson: "Mahesh Varma",
      phone: "+91 97654 32109",
      email: "mahesh.varma@lt.com",
    },
    pmc: {
      name: "Infra Solutions PMC",
      contactPerson: "Ravi Teja",
      phone: "+91 90123 77889",
      email: "ravi.teja@infrasolutions.com",
    },
    pgmc: {
      name: "Beta PGMC",
      contactPerson: "Sunitha Rao",
      phone: "+91 99887 33445",
      email: "sunitha.rao@betapgmc.com",
    },
    profile: {
      fullAddress:
        "Pedakakani Village, Guntur District, Andhra Pradesh - 522509",
      establishedDate: "2024-12-05",
      capacity: 420,
      currentOccupancy: 310,
      description:
        "South ring road labour camp supporting embankment and culvert construction works.",
    },
    audit: {
      createdByName: MOCK_USER_NAME,
      createdAtLabel: "05 Dec 2024 08:45 AM",
      updatedByName: MOCK_USER_NAME,
      updatedAtLabel: "30 May 2026 11:10 AM",
    },
  },
}

function buildDefaultEnrichment(camp: Camp): CampDetailsEnrichment {
  const primaryPmcId = camp.pmc[0]
  const primaryPgmcId = camp.pgmc[0]

  return {
    summary: {
      totalSubmissions: 0,
      openIssues: getMockActiveIssues(camp.id),
      resolvedIssues: 0,
      pendingReviews: 0,
    },
    project: {
      name: `${camp.zone} Project`,
      code: `PROJ-${camp.id.toUpperCase()}`,
      location: `${camp.village}, Andhra Pradesh`,
    },
    contractor: {
      name: CONTRACTOR_NAME_BY_ID[camp.contractor] ?? camp.contractor,
      contactPerson: camp.contactPerson.name,
      phone: camp.contactPerson.mobileNumber,
      email: camp.contactPerson.email ?? "—",
    },
    pmc: {
      name: primaryPmcId ? (PMC_NAME_BY_ID[primaryPmcId] ?? primaryPmcId) : "—",
      contactPerson: "Not assigned",
      phone: "—",
      email: "—",
    },
    pgmc: {
      name: primaryPgmcId
        ? (PGMC_NAME_BY_ID[primaryPgmcId] ?? primaryPgmcId)
        : "—",
      contactPerson: "Not assigned",
      phone: "—",
      email: "—",
    },
    profile: {
      fullAddress: `${camp.village}, ${camp.zone}, Andhra Pradesh`,
      establishedDate: camp.createdAt ?? "",
      capacity: 0,
      currentOccupancy: 0,
      description: "Camp profile details will be updated shortly.",
    },
    audit: {
      createdByName: MOCK_USER_NAME,
      createdAtLabel: formatDisplayDateTime(camp.createdAt) || "—",
      updatedByName: MOCK_USER_NAME,
      updatedAtLabel: formatDisplayDateTime(camp.updatedAt) || "—",
    },
  }
}

export function getCampDetailsEnrichment(camp: Camp): CampDetailsEnrichment {
  const preset = ENRICHMENT_BY_CAMP_ID[camp.id]
  const summary =
    SUMMARY_BY_CAMP_ID[camp.id] ?? {
      totalSubmissions: 0,
      openIssues: getMockActiveIssues(camp.id),
      resolvedIssues: 0,
      pendingReviews: 0,
    }

  if (!preset) {
    return {
      ...buildDefaultEnrichment(camp),
      summary,
    }
  }

  return {
    summary,
    ...preset,
    contractor: {
      ...preset.contractor,
      name:
        CONTRACTOR_NAME_BY_ID[camp.contractor] ?? preset.contractor.name,
      contactPerson:
        camp.contactPerson.name || preset.contractor.contactPerson,
      phone: camp.contactPerson.mobileNumber || preset.contractor.phone,
      email: camp.contactPerson.email ?? preset.contractor.email,
    },
    audit: {
      ...preset.audit,
      createdAtLabel:
        formatDisplayDateTime(camp.createdAt) || preset.audit.createdAtLabel,
      updatedAtLabel:
        formatDisplayDateTime(camp.updatedAt) || preset.audit.updatedAtLabel,
    },
  }
}
