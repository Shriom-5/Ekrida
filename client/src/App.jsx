import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

// Layouts
import StudentLayout from './layouts/StudentLayout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import QuizListPage from './pages/QuizListPage';
import QuizPlayPage from './pages/QuizPlayPage';
import KBCPlayPage from './pages/KBCPlayPage';
import MentalAbilityPage from './pages/MentalAbilityPage';
import CrosswordPage from './pages/CrosswordPage';
import MemoryGamePage from './pages/MemoryGamePage';
import DragDropPage from './pages/DragDropPage';
import LeaderboardPage from './pages/LeaderboardPage';
import DailyContentPage from './pages/DailyContentPage';
import StorePage from './pages/StorePage';
import CertificatesPage from './pages/CertificatesPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

// Protected Route Guard
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="p-8 text-center text-slate-400">Verifying session...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

// Admin Route Guard
const AdminRoute = ({ children }) => {
  const { isAdmin, loading } = useAuth();
  if (loading) return <div className="p-8 text-center text-slate-400">Verifying privileges...</div>;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
};

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />

              {/* Protected Student Layout Routes */}
              <Route
                element={
                  <ProtectedRoute>
                    <StudentLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/quizzes" element={<QuizListPage />} />
                <Route path="/quizzes/play/:id" element={<QuizPlayPage />} />
                <Route path="/games/kbc" element={<KBCPlayPage />} />
                <Route path="/games/mental-ability" element={<MentalAbilityPage />} />
                <Route path="/games/crossword" element={<CrosswordPage />} />
                <Route path="/games/memory" element={<MemoryGamePage />} />
                <Route path="/games/drag-drop" element={<DragDropPage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/daily" element={<DailyContentPage />} />
                <Route path="/store" element={<StorePage />} />
                <Route path="/certificates" element={<CertificatesPage />} />
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminDashboardPage />
                    </AdminRoute>
                  }
                />
              </Route>

              {/* Catch-all Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
