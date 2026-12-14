import React, { useEffect, useState } from 'react';
import {
  Users,
  Briefcase,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  UserCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';

import API from '../services/api';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminAnalytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      const response = await API.get('/admin/analytics');

      setStats(response.data.data);
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          'Failed to load analytics'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!stats) {
    return (
      <div className="text-center text-slate-400 py-10">
        No analytics data available.
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
    },
    {
      title: 'Total Jobs',
      value: stats.totalJobs,
      icon: Briefcase,
    },
    {
      title: 'Applications',
      value: stats.totalApplications,
      icon: FileText,
    },
    {
      title: 'Shortlisted',
      value: stats.shortlisted,
      icon: UserCheck,
    },
    {
      title: 'Interviews',
      value: stats.interviews,
      icon: Clock,
    },
    {
      title: 'Selected',
      value: stats.selected,
      icon: CheckCircle,
    },
    {
      title: 'Rejected',
      value: stats.rejected,
      icon: XCircle,
    },
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Admin Analytics
        </h1>

        <p className="text-slate-400 mt-2">
          Overview of CareerPilot platform activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Card
              key={card.title}
              padding="p-5"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-400">
                    {card.title}
                  </p>

                  <h2 className="text-3xl font-bold text-white mt-2">
                    {card.value}
                  </h2>
                </div>

                <div className="p-3 rounded-xl bg-slate-800">
                  <Icon
                    size={24}
                    className="text-brand-400"
                  />
                </div>

              </div>
            </Card>
          );
        })}

      </div>

      {/* Application Summary */}
      <Card padding="p-6">

        <h2 className="text-xl font-bold text-white mb-5">
          Application Overview
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="p-4 rounded-xl bg-slate-800">
            <p className="text-sm text-slate-400">
              Applied
            </p>

            <p className="text-2xl font-bold text-white mt-1">
              {Math.max(
                stats.totalApplications -
                  stats.shortlisted -
                  stats.interviews -
                  stats.selected -
                  stats.rejected,
                0
              )}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800">
            <p className="text-sm text-slate-400">
              Shortlisted
            </p>

            <p className="text-2xl font-bold text-white mt-1">
              {stats.shortlisted}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800">
            <p className="text-sm text-slate-400">
              Interview
            </p>

            <p className="text-2xl font-bold text-white mt-1">
              {stats.interviews}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800">
            <p className="text-sm text-slate-400">
              Selected
            </p>

            <p className="text-2xl font-bold text-white mt-1">
              {stats.selected}
            </p>
          </div>

        </div>

      </Card>

    </div>
  );
};

export default AdminAnalytics;