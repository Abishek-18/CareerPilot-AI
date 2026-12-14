import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { PanelLeft, X, ChevronRight } from 'lucide-react';

export function DashboardLayout({ user, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = (pathname) => {
    switch (pathname) {
      case '/dashboard':
        return 'Overview Dashboard';

      case '/jobs':
        return 'Browse Jobs';

      case '/applications':
        return 'Application Tracker';

      case '/saved-jobs':
        return 'Saved Jobs';

      case '/resumes':
        return 'Resume Manager';

      case '/skills':
        return 'Skills & Profile';

      case '/profile':
        return 'User Profile';

      case '/settings':
        return 'Settings';

      case '/admin':
        return 'Admin Dashboard Overview';

      case '/admin/users':
        return 'Manage Platform Users';

      case '/admin/jobs':
        return 'Manage Job Listings';

      case '/admin/applications':
        return 'Manage Applications';

      case '/admin/analytics':
        return 'Platform Analytics';

      default:
        return 'Dashboard';
    }
  };

  // Close mobile sidebar whenever route changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">

      {/* ================= NAVBAR ================= */}
      <Navbar
        user={user}
        onLogout={onLogout}
      />

      {/* ================= MAIN APP AREA ================= */}
      <div className="flex-1 flex min-h-0">

        {/* ================= DESKTOP SIDEBAR ================= */}
        <aside className="hidden lg:block w-64 shrink-0">
          <Sidebar
            userRole={user?.role || 'seeker'}
            className="h-[calc(100vh-4rem)] sticky top-16"
          />
        </aside>

        {/* ================= MOBILE SIDEBAR ================= */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-[60]">

            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Drawer */}
            <div className="absolute left-0 top-0 bottom-0 w-[280px] max-w-[85vw] bg-slate-950 border-r border-slate-800 shadow-2xl">

              {/* Mobile Drawer Header */}
              <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">

                <div>
                  <p className="text-sm font-bold text-white">
                    Career<span className="text-brand-400">Pilot</span>
                  </p>

                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                    {user?.role === 'admin'
                      ? 'Admin Portal'
                      : 'Candidate Workspace'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  aria-label="Close sidebar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sidebar Navigation */}
              <Sidebar
                userRole={user?.role || 'seeker'}
                className="h-[calc(100vh-4rem)] overflow-y-auto"
              />
            </div>
          </div>
        )}

        {/* ================= CONTENT AREA ================= */}
        <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

          {/* ================= SUB HEADER ================= */}
          <div className="shrink-0 bg-slate-900/40 border-b border-slate-800/80">

            <div className="px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">

              {/* Left */}
              <div className="flex items-center min-w-0 gap-3">

                {/* Mobile Sidebar Button */}
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden shrink-0 p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
                  aria-label="Open sidebar"
                >
                  <PanelLeft className="w-4 h-4" />
                </button>

                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-xs min-w-0">

                  <span className="text-slate-500 hidden sm:inline">
                    CareerPilot
                  </span>

                  <ChevronRight className="w-3.5 h-3.5 text-slate-600 hidden sm:block" />

                  <span className="text-white font-medium truncate">
                    {getPageTitle(location.pathname)}
                  </span>

                </div>
              </div>

              {/* Connection Status */}
              <div className="flex items-center gap-2 text-xs shrink-0">

                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

                <span className="text-slate-400 hidden md:inline">
                  Connected as
                </span>

                <span className="text-slate-200 font-semibold">
                  {user?.role === 'admin'
                    ? 'Admin'
                    : 'Candidate'}
                </span>

              </div>
            </div>
          </div>

          {/* ================= PAGE CONTENT ================= */}
          <main className="flex-1 overflow-y-auto">

            <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">

              <Outlet />

            </div>

          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;