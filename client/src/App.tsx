/* =============================================================
   GymManager — App.tsx
   Design: "Clean Authority" — Swiss Design / Minimalist Corporate
   Routes: Public site + Admin panel + Auth
   ============================================================= */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Public Pages
import PublicSite from "./pages/public/PublicSite";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";

// Admin Pages
import AdminLayout from "./pages/admin/AdminLayout";
import DashboardPage from "./pages/admin/DashboardPage";
import StudentsPage from "./pages/admin/StudentsPage";
import EnrollmentsPage from "./pages/admin/EnrollmentsPage";
import FinancialPage from "./pages/admin/FinancialPage";
import GroupClassesPage from "./pages/admin/GroupClassesPage";
import AccessControlPage from "./pages/admin/AccessControlPage";
import LeadsPage from "./pages/admin/LeadsPage";
import PlansPage from "./pages/admin/PlansPage";
import SettingsPage from "./pages/admin/SettingsPage";

function AdminRoutes() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={DashboardPage} />
        <Route path="/admin/dashboard" component={DashboardPage} />
        <Route path="/admin/students" component={StudentsPage} />
        <Route path="/admin/enrollments" component={EnrollmentsPage} />
        <Route path="/admin/financial" component={FinancialPage} />
        <Route path="/admin/classes" component={GroupClassesPage} />
        <Route path="/admin/access" component={AccessControlPage} />
        <Route path="/admin/leads" component={LeadsPage} />
        <Route path="/admin/plans" component={PlansPage} />
        <Route path="/admin/settings" component={SettingsPage} />
        <Route component={NotFound} />
      </Switch>
    </AdminLayout>
  );
}

function Router() {
  return (
    <Switch>
      {/* Public Site */}
      <Route path="/" component={PublicSite} />

      {/* Auth */}
      <Route path="/login" component={LoginPage} />

      {/* Admin Panel — all /admin/* routes */}
      <Route path="/admin" component={AdminRoutes} />
      <Route path="/admin/:rest*" component={AdminRoutes} />

      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
