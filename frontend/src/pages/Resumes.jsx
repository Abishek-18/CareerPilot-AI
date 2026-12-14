import React, { useEffect, useState } from 'react';
import {
  FileText,
  Upload,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../services/api';
import Button from '../components/Button';
import Card from '../components/Card';

const Resumes = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchResume = async () => {
    try {
      const response = await API.get('/resumes');

      setResume(response.data.resume);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResume();
  }, []);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== 'application/pdf') {
      toast.error('Only PDF files are allowed');
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a PDF file');
      return;
    }

    const formData = new FormData();

    formData.append('resume', file);

    try {
      setUploading(true);

      const response = await API.post(
        '/resumes/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setResume(response.data.resume);
      setFile(null);

      toast.success('Resume uploaded successfully');
    } catch (error) {
      toast.error(
        error.response?.data?.error ||
          'Resume upload failed'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete your resume?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete('/resumes');

      setResume(null);

      toast.success('Resume deleted successfully');
    } catch (error) {
      toast.error(
        error.response?.data?.error ||
          'Failed to delete resume'
      );
    }
  };

  const getResumeUrl = () => {
    if (!resume?.fileUrl) return '#';

    if (resume.fileUrl.startsWith('http')) {
      return resume.fileUrl;
    }

    return `http://localhost:5000${resume.fileUrl}`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-white">
          Resume Manager
        </h1>

        <p className="text-slate-400 text-sm mt-2">
          Upload and manage your resume.
        </p>
      </div>

      {/* Upload */}
      <Card padding="p-6" className="space-y-6">

        <div className="flex items-center gap-3">

          <FileText
            className="text-brand-400"
            size={24}
          />

          <h2 className="text-lg font-bold text-white">
            {resume
              ? 'Replace Resume'
              : 'Upload Resume'}
          </h2>

        </div>

        <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center">

          <Upload
            className="mx-auto text-slate-400 mb-4"
            size={32}
          />

          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-400"
          />

          <p className="text-xs text-slate-500 mt-3">
            PDF only • Maximum size 5MB
          </p>

        </div>

        {file && (
          <p className="text-sm text-slate-300">
            Selected file: {file.name}
          </p>
        )}

        <Button
          type="button"
          onClick={handleUpload}
          isLoading={uploading}
          disabled={!file}
          icon={Upload}
          fullWidth
        >
          {resume
            ? 'Replace Resume'
            : 'Upload Resume'}
        </Button>

      </Card>

      {/* Current Resume */}
      {!loading && resume && (

        <Card
          padding="p-6"
          className="space-y-4"
        >

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-lg font-bold text-white">
                Current Resume
              </h2>

              <p className="text-sm text-slate-300 mt-2">
                {resume.fileName}
              </p>

            </div>

            <FileText
              className="text-brand-400"
              size={28}
            />

          </div>

          <div className="flex gap-3">

            <a
              href={getResumeUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-500 text-white text-sm"
            >
              View Resume
              <ExternalLink size={16} />
            </a>

            <button
              onClick={handleDelete}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm"
            >
              <Trash2 size={16} />
              Delete
            </button>

          </div>

        </Card>

      )}

    </div>
  );
};

export default Resumes;