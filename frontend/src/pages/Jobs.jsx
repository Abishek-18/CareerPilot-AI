
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BriefcaseBusiness,
  MapPin,
  Search,
  SlidersHorizontal,
  Clock3,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
import API from '../services/api';
import Card from '../components/Card';
import Badge from '../components/Badge';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    experienceLevel: '',
    employmentType: '',
  });

  const [loading, setLoading] = useState(true);
  const [savingJobId, setSavingJobId] = useState(null);
  const [error, setError] = useState('');

  // Load all jobs
  const loadJobs = async () => {
    try {
      setLoading(true);
      setError('');

      const { data } = await API.get('/jobs', {
        params: filters,
      });

      setJobs(data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load jobs. Start the backend and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Load saved jobs
  const loadSavedJobs = async () => {
    try {
      const { data } = await API.get('/saved-jobs');

      const savedJobs = data.data || data.savedJobs || [];

      const ids = savedJobs.map((job) => job._id);

      setSavedJobIds(ids);
    } catch (err) {
      console.log('Saved jobs could not be loaded');
    }
  };

  useEffect(() => {
    loadJobs();
    loadSavedJobs();
  }, []);

  // Search and filter
  const submitSearch = (e) => {
    e.preventDefault();
    loadJobs();
  };

  // Apply to job
  const applyToJob = async (jobId) => {
    try {
      const { data } = await API.post(`/applications/job/${jobId}`);

      toast.success(data.message || 'Application submitted successfully');
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Could not apply to this job'
      );
    }
  };

  // Save or unsave job
  const toggleSaveJob = async (jobId) => {
    try {
      setSavingJobId(jobId);

      const isSaved = savedJobIds.includes(jobId);

      if (isSaved) {
        await API.delete(`/saved-jobs/${jobId}`);

        setSavedJobIds((previousIds) =>
          previousIds.filter((id) => id !== jobId)
        );

        toast.success('Job removed from saved jobs');
      } else {
        await API.post(`/saved-jobs/${jobId}`);

        setSavedJobIds((previousIds) => [...previousIds, jobId]);

        toast.success('Job saved successfully');
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Unable to update saved job'
      );
    } finally {
      setSavingJobId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-brand-400 text-xs font-semibold uppercase tracking-widest">
          Career opportunities
        </p>

        <h1 className="text-3xl font-extrabold text-white mt-2">
          Browse Jobs
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Discover roles that match your career goals.
        </p>
      </div>

      {/* Search and Filters */}
      <Card padding="p-4">
        <form
          onSubmit={submitSearch}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {/* Search */}
          <div className="lg:col-span-2 flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-700 px-3">
            <Search className="w-4 h-4 text-slate-500" />

            <input
              value={filters.search}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  search: e.target.value,
                })
              }
              placeholder="Search role, company or skill"
              className="w-full bg-transparent py-3 text-sm text-white outline-none"
            />
          </div>

          {/* Location */}
          <input
            value={filters.location}
            onChange={(e) =>
              setFilters({
                ...filters,
                location: e.target.value,
              })
            }
            placeholder="Location"
            className="rounded-xl bg-slate-900 border border-slate-700 px-3 py-3 text-sm text-white outline-none"
          />

          {/* Experience */}
          <select
            value={filters.experienceLevel}
            onChange={(e) =>
              setFilters({
                ...filters,
                experienceLevel: e.target.value,
              })
            }
            className="rounded-xl bg-slate-900 border border-slate-700 px-3 py-3 text-sm text-white outline-none"
          >
            <option value="">Experience</option>
            <option value="Fresher">Fresher</option>
            <option value="Junior">Junior</option>
            <option value="Mid-level">Mid-level</option>
            <option value="Senior">Senior</option>
          </select>

          {/* Employment Type */}
          <select
            value={filters.employmentType}
            onChange={(e) =>
              setFilters({
                ...filters,
                employmentType: e.target.value,
              })
            }
            className="rounded-xl bg-slate-900 border border-slate-700 px-3 py-3 text-sm text-white outline-none"
          >
            <option value="">Job Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>

          {/* Search Button */}
          <button
            type="submit"
            className="rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold px-4 py-3 flex items-center justify-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Search
          </button>
        </form>
      </Card>

      {/* Job Results */}
      {loading ? (
        <LoadingSpinner size="lg" label="Loading jobs..." />
      ) : error ? (
        <Card padding="p-6">
          <p className="text-red-400 text-sm">{error}</p>
        </Card>
      ) : jobs.length === 0 ? (
        <Card padding="p-8">
          <p className="text-slate-400 text-center">
            No jobs found. Admin can create the first listing.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {jobs.map((job) => {
            const isSaved = savedJobIds.includes(job._id);
            const isSaving = savingJobId === job._id;

            return (
              <Card
                key={job._id}
                padding="p-6"
                className="hover:border-brand-500/40 transition-colors"
              >
                {/* Job Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center">
                      <BriefcaseBusiness className="w-5 h-5" />
                    </div>

                    <div>
                      <h2 className="text-white font-bold">
                        {job.title}
                      </h2>

                      <p className="text-slate-400 text-sm">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  <Badge variant={job.employmentType}>
                    {job.employmentType}
                  </Badge>
                </div>

                {/* Job Information */}
                <div className="flex flex-wrap gap-3 text-xs text-slate-400 mt-5">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock3 className="w-3.5 h-3.5" />
                    {job.experienceLevel}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 mt-4 line-clamp-3">
                  {job.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {(job.requiredSkills || []).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Footer Buttons */}
                <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    {job.salaryRange || 'Salary not disclosed'}
                  </span>

                  <div className="flex items-center gap-2">
                    {/* Save Button */}
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => toggleSaveJob(job._id)}
                      title={isSaved ? 'Remove saved job' : 'Save job'}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold flex items-center gap-1 transition-colors ${
                        isSaved
                          ? 'border-brand-500 text-brand-400 bg-brand-500/10'
                          : 'border-slate-600 text-slate-300 hover:border-brand-500 hover:text-brand-400'
                      }`}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}

                      {isSaving
                        ? 'Saving...'
                        : isSaved
                        ? 'Saved'
                        : 'Save'}
                    </button>

                    {/* Apply Button */}
                    <button
                      type="button"
                      onClick={() => applyToJob(job._id)}
                      className="rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-4 py-2"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}