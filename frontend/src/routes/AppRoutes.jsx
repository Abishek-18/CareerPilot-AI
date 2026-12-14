import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Profile from '../pages/Profile';

// Layouts
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Guard
import ProtectedRoute from './ProtectedRoute';

// Pages
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Register from '../pages/Register';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Dashboard from '../pages/Dashboard';
import NotFound from '../pages/NotFound';
import Resumes from '../pages/Resumes';
import SavedJobs from '../pages/SavedJobs';
import Jobs from '../pages/Jobs';
import AdminJobs from '../pages/AdminJobs';
import JobDetails from '../pages/JobDetails';
import MyApplications from '../pages/MyApplications';
import AdminApplications from '../pages/AdminApplications';
import AdminUsers from '../pages/AdminUsers';
import AdminAnalytics from '../pages/AdminAnalytics';
export function AppRoutes() {
  const { user, logout } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout user={user} onLogout={logout} />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Authenticated Routes Guard */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout user={user} onLogout={logout} />}>
          <Route path="/dashboard" element={<Dashboard user={user} />} />
          <Route path="/admin/jobs" element={<AdminJobs />} />
         <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
           <Route path="/applications"element={<MyApplications />}/>
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/resumes" element={<Resumes />} />
          <Route path="/skills" element={<Dashboard user={user} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Dashboard user={user} />} />
          <Route path="/admin/applications"element={<AdminApplications />}/>
          <Route path="/admin/users"element={<AdminUsers />}/>
          <Route path="/admin/analytics"element={<AdminAnalytics />}/>
          </Route>
      </Route>

      {/* Admin Protected Routes Guard */}
      <Route element={<ProtectedRoute adminOnly={true} />}>
        <Route element={<DashboardLayout user={user} onLogout={logout} />}>
          <Route path="/admin" element={<Dashboard user={user} />} />
          <Route path="/admin/users" element={<Dashboard user={user} />} />
          <Route path="/admin/jobs" element={<Dashboard user={user} />} />
          <Route path="/admin/analytics" element={<Dashboard user={user} />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
