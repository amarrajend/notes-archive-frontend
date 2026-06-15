import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import HomePage from './pages/HomePage.jsx';
import CategoryNotesPage from './pages/CategoryNotesPage.jsx';
import NewNotePage from './pages/NewNotePage.jsx';
import { ProtectedRoute, AdminRoute } from './auth/RouteGuards.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/categories/:id"
          element={
            <ProtectedRoute>
              <CategoryNotesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notes/new"
          element={
            <AdminRoute>
              <NewNotePage />
            </AdminRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
