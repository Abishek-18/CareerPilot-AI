
import React, { useEffect, useState } from 'react';

import {
  MapPin,
  Clock3,
  Bookmark,
  Trash2,
} from 'lucide-react';

import toast from 'react-hot-toast';

import API from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import LoadingSpinner from '../components/LoadingSpinner';
import Button from '../components/Button';

const SavedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch saved jobs
  const loadSavedJobs = async () => {
    try {
      setLoading(true);

      const response = await API.get('/saved-jobs');

      setJobs(response.data.data || []);
    } catch (error) {
      console.error('Load saved jobs error:', error);

      toast.error(
        error.response?.data?.message ||
        'Failed to load saved jobs'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSavedJobs();
  }, []);

  // Remove saved job
  const removeSavedJob = async (jobId) => {
    try {
      await API.delete(`/saved-jobs/${jobId}`);

      setJobs((previousJobs) =>
        previousJobs.filter(
          (job) => job._id !== jobId
        )
      );

      toast.success('Job removed from saved jobs');
    } catch (error) {
      console.error('Remove saved job error:', error);

      toast.error(
        error.response?.data?.message ||
        'Failed to remove job'
      );
    }
  };

  // Loading state
  if (loading) {
    return (
      <LoadingSpinner
        size="lg"
        label="Loading saved jobs..."
      />
    );
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <p className="text-brand-400 text-xs font-semibold uppercase tracking-widest">
          Your Bookmarks
        </p>

        <h1 className="text-3xl font-extrabold text-white mt-2">
          Saved Jobs
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Jobs you saved for applying later.
        </p>
      </div>

      {/* Empty State */}
      {jobs.length === 0 ? (
        <Card padding="p-8">
          <div className="text-center">

            <Bookmark
              size={40}
              className="mx-auto text-slate-500 mb-3"
            />

            <h2 className="text-lg font-semibold text-white">
              No Saved Jobs
            </h2>

            <p className="text-slate-400 text-sm mt-2">
              You have not saved any jobs yet.
            </p>

          </div>
        </Card>
      ) : (

        /* Saved Jobs Grid */
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {jobs.map((job) => (

            <Card
              key={job._id}
              padding="p-6"
              className="hover:border-brand-500/40 transition-colors"
            >

              {/* Job Header */}
              <div className="flex items-start justify-between gap-3">

                <div>
                  <h2 className="text-white font-bold text-lg">
                    {job.title}
                  </h2>

                  <p className="text-slate-400 text-sm mt-1">
                    {job.company}
                  </p>
                </div>

                {job.employmentType && (
                  <Badge variant={job.employmentType}>
                    {job.employmentType}
                  </Badge>
                )}

              </div>

              {/* Job Details */}
              <div className="flex flex-wrap gap-4 text-xs text-slate-400 mt-5">

                <span className="flex items-center gap-1">
                  <MapPin size={14} />

                  {job.location || 'Not specified'}
                </span>

                <span className="flex items-center gap-1">
                  <Clock3 size={14} />

                  {job.experienceLevel || 'Fresher'}
                </span>

              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 mt-4 line-clamp-3">
                {job.description || 'No description available'}
              </p>

              {/* Skills */}
              {job.requiredSkills &&
                job.requiredSkills.length > 0 && (

                <div className="flex flex-wrap gap-2 mt-4">

                  {job.requiredSkills.map((skill, index) => (

                    <span
                      key={`${skill}-${index}`}
                      className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300"
                    >
                      {skill}
                    </span>

                  ))}

                </div>
              )}

              {/* Footer */}
              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">

                <span className="text-xs text-slate-500">
                  {job.salaryRange || 'Salary not disclosed'}
                </span>

                <Button
                  variant="danger"
                  size="sm"
                  icon={Trash2}
                  onClick={() => removeSavedJob(job._id)}
                >
                  Remove
                </Button>

              </div>

            </Card>

          ))}

        </div>
      )}

    </div>
  );
};

export default SavedJobs;