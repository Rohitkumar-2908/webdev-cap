import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout, { ProtectedRoute } from './components/Layout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import DrivesPage from './pages/DrivesPage';
import DriveDetailPage from './pages/DriveDetailPage';
import ApplicationsPage from './pages/ApplicationsPage';
import ProfilePage from './pages/ProfilePage';
import AnalyticsPage from './pages/AnalyticsPage';

function PublicOnly({ children }) { const { user, loading } = useAuth(); if (loading) return <div className="page-center">Loading PlaceMate…</div>; return user ? <Navigate to="/" replace /> : children; }
function AppRoutes() { return <Routes><Route path="/login" element={<PublicOnly><LoginPage /></PublicOnly>} /><Route path="/register" element={<PublicOnly><RegisterPage /></PublicOnly>} /><Route element={<ProtectedRoute><Layout /></ProtectedRoute>}><Route path="/" element={<DashboardPage />} /><Route path="/drives" element={<DrivesPage />} /><Route path="/drives/:id" element={<DriveDetailPage />} /><Route path="/applications" element={<ApplicationsPage />} /><Route path="/profile" element={<ProfilePage />} /><Route path="/analytics" element={<AnalyticsPage />} /></Route><Route path="*" element={<Navigate to="/" replace />} /></Routes>; }
export default function App() { return <AuthProvider><BrowserRouter><AppRoutes /></BrowserRouter></AuthProvider>; }
