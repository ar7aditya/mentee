import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { ThemeContextProvider, useThemeContext } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import { PreferencesProvider } from "./context/PreferencesContext";
import { HiringProvider } from "./context/HiringContext";
import { MainLayout } from "./layouts/MainLayout";
import { SimpleLayout } from "./layouts/SimpleLayout";
import { LoginPage } from "./pages/LoginPage";
import RegistrationPage from "./pages/RegistrationPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { MentorDashboard } from "./pages/MentorDashboard";
import { MenteeDashboard } from "./pages/MenteeDashboard";
import { LearningJourneyPage } from "./pages/LearningJourneyPage";
import NotificationsPage from "./pages/NotificationsPage";
import HiringDecisionPage from "./pages/HiringDecisionPage";
import MenteeManagementPage from "./pages/MenteeManagementPage";
import MentorMappingPage from "./pages/MentorMappingPage";
import { UserRole } from "./types";
import SuperAdminPage from "./pages/SuperAdminPage";
import MenteesLearningPage from "./pages/MenteesLearningPage";
import ProgramCreationPage from "./pages/ProgramCreationPage";

const ProtectedRoute: React.FC<{
  element: React.ReactNode;
  requiredRoles: UserRole[];
}> = ({ element, requiredRoles }) => {
  const { currentUser, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!currentUser || !requiredRoles.includes(currentUser.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{element}</>;
};

const DashboardRouter = () => {
  const { currentUser } = useAuth();
  if (currentUser?.role === UserRole.SuperAdmin) return <SuperAdminPage />;
  if (currentUser?.role === UserRole.Admin) return <AdminDashboard />;
  if (currentUser?.role === UserRole.Mentor) return <MentorDashboard />;
  if (currentUser?.role === UserRole.Mentee) return <MenteeDashboard />;
  return <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegistrationPage />} />

      <Route
        path="/superadmin"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.SuperAdmin]}
            element={
              <React.Suspense fallback={<div>Loading...</div>}>
                <SuperAdminPage />
              </React.Suspense>
            }
          />
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute
            requiredRoles={[
              UserRole.Admin,
              UserRole.Mentor,
              UserRole.Mentee,
              UserRole.SuperAdmin,
            ]}
            element={
              <MainLayout>
                <DashboardRouter />
              </MainLayout>
            }
          />
        }
      />

      <Route
        path="/admin/mentees"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.Admin]}
            element={
              <MainLayout>
                <MenteeManagementPage />
              </MainLayout>
            }
          />
        }
      />

      <Route
        path="/admin/mentors"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.Admin]}
            element={
              <MainLayout>
                <MentorMappingPage />
              </MainLayout>
            }
          />
        }
      />

      <Route
        path="/mentor/mentees"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.Mentor]}
            element={
              <SimpleLayout>
                <MentorDashboard />
              </SimpleLayout>
            }
          />
        }
      />

      <Route
        path="/mentees-learning"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.Mentor]}
            element={
              <SimpleLayout>
                <MenteesLearningPage />
              </SimpleLayout>
            }
          />
        }
      />

      <Route
        path="/learning-journey"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.Mentee]}
            element={
              <SimpleLayout>
                <LearningJourneyPage />
              </SimpleLayout>
            }
          />
        }
      />

      <Route
        path="/admin/program-creation"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.Admin]}
            element={
              <MainLayout>
                <ProgramCreationPage
                  setProgramCreated={undefined}
                  setProgramData={undefined}
                  programData={undefined}
                />
              </MainLayout>
            }
          />
        }
      />

      <Route
        path="/hiring-decisions"
        element={
          <ProtectedRoute
            requiredRoles={[UserRole.Admin]}
            element={
              <MainLayout>
                <HiringDecisionPage />
              </MainLayout>
            }
          />
        }
      />

      <Route
        path="/notifications"
        element={
          <MainLayout>
            <NotificationsPage />
          </MainLayout>
        }
      />

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route
        path="*"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        }
      />
    </Routes>
  );
};

const AppContent = () => {
  const { currentTheme } = useThemeContext();

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <Router>
        <AuthProvider>
          <NotificationProvider>
            <PreferencesProvider>
              <HiringProvider>
                <AppRoutes />
              </HiringProvider>
            </PreferencesProvider>
          </NotificationProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
};

const App = () => (
  <ThemeContextProvider>
    <AppContent />
  </ThemeContextProvider>
);

export default App;
