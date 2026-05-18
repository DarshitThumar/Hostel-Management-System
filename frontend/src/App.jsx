import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DashboardLayout from "./components/DashboardLayout.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import StudentsPage from "./pages/StudentsPage.jsx";
import RoomsPage from "./pages/RoomsPage.jsx";
import FeesPage from "./pages/FeesPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ComplaintsPage from "./pages/ComplaintsPage.jsx";
import MessMenuPage from "./pages/MessMenuPage.jsx";
import NoticesPage from "./pages/NoticesPage.jsx";

// Student Portal Imports
import StudentDashboardLayout from "./components/StudentDashboardLayout.jsx";
import StudentOverview from "./pages/StudentOverview.jsx";
import StudentComplaints from "./pages/StudentComplaints.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Admin Routes */}
        <Route
          element={
            <ProtectedRoute requiredRole="admin">
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/fees" element={<FeesPage />} />
          <Route path="/complaints" element={<ComplaintsPage />} />
          <Route path="/mess-menu" element={<MessMenuPage />} />
          <Route path="/notices" element={<NoticesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Student Routes */}
        <Route
          element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/student/dashboard" element={<StudentOverview />} />
          <Route path="/student/complaints" element={<StudentComplaints />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

