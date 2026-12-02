import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Home } from "./pages/Home";
import { PropertiesPage } from "./pages/PropertiesPage";
import { PropertyDetailPage } from "./pages/PropertyDetailPage";
import { OfficesPage } from "./pages/OfficesPage";
import { OfficeDetailPage } from "./pages/OfficeDetailPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { OfficeRegisterPage } from "./pages/OfficeRegisterPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { OfficeDashboard } from "./pages/dashboards/OfficeDashboard";
import { AdminDashboard } from "./pages/dashboards/AdminDashboard";
import { UserDashboard } from "./pages/dashboards/UserDashboard";
const ProtectedRoute = ({
  children,
  allowedRoles
}) => {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};
function AppContent() {
  const location = useLocation();
  const isAuthPage = ["/login", "/register", "/register-office"].includes(location.pathname);
  return <div className={`min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans ${isAuthPage ? "" : "pb-16 lg:pb-0"}`} dir="rtl">
      {!isAuthPage && <Navbar />}

      <main className="flex-1 flex flex-col">
        <Routes>
          {
    /* Public Pages */
  }
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/:id" element={<PropertyDetailPage />} />
          <Route path="/offices" element={<OfficesPage />} />
          <Route path="/offices/:id" element={<OfficeDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {
    /* Auth Pages */
  }
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register-office" element={<OfficeRegisterPage />} />

          {
    /* Protected Dashboards */
  }
          <Route
    path="/dashboard/office"
    element={<ProtectedRoute allowedRoles={["office_owner", "admin"]}>
                <OfficeDashboard />
              </ProtectedRoute>}
  />
          <Route
    path="/dashboard/admin"
    element={<ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>}
  />
          <Route
    path="/dashboard/user"
    element={<ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>}
  />

          {
    /* Catch all fallback */
  }
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAuthPage && <Footer />}
    </div>;
}
function App() {
  return <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>;
}
export {
  App as default};
