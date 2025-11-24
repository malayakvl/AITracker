import { lazy, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { ROUTES } from "@/consts/routes.const.ts";
import { RoleLayout } from "@/layout/RoleLayout.tsx";
import SettingsPage from "@pages/dashboard/SettingsPage";
import { ToastContainer } from "react-toastify";
import { loadGoogleMapsScript } from "@lib/loadGoogleMapsScript.ts";
import { ROLES } from "@/consts/roles.const.ts";
import PublicLayout from "@/layout/PublicLayout.tsx";
import TermsLayout from "@/layout/TermsLayout.tsx";
import TrackPage from "@pages/dashboard/TrackPage";

const LoginPage = lazy(() => import("./pages/auth/LogInPage"));
const SignUpPage = lazy(() => import("./pages/auth/SignUpPage"));
const ForgotPage = lazy(() => import("./pages/auth/ForgotPage"));
const SetNewPasswordPage = lazy(
  () => import("./pages/auth/SetNewPasswordPage"),
);
const PasswordChangedPage = lazy(
  () => import("./pages/auth/PasswordChangedPage"),
);
const VerifiedDonePage = lazy(() => import("./pages/auth/VerifiedDonePage"));
const VerifiedEmailPage = lazy(() => import("./pages/auth/VerifiedEmailPage"));
const VerifiedEmailCodePage = lazy(
  () => import("./pages/auth/VerifiedEmailCodePage"),
);
const TermsPage = lazy(() => import("./pages/auth/TermsPage"));
const PrivacyPage = lazy(() => import("./pages/auth/Privacy"));
const DashboardMainPage = lazy(
  () => import("./pages/dashboard/DashboardMainPage"),
);
const LoadDetailsPage = lazy(() => import("./pages/dashboard/LoadDetailsPage"));
const LoadPublicBoardPage = lazy(
  () => import("./pages/dashboard/LoadPublicBoard"),
);
const TrustedCarrierPage = lazy(
  () => import("./pages/dashboard/TrustedCarrier"),
);
const UserPage = lazy(() => import("@pages/dashboard/UsersPage"));
const LoadArchiveBoardPage = lazy(
  () => import("./pages/dashboard/LoadArchive"),
);
const CompanyPage = lazy(() => import("./pages/dashboard/CompanyPage"));
const LoadOrderPage = lazy(() => import("./pages/dashboard/LoadOrderPage"));

const AuthLayout = lazy(() => import("./layout/AuthLayout"));
const DashBoardLayout = lazy(() => import("./layout/DashBoardLayout"));

function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadGoogleMapsScript(import.meta.env.VITE_GOOGLE_TOKEN).then(() =>
      setReady(true),
    );
  }, []);

  return (
    <>
      {ready && (
        <main className="App relative">
          <ToastContainer />
          <Routes>
            <Route
              path={ROUTES.TRUSTED_CARRIER_LOAD}
              element={
                <PublicLayout>
                  <LoadDetailsPage isPublic />
                </PublicLayout>
              }
            />
            <Route
              path={ROUTES.TRUSTED_CARRIER_LOADS}
              element={
                <PublicLayout>
                  <DashboardMainPage isPublic />
                </PublicLayout>
              }
            />
            <Route
              path={ROUTES.TERMS}
              element={
                <TermsLayout>
                  <TermsPage />
                </TermsLayout>
              }
            />
            <Route
              path={ROUTES.PRIVACY}
              element={
                <TermsLayout>
                  <PrivacyPage />
                </TermsLayout>
              }
            />
            <Route path={ROUTES.ROOT} element={<AuthLayout />}>
              <Route index element={<LoginPage />} />
              <Route path={ROUTES.LOGIN} element={<LoginPage />} />
              <Route path={ROUTES.SIGNUP} element={<SignUpPage />} />
              <Route path={ROUTES.FORGOT} element={<ForgotPage />} />
              <Route
                path={ROUTES.NEW_PASSWORD}
                element={<SetNewPasswordPage />}
              />
              <Route
                path={ROUTES.CHANGED_PASSWORD}
                element={<PasswordChangedPage />}
              />
              <Route
                path={ROUTES.VERIFIED_DONE}
                element={<VerifiedDonePage />}
              />
              <Route
                path={ROUTES.VERIFIED_EMAIL}
                element={<VerifiedEmailPage />}
              />
              <Route
                path={ROUTES.VERIFIED_CODE}
                element={<VerifiedEmailCodePage />}
              />
            </Route>
            <Route path={ROUTES.DASHBOARD_LAYOUT} element={<DashBoardLayout />}>
              <Route
                path={ROUTES.DASHBOARD}
                element={
                  <RoleLayout
                    allowedRoles={[
                      ROLES.BROKER,
                      ROLES.DISPATCHER,
                      ROLES.ADMIN,
                      ROLES.SUPER_ADMIN,
                    ]}
                  >
                    <DashboardMainPage />
                  </RoleLayout>
                }
              />
              <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
              <Route
                path={ROUTES.LOAD_BOARD}
                element={
                  <RoleLayout allowedRoles={[ROLES.DISPATCHER, ROLES.ADMIN]}>
                    <LoadPublicBoardPage />
                  </RoleLayout>
                }
              />
              <Route
                path={ROUTES.TRUSTED_CARRIERS}
                element={
                  <RoleLayout allowedRoles={[ROLES.BROKER]}>
                    <TrustedCarrierPage />
                  </RoleLayout>
                }
              />
              <Route
                path={ROUTES.USERS_BOARD}
                element={
                  <RoleLayout allowedRoles={[ROLES.ADMIN]}>
                    <UserPage />
                  </RoleLayout>
                }
              />
              <Route
                path={ROUTES.TRUCKS_BOARD}
                element={
                  <RoleLayout allowedRoles={[ROLES.ADMIN]}>
                    <TrackPage />
                  </RoleLayout>
                }
              />
              <Route
                path={ROUTES.LOAD_ARCHIVE_BOARD}
                element={
                  <RoleLayout allowedRoles={[ROLES.DISPATCHER, ROLES.ADMIN]}>
                    <LoadArchiveBoardPage />
                  </RoleLayout>
                }
              />
              <Route
                path={ROUTES.COMPANIES_BOARD}
                element={
                  <RoleLayout allowedRoles={[ROLES.SUPER_ADMIN]}>
                    <CompanyPage />
                  </RoleLayout>
                }
              />
              <Route
                path={`${ROUTES.LOAD_ORDER}/:id`}
                element={
                  <RoleLayout allowedRoles={[ROLES.SUPER_ADMIN]}>
                    <LoadOrderPage />
                  </RoleLayout>
                }
              />
              <Route
                path={`${ROUTES.LOAD_BOARD}/:id`}
                element={
                  <RoleLayout
                    allowedRoles={[ROLES.BROKER, ROLES.DISPATCHER, ROLES.ADMIN]}
                  >
                    <LoadDetailsPage />
                  </RoleLayout>
                }
              />
            </Route>
          </Routes>
        </main>
      )}
    </>
  );
}

export default App;
