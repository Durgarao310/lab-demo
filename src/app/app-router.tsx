import { Navigate, Route, Routes, useLocation, useParams } from "react-router"
import { AuthLayout } from "@/layouts/auth-layout"
import { LoginPage } from "@/pages/login-page"
import { ProtectedLayoutRoute } from "@/routes/protected-layout-route"
import { RequireRole } from "@/routes/require-role"
import { RoleLayoutOutlet } from "@/routes/role-layout-outlet"
import { DashboardPage } from "@/modules/dashboard/dashboard-page"
import { ProjectsPage } from "@/modules/projects/projects-page"
import { ContractorsPage } from "@/modules/contractors/contractors-page"
import { PmcPage } from "@/modules/pmc/pmc-page"
import { PgmcPage } from "@/modules/pgmc/pgmc-page"
import { CampManagementPage } from "@/modules/camp-management/camp-management-page"
import { CampManagementListPage } from "@/modules/camp-management/camp-management-list-page"
import { CampDetailsPage } from "@/modules/camp-management/camp-details-page"
import { SubmissionDetailsPage } from "@/modules/camp-management/submission-details-page"
import { UsersPage } from "@/modules/users/users-page"
import { AuthorityApprovalsPage } from "@/modules/approvals/authority-approvals-page"
import { VerificationQueuePage } from "@/modules/reviews/verification-queue-page"
import { ContractorDashboardPage } from "@/modules/contractor/contractor-dashboard-page"
import { ContractorCampDetailsPage } from "@/modules/contractor/contractor-camp-details-page"
import {
  CONTRACTOR_CAMP_ROUTE_PATHS,
  CONTRACTOR_DASHBOARD_PATH,
} from "@/modules/contractor/routes"
import { submissionDetailsPath } from "@/modules/camp-management/routes"
import { RoleHomeRedirect } from "@/routes/role-home-redirect"
import { DEFAULT_SUBMISSION_SECTION_SLUG } from "@/modules/camp-management/config/submission-section-routes.config"

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedLayoutRoute />}>
        <Route element={<RoleLayoutOutlet />}>
          <Route index element={<RoleHomeRedirect />} />

          <Route element={<RequireRole roles={["SUPER_ADMIN", "AUTHORITY", "PMC", "PGMC"]} />}>
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>

          <Route element={<RequireRole roles={["AUTHORITY"]} />}>
            <Route path="approvals" element={<AuthorityApprovalsPage />} />
          </Route>

          <Route element={<RequireRole roles={["PMC", "PGMC"]} />}>
            <Route path="reviews" element={<VerificationQueuePage />} />
          </Route>

          <Route
            element={
              <RequireRole roles={["SUPER_ADMIN", "AUTHORITY", "PMC", "PGMC"]} />
            }
          >
            <Route path="camp-management" element={<CampManagementPage />}>
              <Route index element={<CampManagementListPage />} />
              <Route path=":campId" element={<CampDetailsPage />} />
              <Route
                path=":campId/submissions/:submissionId"
                element={<SubmissionDetailsSectionRedirectRoute />}
              />
              <Route
                path=":campId/submissions/:submissionId/:section"
                element={<SubmissionDetailsPage />}
              />
            </Route>
          </Route>

          <Route element={<RequireRole roles={["SUPER_ADMIN"]} />}>
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="contractors" element={<ContractorsPage />} />
            <Route path="pmc" element={<PmcPage />} />
            <Route path="pgmc" element={<PgmcPage />} />
            <Route path="users" element={<UsersPage />} />
          </Route>

          <Route element={<RequireRole roles={["CONTRACTOR"]} />}>
            <Route path="contractor/dashboard" element={<ContractorDashboardPage />} />
            <Route
              path="contractor/issues"
              element={<Navigate to={CONTRACTOR_DASHBOARD_PATH} replace />}
            />
            <Route
              path="contractor/camps/create"
              element={<Navigate to={CONTRACTOR_DASHBOARD_PATH} replace />}
            />
            <Route
              path="contractor/submissions"
              element={<Navigate to={CONTRACTOR_DASHBOARD_PATH} replace />}
            />
            <Route
              path="contractor/camps"
              element={<Navigate to={CONTRACTOR_DASHBOARD_PATH} replace />}
            />
            <Route
              path="contractor/camps/:campId"
              element={<ContractorCampDetailsPage />}
            />
            <Route
              path="contractor/camps/:campId/submissions/:submissionId"
              element={<ContractorSubmissionDetailsRedirectRoute />}
            />
            <Route
              path="contractor/camps/:campId/submissions/:submissionId/:section"
              element={<SubmissionDetailsPage />}
            />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<RoleHomeRedirect />} />
    </Routes>
  )
}

function SubmissionDetailsSectionRedirectRoute() {
  const { campId, submissionId } = useParams<{
    campId: string
    submissionId: string
  }>()
  const location = useLocation()

  if (!campId || !submissionId) {
    return <Navigate to="/camp-management" replace />
  }

  return (
    <Navigate
      to={submissionDetailsPath(campId, submissionId)}
      state={location.state}
      replace
    />
  )
}

function ContractorSubmissionDetailsRedirectRoute() {
  const { campId, submissionId } = useParams<{
    campId: string
    submissionId: string
  }>()
  const location = useLocation()

  if (!campId || !submissionId) {
    return <Navigate to={CONTRACTOR_DASHBOARD_PATH} replace />
  }

  return (
    <Navigate
      to={CONTRACTOR_CAMP_ROUTE_PATHS.submissionDetailsSectionPath(
        campId,
        submissionId,
        DEFAULT_SUBMISSION_SECTION_SLUG,
      )}
      state={location.state}
      replace
    />
  )
}
