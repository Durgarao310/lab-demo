import type { Project } from "@/types/project"
import type { ProjectFormValues } from "@/modules/admin/config/project-form.config"

function createId() {
  return `prj-${crypto.randomUUID().slice(0, 8)}`
}

function timestamp() {
  return new Date().toISOString()
}

export function createProjectRecord(values: ProjectFormValues): Project {
  const now = timestamp()

  return {
    id: createId(),
    name: values.name,
    code: values.code,
    description: values.description || undefined,
    zone: values.zone || undefined,
    status: values.status,
    createdAt: now,
    updatedAt: now,
  }
}

export function updateProjectRecord(
  existing: Project,
  values: ProjectFormValues,
): Project {
  return {
    ...existing,
    name: values.name,
    code: values.code,
    description: values.description || undefined,
    zone: values.zone || undefined,
    status: values.status,
    updatedAt: timestamp(),
  }
}

export function projectToFormValues(project: Project): ProjectFormValues {
  return {
    name: project.name,
    code: project.code,
    description: project.description ?? "",
    zone: project.zone ?? "",
    status: project.status,
  }
}
