import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { DashboardLayout } from './components/DashboardLayout';
import { OverviewPage } from './components/OverviewPage';
import { DonorDashboard } from './components/DonorDashboard';
import { OrganizationDashboard } from './components/OrganizationDashboard';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { user, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [currentPage, setCurrentPage] = useState('overview');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authenticated - show landing or auth page
  if (!user) {
    if (showAuth) {
      return <AuthPage />;
    }
    return <LandingPage onGetStarted={() => setShowAuth(true)} />;
  }

  // Authenticated - show dashboard
  function renderPage() {
    // Overview page for all users
    if (currentPage === 'overview') {
      return <OverviewPage />;
    }

    // Donor-specific pages
    if (user.role === 'donor') {
      if (currentPage === 'donations' || currentPage === 'browse-requests' || currentPage === 'my-matches') {
        return <DonorDashboard />;
      }
    }

    // Organization-specific pages
    if (user.role === 'organization') {
      if (currentPage === 'requests' || currentPage === 'browse-donations' || currentPage === 'my-matches') {
        return <OrganizationDashboard />;
      }
    }

    // Default to overview
    return <OverviewPage />;
  }

  return (
    <DashboardLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster />
    </AuthProvider>
  );
}