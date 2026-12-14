import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  MapPin,
  Briefcase,
  IndianRupee,
  Calendar,
  Building2,
  Bookmark,
  BookmarkCheck,
  Send,
} from 'lucide-react';

import API from '../services/api';

import Card from '../components/Card';
import Badge from '../components/Badge';
import LoadingSpinner from '../components/LoadingSpinner';

import toast from 'react-hot-toast';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [applying, setApplying] = useState(false);

  // ================================
  // Load Job Details
  // ================================
  const loadJob = async () => {
    try {
      setLoading(true);

      const { data } = await API.get(`/jobs/${id}`);

      setJob(data.data);
    } catch (error) {
      console.error('Job details error:', error);

      toast.error(
        error.response?.data?.error ||
          error.response?.data?.message ||
          'Failed to load job details'
      );

      navigate('/jobs');
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // Check Saved Status
  // ================================
  const checkSavedStatus = async () => {
    try {
      const { data } = await API.get('/saved-jobs');

      const savedJobs = data.data || data.jobs || [];

      const exists = savedJobs.some((item) => {
        const savedJobId =
          item.job?._id ||
          item.jobId ||
          item._id;

        return String(savedJobId) === String(id);
      });

      setSaved(exists);
    } catch (error) {
      console.error('Saved job check error:', error);
    }
  };

  // ================================
  // Load Data
  // ================================
  useEffect(() => {
    if (id) {
      loadJob();
      checkSavedStatus();
    }
  }, [id]);

  // ================================
  // Save / Unsave Job
  // ================================
  const handleSave = async () => {
    try {
      if (saved) {
        await API.delete(`/saved-jobs/${id}`);

        setSaved(false);

        toast.success('Job removed from saved jobs');
      } else {
        await API.post(`/saved-jobs/${id}`);

        setSaved(true);

        toast.success('Job saved successfully');
      }
    } catch (error) {
      console.error('Save job error:', error);

      toast.error(
        error.response?.data?.error ||
          error.response?.data?.message ||
          'Unable to update saved job'
      );
    }
  };

  // ================================
  // Apply for Job
  // ================================
  const handleApply = async () => {
    try {
      setApplying(true);

      await API.post(`/applications/job/${id}`);

      toast.success('Application submitted successfully!');
    } catch (error) {
      console.error('Apply error:', error);

      toast.error(
        error.response?.data?.error ||
          error.response?.data?.message ||
          'Unable to apply for this job'
      );
    } finally {
      setApplying(false);
    }
  };

  // ================================
  // Loading State
  // ================================
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  // ================================
  // Job Not Found
  // ================================
  if (!job) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold">
          Job not found
        </h2>

        <button
          onClick={() => navigate('/jobs')}
          className="mt-4 px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Back to Jobs
        </button>
      </div>
    );
  }

  // ================================
  // Job Details UI
  // ================================
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Back Button */}
      <button
        onClick={() => navigate('/jobs')}
        className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
      >
        <ArrowLeft size={18} />
        Back to Jobs
      </button>

      {/* ================================
          Job Header
      ================================= */}
      <Card className="p-6 mb-6">

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

          {/* Company + Job Info */}
          <div className="flex gap-4">

            <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center">
              <Building2
                size={30}
                className="text-blue-600"
              />
            </div>

            <div>

              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                {job.title}
              </h1>

              <p className="text-lg text-gray-600 mt-1">
                {job.company}
              </p>

              <div className="flex flex-wrap gap-3 mt-3">

                {/* Location */}
                <span className="flex items-center gap-1 text-sm text-gray-600">
                  <MapPin size={16} />
                  {job.location || 'Not specified'}
                </span>

                {/* Employment Type */}
                <span className="flex items-center gap-1 text-sm text-gray-600">
                  <Briefcase size={16} />
                  {job.employmentType || 'Not specified'}
                </span>

                {/* Salary */}
                <span className="flex items-center gap-1 text-sm text-gray-600">
                  <IndianRupee size={16} />
                  {job.salaryRange || 'Not disclosed'}
                </span>

              </div>
            </div>
          </div>

          {/* ================================
              Action Buttons
          ================================= */}
          <div className="flex flex-wrap gap-3">

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
            >
              {saved ? (
                <>
                  <BookmarkCheck size={18} />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark size={18} />
                  Save
                </>
              )}
            </button>

            {/* Apply Button */}
            <button
              onClick={handleApply}
              disabled={applying}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send size={18} />

              {applying
                ? 'Applying...'
                : 'Apply Now'}
            </button>

          </div>

        </div>
      </Card>

      {/* ================================
          Main Content
      ================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ================================
            LEFT SIDE
        ================================= */}
        <div className="lg:col-span-2 space-y-6">

          {/* Job Description */}
          <Card className="p-6">

            <h2 className="text-xl font-semibold mb-4">
              Job Description
            </h2>

            <p className="text-gray-700 leading-7 whitespace-pre-line">
              {job.description}
            </p>

          </Card>

          {/* Required Skills */}
          <Card className="p-6">

            <h2 className="text-xl font-semibold mb-4">
              Required Skills
            </h2>

            <div className="flex flex-wrap gap-2">

              {job.requiredSkills?.length > 0 ? (
                job.requiredSkills.map(
                  (skill, index) => (
                    <Badge key={index}>
                      {skill}
                    </Badge>
                  )
                )
              ) : (
                <p className="text-gray-500">
                  No specific skills listed.
                </p>
              )}

            </div>

          </Card>

        </div>

        {/* ================================
            RIGHT SIDE
        ================================= */}
        <div>

          <Card className="p-6">

            <h2 className="text-xl font-semibold mb-5">
              Job Information
            </h2>

            <div className="space-y-5">

              {/* Experience */}
              <div>
                <p className="text-sm text-gray-500">
                  Experience Level
                </p>

                <p className="font-medium mt-1">
                  {job.experienceLevel ||
                    'Not specified'}
                </p>
              </div>

              {/* Employment */}
              <div>
                <p className="text-sm text-gray-500">
                  Employment Type
                </p>

                <p className="font-medium mt-1">
                  {job.employmentType ||
                    'Not specified'}
                </p>
              </div>

              {/* Location */}
              <div>
                <p className="text-sm text-gray-500">
                  Location
                </p>

                <p className="font-medium mt-1">
                  {job.location ||
                    'Not specified'}
                </p>
              </div>

              {/* Salary */}
              <div>
                <p className="text-sm text-gray-500">
                  Salary
                </p>

                <p className="font-medium mt-1">
                  {job.salaryRange ||
                    'Not disclosed'}
                </p>
              </div>

              {/* Deadline */}
              {job.applicationDeadline && (
                <div>

                  <p className="text-sm text-gray-500">
                    Application Deadline
                  </p>

                  <p className="font-medium mt-1 flex items-center gap-2">
                    <Calendar size={16} />

                    {new Date(
                      job.applicationDeadline
                    ).toLocaleDateString()}
                  </p>

                </div>
              )}

            </div>

          </Card>

        </div>

      </div>

    </div>
  );
};

export default JobDetails;