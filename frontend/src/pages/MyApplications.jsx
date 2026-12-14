import React, { useEffect, useState } from 'react';
import { Briefcase, MapPin, Calendar, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import API from '../services/api';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import Badge from '../components/Badge';
import toast from 'react-hot-toast';

const MyApplications = () => {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // Load My Applications
  // ==========================================
  const loadApplications = async () => {
    try {
      setLoading(true);

      const { data } = await API.get('/applications/my');

      setApplications(data.data || []);
    } catch (error) {
      console.error('Applications error:', error);

      toast.error(
        error.response?.data?.error ||
          error.response?.data?.message ||
          'Failed to load applications'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  // ==========================================
  // Status Badge
  // ==========================================
  const getStatusClass = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-700';

      case 'Shortlisted':
        return 'bg-purple-100 text-purple-700';

      case 'Interview':
        return 'bg-yellow-100 text-yellow-700';

      case 'Selected':
        return 'bg-green-100 text-green-700';

      case 'Rejected':
        return 'bg-red-100 text-red-700';

      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  // ==========================================
  // Loading
  // ==========================================
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          My Applications
        </h1>

        <p className="text-gray-600 mt-2">
          Track all your job applications in one place.
        </p>
      </div>

      {/* Empty State */}
      {applications.length === 0 ? (
        <Card className="p-10 text-center">

          <Briefcase
            size={48}
            className="mx-auto text-gray-400 mb-4"
          />

          <h2 className="text-xl font-semibold text-gray-800">
            No Applications Yet
          </h2>

          <p className="text-gray-500 mt-2">
            You haven't applied for any jobs yet.
          </p>

          <button
            onClick={() => navigate('/jobs')}
            className="mt-5 px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Browse Jobs
          </button>

        </Card>
      ) : (
        <div className="space-y-5">

          {applications.map((application) => {

            const job = application.job;

            return (
              <Card
                key={application._id}
                className="p-6"
              >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                  {/* Job Info */}
                  <div>

                    <h2 className="text-xl font-semibold text-gray-900">
                      {job?.title || 'Job Title'}
                    </h2>

                    <p className="text-gray-600 mt-1">
                      {job?.company || 'Company'}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">

                      <span className="flex items-center gap-1">
                        <MapPin size={16} />
                        {job?.location || 'Not specified'}
                      </span>

                      <span className="flex items-center gap-1">
                        <Briefcase size={16} />
                        {job?.employmentType || 'Not specified'}
                      </span>

                      <span className="flex items-center gap-1">
                        <Calendar size={16} />

                        {application.appliedAt
                          ? new Date(
                              application.appliedAt
                            ).toLocaleDateString()
                          : 'N/A'}
                      </span>

                    </div>

                  </div>

                  {/* Status + View */}
                  <div className="flex items-center gap-4">

                    <span
                      className={`px-3 py-1.5 rounded-full text-sm font-medium ${getStatusClass(
                        application.status
                      )}`}
                    >
                      {application.status}
                    </span>

                    {job?._id && (
                      <button
                        onClick={() =>
                          navigate(`/jobs/${job._id}`)
                        }
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                      >
                        <Eye size={17} />
                        View Job
                      </button>
                    )}

                  </div>

                </div>

              </Card>
            );
          })}

        </div>
      )}

    </div>
  );
};

export default MyApplications;