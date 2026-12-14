import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  User,
  Mail,
  MapPin,
  Calendar,
  RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';

import API from '../services/api';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadApplications = async () => {
    try {
      setLoading(true);

      const { data } = await API.get('/applications');

      setApplications(data.data || []);
    } catch (error) {
      console.error('Admin applications error:', error);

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

  const updateStatus = async (applicationId, newStatus) => {
    try {
      setUpdatingId(applicationId);

      const { data } = await API.patch(
        `/applications/${applicationId}/status`,
        {
          status: newStatus,
        }
      );

      setApplications((prevApplications) =>
        prevApplications.map((application) =>
          application._id === applicationId
            ? {
                ...application,
                status: data.data?.status || newStatus,
              }
            : application
        )
      );

      toast.success('Application status updated');
    } catch (error) {
      console.error('Status update error:', error);

      toast.error(
        error.response?.data?.error ||
          error.response?.data?.message ||
          'Failed to update status'
      );
    } finally {
      setUpdatingId(null);
    }
  };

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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Application Management
          </h1>

          <p className="text-gray-600 mt-2">
            Review and manage candidate job applications.
          </p>
        </div>

        <button
          onClick={loadApplications}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Empty State */}
      {applications.length === 0 ? (
        <Card className="p-10 text-center">
          <Briefcase
            size={48}
            className="mx-auto text-gray-400 mb-4"
          />

          <h2 className="text-xl font-semibold text-gray-800">
            No Applications Found
          </h2>

          <p className="text-gray-500 mt-2">
            Candidates have not submitted any applications yet.
          </p>
        </Card>
      ) : (
        <div className="space-y-5">

          {applications.map((application) => {
            const job = application.job;
            const candidate = application.candidate;

            return (
              <Card
                key={application._id}
                className="p-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                  {/* Candidate Information */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
                      Candidate
                    </h3>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User size={17} className="text-gray-500" />

                        <span className="font-semibold text-gray-900">
                          {candidate?.name || 'Unknown Candidate'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={16} />

                        <span>
                          {candidate?.email || 'No email'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Job Information */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
                      Job
                    </h3>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Briefcase
                          size={17}
                          className="text-gray-500"
                        />

                        <span className="font-semibold text-gray-900">
                          {job?.title || 'Unknown Job'}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600">
                        {job?.company || 'Unknown Company'}
                      </p>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin size={16} />

                        <span>
                          {job?.location || 'Not specified'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Application Information */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
                      Application
                    </h3>

                    <div className="space-y-3">

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={16} />

                        <span>
                          {application.appliedAt
                            ? new Date(
                                application.appliedAt
                              ).toLocaleDateString()
                            : 'N/A'}
                        </span>
                      </div>

                      {/* Current Status */}
                      <span
                        className={`inline-block px-3 py-1.5 rounded-full text-sm font-medium ${getStatusClass(
                          application.status
                        )}`}
                      >
                        {application.status}
                      </span>

                      {/* Status Dropdown */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Update Status
                        </label>

                        <select
                          value={application.status}
                          disabled={updatingId === application._id}
                          onChange={(e) =>
                            updateStatus(
                              application._id,
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="Applied">
                            Applied
                          </option>

                          <option value="Shortlisted">
                            Shortlisted
                          </option>

                          <option value="Interview">
                            Interview
                          </option>

                          <option value="Selected">
                            Selected
                          </option>

                          <option value="Rejected">
                            Rejected
                          </option>
                        </select>
                      </div>

                    </div>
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

export default AdminApplications;