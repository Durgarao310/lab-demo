import type { Organization } from "@/types/organization"
import type { Project } from "@/types/project"
import type { AppUser } from "@/types/app-user"

const now = "2025-05-20T10:00:00.000Z"

export const INITIAL_CONTRACTORS: Organization[] = [
  {
    id: "ctr-lt",
    name: "L&T Construction",
    contactPerson: {
      name: "Arun Menon",
      mobileNumber: "9876500101",
      email: "arun.menon@lt.com",
      designation: "Project Director",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "ctr-gvk",
    name: "GVK Infra",
    contactPerson: {
      name: "Sneha Reddy",
      mobileNumber: "9876500102",
      email: "sneha.r@gvkinfra.com",
      designation: "Site Manager",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "ctr-sp",
    name: "Shapoorji Pallonji",
    contactPerson: {
      name: "Vikram Shah",
      mobileNumber: "9876500103",
      email: "vikram.shah@sp.com",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "ctr-meil",
    name: "Megha Engineering",
    contactPerson: {
      name: "Kiran Rao",
      mobileNumber: "9876500104",
      email: "kiran.rao@meil.com",
    },
    status: "inactive",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "ctr-ncc",
    name: "NCC Limited",
    contactPerson: {
      name: "Deepak Iyer",
      mobileNumber: "9876500105",
      email: "deepak.iyer@nccltd.com",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
]

export const INITIAL_PMCS: Organization[] = [
  {
    id: "pmc-apcrda",
    name: "APCRDA PMC",
    contactPerson: {
      name: "Priya Sharma",
      mobileNumber: "9876500201",
      email: "priya@apcrda-pmc.gov.in",
      designation: "Chief Engineer",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "pmc-infra",
    name: "Infra Solutions PMC",
    contactPerson: {
      name: "Rajesh Kumar",
      mobileNumber: "9876500202",
      email: "rajesh@infrasolutions.com",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "pmc-urban",
    name: "Urban Development PMC",
    contactPerson: {
      name: "Anita Desai",
      mobileNumber: "9876500203",
      email: "anita@urbandevpmc.com",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
]

export const INITIAL_PGMCS: Organization[] = [
  {
    id: "pgmc-alpha",
    name: "Alpha PGMC",
    contactPerson: {
      name: "Mohammed Ali",
      mobileNumber: "9876500301",
      email: "ali@alphapgmc.com",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "pgmc-beta",
    name: "Beta PGMC",
    contactPerson: {
      name: "Lakshmi Nair",
      mobileNumber: "9876500302",
      email: "lakshmi@betapgmc.com",
    },
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "pgmc-gamma",
    name: "Gamma PGMC",
    contactPerson: {
      name: "Suresh Babu",
      mobileNumber: "9876500303",
      email: "suresh@gammapgmc.com",
    },
    status: "inactive",
    createdAt: now,
    updatedAt: now,
  },
]

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "prj-amaravati-ring",
    name: "Amaravati Ring Road",
    code: "PRJ-ARR-001",
    description: "Ring road labour camp corridor for Amaravati capital region.",
    zone: "Zone A",
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "prj-mangalagiri",
    name: "Mangalagiri Infrastructure",
    code: "PRJ-MGI-002",
    description: "Infrastructure works around Mangalagiri sector.",
    zone: "Zone B",
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "prj-urban-housing",
    name: "Urban Housing Phase 1",
    code: "PRJ-UHP-003",
    zone: "Zone C",
    status: "planning",
    createdAt: now,
    updatedAt: now,
  },
]

export const INITIAL_APP_USERS: AppUser[] = [
  {
    id: "usr-super-1",
    name: "Super Admin",
    email: "admin@lbc.gov.in",
    mobileNumber: "9000000001",
    role: "SUPER_ADMIN",
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "usr-auth-1",
    name: "Jane Authority",
    email: "jane.authority@lbc.gov.in",
    mobileNumber: "9000000002",
    role: "AUTHORITY",
    status: "active",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "usr-ctr-1",
    name: "John Contractor",
    email: "john@lt.com",
    mobileNumber: "9000000003",
    role: "CONTRACTOR",
    status: "active",
    organizationId: "ctr-lt",
    organizationKind: "contractor",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "usr-pmc-1",
    name: "Priya PMC",
    email: "priya@apcrda-pmc.gov.in",
    mobileNumber: "9000000004",
    role: "PMC",
    status: "active",
    organizationId: "pmc-apcrda",
    organizationKind: "pmc",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "usr-pgmc-1",
    name: "Ali PGMC",
    email: "ali@alphapgmc.com",
    mobileNumber: "9000000005",
    role: "PGMC",
    status: "pending",
    organizationId: "pgmc-alpha",
    organizationKind: "pgmc",
    createdAt: now,
    updatedAt: now,
  },
]
