import { Navigate, Route, Routes } from "react-router"
import { AuthLayout } from "@/layouts/auth-layout"
import { LoginPage } from "@/pages/login-page"
import { ProtectedLayoutRoute } from "@/routes/protected-layout-route"
import { DashboardPage } from "@/modules/dashboard/dashboard-page"
import { ProjectsPage } from "@/modules/projects/projects-page"
import { ContractorsPage } from "@/modules/contractors/contractors-page"
import { PmcPage } from "@/modules/pmc/pmc-page"
import { CampManagementPage } from "@/modules/camp-management/camp-management-page"
import { CampManagementListPage } from "@/modules/camp-management/camp-management-list-page"
import { CampDetailsPage } from "@/modules/camp-management/camp-details-page"
import { SubmissionDetailsPage } from "@/modules/camp-management/submission-details-page"
import { IssuesPage } from "@/modules/issues/issues-page"
import { UsersPage } from "@/modules/users/users-page"
import { SettingsPage } from "@/modules/settings/settings-page"

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedLayoutRoute />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="contractors" element={<ContractorsPage />} />
        <Route path="pmc" element={<PmcPage />} />
        <Route path="camp-management" element={<CampManagementPage />}>
          <Route index element={<CampManagementListPage />} />
          <Route path=":campId" element={<CampDetailsPage />} />
          <Route
            path=":campId/submissions/:submissionId"
            element={<SubmissionDetailsPage />}
          />
        </Route>
        <Route path="issues" element={<IssuesPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
