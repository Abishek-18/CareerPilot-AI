import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  Bookmark,
  Award,
  Plus,
  FileText,
  User,
  ArrowUpRight,
  TrendingUp,
  Search,
} from 'lucide-react';

import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import API from '../services/api';

export function Dashboard({ user }) {
  const [applications, setApplications] = useState([]);
  const [savedJobsCount, setSavedJobsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      const [applicationsResponse, savedJobsResponse] =
        await Promise.all([
          API.get('/applications/my'),
          API.get('/saved-jobs'),
        ]);

      setApplications(applicationsResponse.data?.data || []);

      const savedJobs =
        savedJobsResponse.data?.data ||
        savedJobsResponse.data?.jobs ||
        [];

      setSavedJobsCount(savedJobs.length);
    } catch (error) {
      console.error('Dashboard data error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Real application statistics
  const totalApplications = applications.length;

  const shortlistedCount = applications.filter(
    (application) => application.status === 'Shortlisted'
  ).length;

  const interviewCount = applications.filter(
    (application) => application.status === 'Interview'
  ).length;

  const stats = [
    {
      label: 'Total Applications',
      value: totalApplications,
      icon: Send,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      label: 'Shortlisted',
      value: shortlistedCount,
      icon: TrendingUp,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      label: 'Interviews Scheduled',
      value: interviewCount,
      icon: Award,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
    },
    {
      label: 'Saved Jobs',
      value: savedJobsCount,
      icon: Bookmark,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back,{' '}
            <span className="gradient-text">
              {user?.name || 'User'}
            </span>{' '}
            👋
          </h1>

          <p className="text-xs text-slate-400 mt-1">
            Here is your job application status and career workspace overview.
          </p>
        </div>

        <Link to="/jobs">
          <Button size="sm" icon={Plus}>
            Find New Jobs
          </Button>
        </Link>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;

          return (
            <Card
              key={idx}
              padding="p-5"
              className="flex items-center justify-between"
            >
              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-medium">
                  {stat.label}
                </p>

                <p className="text-2xl font-extrabold text-white">
                  {stat.value}
                </p>
              </div>

              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${stat.bg} ${stat.color}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Recent Applications */}
        <div className="lg:col-span-2 space-y-4">

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Send className="w-4 h-4 text-brand-400" />
              <span>Recent Applications</span>
            </h3>

            <Link
              to="/applications"
              className="text-xs text-brand-400 hover:underline flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {applications.length === 0 ? (
            <EmptyState
              title="No applications submitted yet"
              description="Browse available job listings and submit your first application to track progress here."
              actionLabel="Explore Jobs"
              onAction={() => {}}
            />
          ) : (
            <Card padding="p-0" className="overflow-x-auto">
              <table className="w-full text-left text-xs">

                <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4">
                      Role & Company
                    </th>

                    <th className="py-3.5 px-4">
                      Job Type
                    </th>

                    <th className="py-3.5 px-4">
                      Status
                    </th>

                    <th className="py-3.5 px-4 text-right">
                      Applied
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800/60">

                  {applications.slice(0, 5).map((application) => {
                    const job = application.job;

                    return (
                      <tr
                        key={application._id}
                        className="hover:bg-slate-900/40 transition-colors"
                      >

                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-white text-xs">
                            {job?.title || 'Unknown Job'}
                          </p>

                          <p className="text-slate-400 text-[11px]">
                            {job?.company || 'Unknown Company'}
                            {' • '}
                            {job?.location || 'Not specified'}
                          </p>
                        </td>

                        <td className="py-3.5 px-4">
                          <Badge
                            variant={job?.employmentType || 'Full-time'}
                          >
                            {job?.employmentType || 'Full-time'}
                          </Badge>
                        </td>

                        <td className="py-3.5 px-4">
                          <Badge variant={application.status}>
                            {application.status}
                          </Badge>
                        </td>

                        <td className="py-3.5 px-4 text-right text-slate-400 font-mono text-[11px]">
                          {application.appliedAt
                            ? new Date(
                                application.appliedAt
                              ).toLocaleDateString()
                            : 'N/A'}
                        </td>

                      </tr>
                    );
                  })}

                </tbody>
              </table>
            </Card>
          )}
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">

          <h3 className="text-lg font-bold text-white">
            Quick Actions
          </h3>

          <Card padding="p-5" className="space-y-3">

            <Link
              to="/resumes"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all text-xs font-semibold text-slate-200 group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>

                <span>Upload / Update Resume</span>
              </div>

              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </Link>

            <Link
              to="/profile"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all text-xs font-semibold text-slate-200 group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>

                <span>Edit Profile Skills</span>
              </div>

              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </Link>

            <Link
              to="/jobs"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all text-xs font-semibold text-slate-200 group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Search className="w-4 h-4" />
                </div>

                <span>Search Remote Jobs</span>
              </div>

              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </Link>

          </Card>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;