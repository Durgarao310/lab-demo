import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  INITIAL_APP_USERS,
  INITIAL_CONTRACTORS,
  INITIAL_PGMCS,
  INITIAL_PMCS,
  INITIAL_PROJECTS,
} from "@/modules/admin/data/initial-admin-data"
import type { OrganizationFormValues } from "@/modules/admin/config/organization-form.config"
import type { ProjectFormValues } from "@/modules/admin/config/project-form.config"
import type { AppUserFormValues } from "@/modules/admin/config/user-form.config"
import {
  createOrganizationRecord,
  getOrganizationsByKind,
  nameMapFromOrganizations,
  removeOrganizationFromStore,
  type OrganizationStore,
  updateOrganizationRecord,
  upsertOrganizationInStore,
} from "@/modules/admin/services/organization-service"
import {
  createProjectRecord,
  updateProjectRecord,
} from "@/modules/admin/services/project-service"
import {
  createAppUserRecord,
  updateAppUserRecord,
} from "@/modules/admin/services/user-service"
import type { AppUser } from "@/types/app-user"
import type { Organization, OrganizationKind } from "@/types/organization"
import type { Project } from "@/types/project"

type AdminDataContextValue = {
  contractors: Organization[]
  pmcs: Organization[]
  pgmcs: Organization[]
  projects: Project[]
  users: AppUser[]
  contractorNameById: Record<string, string>
  pmcNameById: Record<string, string>
  pgmcNameById: Record<string, string>
  getOrganizations: (kind: OrganizationKind) => Organization[]
  addOrganization: (
    kind: OrganizationKind,
    values: OrganizationFormValues,
  ) => Organization
  updateOrganization: (
    kind: OrganizationKind,
    orgId: string,
    values: OrganizationFormValues,
  ) => Organization
  deleteOrganization: (kind: OrganizationKind, orgId: string) => void
  addProject: (values: ProjectFormValues) => Project
  updateProject: (projectId: string, values: ProjectFormValues) => Project
  deleteProject: (projectId: string) => void
  addUser: (values: AppUserFormValues) => AppUser
  updateUser: (userId: string, values: AppUserFormValues) => AppUser
  deleteUser: (userId: string) => void
}

const AdminDataContext = createContext<AdminDataContextValue | null>(null)

function createInitialOrganizationStore(): OrganizationStore {
  return {
    contractor: INITIAL_CONTRACTORS,
    pmc: INITIAL_PMCS,
    pgmc: INITIAL_PGMCS,
  }
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [organizationStore, setOrganizationStore] = useState(
    createInitialOrganizationStore,
  )
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS)
  const [users, setUsers] = useState<AppUser[]>(INITIAL_APP_USERS)

  const contractors = organizationStore.contractor
  const pmcs = organizationStore.pmc
  const pgmcs = organizationStore.pgmc

  const contractorNameById = useMemo(
    () => nameMapFromOrganizations(contractors),
    [contractors],
  )
  const pmcNameById = useMemo(
    () => nameMapFromOrganizations(pmcs),
    [pmcs],
  )
  const pgmcNameById = useMemo(
    () => nameMapFromOrganizations(pgmcs),
    [pgmcs],
  )

  const getOrganizations = useCallback(
    (kind: OrganizationKind) => getOrganizationsByKind(organizationStore, kind),
    [organizationStore],
  )

  const addOrganization = useCallback(
    (kind: OrganizationKind, values: OrganizationFormValues) => {
      const org = createOrganizationRecord(values)
      setOrganizationStore((current) =>
        upsertOrganizationInStore(current, kind, org),
      )
      return org
    },
    [],
  )

  const updateOrganization = useCallback(
    (kind: OrganizationKind, orgId: string, values: OrganizationFormValues) => {
      let updated: Organization | null = null

      setOrganizationStore((current) => {
        const existing = getOrganizationsByKind(current, kind).find(
          (item) => item.id === orgId,
        )

        if (!existing) {
          throw new Error(`Organization not found: ${orgId}`)
        }

        updated = updateOrganizationRecord(existing, values)
        return upsertOrganizationInStore(current, kind, updated)
      })

      if (!updated) {
        throw new Error(`Organization not found: ${orgId}`)
      }

      return updated
    },
    [],
  )

  const deleteOrganization = useCallback(
    (kind: OrganizationKind, orgId: string) => {
      setOrganizationStore((current) =>
        removeOrganizationFromStore(current, kind, orgId),
      )
    },
    [],
  )

  const addProject = useCallback((values: ProjectFormValues) => {
    const project = createProjectRecord(values)
    setProjects((current) => [project, ...current])
    return project
  }, [])

  const updateProject = useCallback(
    (projectId: string, values: ProjectFormValues) => {
      const existing = projects.find((item) => item.id === projectId)

      if (!existing) {
        throw new Error(`Project not found: ${projectId}`)
      }

      const updated = updateProjectRecord(existing, values)
      setProjects((current) =>
        current.map((item) => (item.id === projectId ? updated : item)),
      )
      return updated
    },
    [projects],
  )

  const deleteProject = useCallback((projectId: string) => {
    setProjects((current) => current.filter((item) => item.id !== projectId))
  }, [])

  const addUser = useCallback((values: AppUserFormValues) => {
    const user = createAppUserRecord(values)
    setUsers((current) => [user, ...current])
    return user
  }, [])

  const updateUser = useCallback(
    (userId: string, values: AppUserFormValues) => {
      const existing = users.find((item) => item.id === userId)

      if (!existing) {
        throw new Error(`User not found: ${userId}`)
      }

      const updated = updateAppUserRecord(existing, values)
      setUsers((current) =>
        current.map((item) => (item.id === userId ? updated : item)),
      )
      return updated
    },
    [users],
  )

  const deleteUser = useCallback((userId: string) => {
    setUsers((current) => current.filter((item) => item.id !== userId))
  }, [])

  const value = useMemo(
    () => ({
      contractors,
      pmcs,
      pgmcs,
      projects,
      users,
      contractorNameById,
      pmcNameById,
      pgmcNameById,
      getOrganizations,
      addOrganization,
      updateOrganization,
      deleteOrganization,
      addProject,
      updateProject,
      deleteProject,
      addUser,
      updateUser,
      deleteUser,
    }),
    [
      addOrganization,
      addProject,
      addUser,
      contractorNameById,
      contractors,
      deleteOrganization,
      deleteProject,
      deleteUser,
      getOrganizations,
      pgmcNameById,
      pgmcs,
      pmcNameById,
      pmcs,
      projects,
      updateOrganization,
      updateProject,
      updateUser,
      users,
    ],
  )

  return (
    <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>
  )
}

export function useAdminData() {
  const context = useContext(AdminDataContext)

  if (!context) {
    throw new Error("useAdminData must be used within AdminDataProvider")
  }

  return context
}
