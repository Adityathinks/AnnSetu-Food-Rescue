import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LiveToast } from './components/LiveToast';
import { Home } from './pages/Home';
import { DonationsFeed } from './pages/DonationsFeed';
import { PostDonation } from './pages/PostDonation';
import { MyDonations } from './pages/MyDonations';
import { NgoDashboard } from './pages/NgoDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { AuthPage } from './pages/AuthPage';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/explore" replace />;
  }
  return children;
};

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SocketProvider>
          <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<DonationsFeed />} />
                <Route path="/auth" element={<AuthPage />} />

                {/* Donor Protected Routes */}
                <Route
                  path="/donor/post"
                  element={
                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                      <PostDonation />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/donor/my-donations"
                  element={
                    <ProtectedRoute allowedRoles={['donor', 'admin']}>
                      <MyDonations />
                    </ProtectedRoute>
                  }
                />

                {/* NGO Protected Routes */}
                <Route
                  path="/ngo/claims"
                  element={
                    <ProtectedRoute allowedRoles={['ngo', 'admin']}>
                      <NgoDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Protected Routes */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <LiveToast />
          </div>
        </SocketProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
