import React, { useEffect, useState } from 'react';
import { BriefcaseBusiness, Plus, Trash2, Edit3 } from 'lucide-react';
import toast from 'react-hot-toast';

import API from '../services/api';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    salaryRange: '',
    employmentType: 'Full-time',
    experienceLevel: 'Fresher',
    requiredSkills: '',
  });

  const loadJobs = async () => {
    try {
      setLoading(true);

      const { data } = await API.get('/jobs');

      setJobs(data.data || data.jobs || []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to load jobs'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      title: '',
      company: '',
      location: '',
      description: '',
      salaryRange: '',
      employmentType: 'Full-time',
      experienceLevel: 'Fresher',
      requiredSkills: '',
    });

    setEditingJob(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        requiredSkills: form.requiredSkills
          .split(',')
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      if (editingJob) {
        await API.put(`/jobs/${editingJob._id}`, payload);
        toast.success('Job updated successfully');
      } else {
        await API.post('/jobs', payload);
        toast.success('Job created successfully');
      }

      resetForm();
      loadJobs();
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to save job'
      );
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);

    setForm({
      title: job.title || '',
      company: job.company || '',
      location: job.location || '',
      description: job.description || '',
      salaryRange: job.salaryRange || '',
      employmentType: job.employmentType || 'Full-time',
      experienceLevel: job.experienceLevel || 'Fresher',
      requiredSkills: Array.isArray(job.requiredSkills)
        ? job.requiredSkills.join(', ')
        : '',
    });

    setShowForm(true);
  };

  const handleDelete = async (jobId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this job?'
    );

    if (!confirmed) return;

    try {
      await API.delete(`/jobs/${jobId}`);

      toast.success('Job deleted successfully');

      setJobs((previousJobs) =>
        previousJobs.filter((job) => job._id !== jobId)
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Unable to delete job'
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-brand-400 text-xs font-semibold uppercase tracking-widest">
            Administration
          </p>

          <h1 className="text-3xl font-extrabold text-white mt-2">
            Manage Jobs
          </h1>

          <p className="text-slate-400 text-sm mt-1">
            Create, edit and manage job listings.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingJob(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-500 px-4 py-3 text-sm font-semibold text-white"
        >
          <Plus className="w-4 h-4" />
          Add Job
        </button>
      </div>

      {/* Create / Edit Form */}
      {showForm && (
        <Card padding="p-6">
          <h2 className="text-xl font-bold text-white mb-5">
            {editingJob ? 'Edit Job' : 'Create Job'}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Job Title"
              required
              className="input-style"
            />

            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Company"
              required
              className="input-style"
            />

            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Location"
              required
              className="input-style"
            />

            <input
              name="salaryRange"
              value={form.salaryRange}
              onChange={handleChange}
              placeholder="Salary Range"
              className="input-style"
            />

            <select
              name="employmentType"
              value={form.employmentType}
              onChange={handleChange}
              className="input-style"
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>

            <select
              name="experienceLevel"
              value={form.experienceLevel}
              onChange={handleChange}
              className="input-style"
            >
              <option value="Fresher">Fresher</option>
              <option value="Junior">Junior</option>
              <option value="Mid-level">Mid-level</option>
              <option value="Senior">Senior</option>
            </select>

            <input
              name="requiredSkills"
              value={form.requiredSkills}
              onChange={handleChange}
              placeholder="Skills: React, Node.js, MongoDB"
              className="input-style md:col-span-2"
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Job Description"
              required
              rows="5"
              className="input-style md:col-span-2"
            />

            <div className="flex gap-3 md:col-span-2">
              <button
                type="submit"
                className="rounded-xl bg-brand-600 hover:bg-brand-500 px-5 py-3 text-sm font-semibold text-white"
              >
                {editingJob ? 'Update Job' : 'Create Job'}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Job List */}
      {loading ? (
        <LoadingSpinner size="lg" label="Loading jobs..." />
      ) : jobs.length === 0 ? (
        <Card padding="p-8">
          <div className="text-center">
            <BriefcaseBusiness className="w-10 h-10 text-slate-600 mx-auto" />

            <p className="text-slate-400 mt-3">
              No jobs created yet.
            </p>

            <p className="text-slate-500 text-sm mt-1">
              Click "Add Job" to create your first listing.
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {jobs.map((job) => (
            <Card key={job._id} padding="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {job.title}
                  </h2>

                  <p className="text-slate-400 text-sm mt-1">
                    {job.company}
                  </p>
                </div>

                <BriefcaseBusiness className="w-5 h-5 text-brand-400" />
              </div>

              <div className="text-sm text-slate-400 mt-4 space-y-1">
                <p>📍 {job.location}</p>
                <p>💼 {job.employmentType}</p>
                <p>🎓 {job.experienceLevel}</p>
                {job.salaryRange && <p>💰 {job.salaryRange}</p>}
              </div>

              <p className="text-sm text-slate-300 mt-4 line-clamp-3">
                {job.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {(job.requiredSkills || []).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex justify-end gap-2 mt-5 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => handleEdit(job)}
                  className="flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(job._id)}
                  className="flex items-center gap-1 rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminJobs;