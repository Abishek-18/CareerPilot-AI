import React, { useRef, useState } from 'react';
import {
  User,
  Save,
  Plus,
  Trash2,
  Camera,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';

import { useAuth } from '../context/AuthContext';
import API from '../services/api';

import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const fileInputRef = useRef(null);

  const [name, setName] = useState(user?.name || '');

  const [skills, setSkills] = useState(
    user?.skills ? user.skills.join(', ') : ''
  );

  const [education, setEducation] = useState(
    user?.education || [
      {
        institution: '',
        degree: '',
        fieldOfStudy: '',
        startYear: '',
        endYear: '',
      },
    ]
  );

  const [experience, setExperience] = useState(
    user?.experience || [
      {
        title: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    ]
  );

  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [profileImage, setProfileImage] = useState(
    user?.profileImage || ''
  );

  const getImageUrl = (image) => {
    if (!image) return '';

    if (image.startsWith('http')) {
      return image;
    }

    return `http://localhost:5000${image}`;
  };

  // ---------------- PROFILE IMAGE ----------------

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      toast.error('Only JPG and PNG images are allowed');
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size must be less than 2MB');
      e.target.value = '';
      return;
    }

    const formData = new FormData();
    formData.append('profileImage', file);

    try {
      setImageUploading(true);

      const response = await API.post(
        '/profile/image',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      const uploadedImage = response.data.profileImage;

      setProfileImage(uploadedImage);

      toast.success('Profile image updated successfully');
    } catch (error) {
      console.error('Profile Image Upload Error:', error);

      toast.error(
        error.response?.data?.message ||
          'Failed to upload profile image'
      );
    } finally {
      setImageUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteImage = async () => {
    try {
      setImageUploading(true);

      await API.delete('/profile/image');

      setProfileImage('');

      toast.success('Profile image removed');
    } catch (error) {
      console.error('Profile Image Delete Error:', error);

      toast.error(
        error.response?.data?.message ||
          'Failed to delete profile image'
      );
    } finally {
      setImageUploading(false);
    }
  };

  // ---------------- EDUCATION ----------------

  const handleEducationChange = (index, field, value) => {
    const updated = [...education];

    updated[index][field] = value;

    setEducation(updated);
  };

  const addEducation = () => {
    setEducation([
      ...education,
      {
        institution: '',
        degree: '',
        fieldOfStudy: '',
        startYear: '',
        endYear: '',
      },
    ]);
  };

  const removeEducation = (index) => {
    setEducation(
      education.filter((_, i) => i !== index)
    );
  };

  // ---------------- EXPERIENCE ----------------

  const handleExperienceChange = (index, field, value) => {
    const updated = [...experience];

    updated[index][field] = value;

    setExperience(updated);
  };

  const addExperience = () => {
    setExperience([
      ...experience,
      {
        title: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    ]);
  };

  const removeExperience = (index) => {
    setExperience(
      experience.filter((_, i) => i !== index)
    );
  };

  // ---------------- SAVE PROFILE ----------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      await updateProfile({
        name,
        skills: skills
          .split(',')
          .map((skill) => skill.trim())
          .filter(Boolean),
        education,
        experience,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      {/* PAGE HEADER */}

      <div>
        <h1 className="text-3xl font-bold text-white">
          My Profile
        </h1>

        <p className="text-sm text-slate-400 mt-2">
          Update your personal information, skills,
          education and experience.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        {/* PROFILE IMAGE */}

        <Card padding="p-6">

          <div className="flex items-center gap-3 mb-6">
            <User className="text-brand-400" />

            <h2 className="text-lg font-bold text-white">
              Profile Photo
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">

            {/* IMAGE */}

            <div className="relative">

              {profileImage ? (
                <img
                  src={getImageUrl(profileImage)}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-slate-700"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-slate-800 border-4 border-slate-700 flex items-center justify-center">
                  <User
                    size={55}
                    className="text-slate-500"
                  />
                </div>
              )}

              {/* CAMERA BUTTON */}

              <button
                type="button"
                onClick={handleImageClick}
                disabled={imageUploading}
                className="absolute bottom-1 right-1 p-2 rounded-full bg-brand-500 text-white hover:bg-brand-600 transition disabled:opacity-50"
                title="Change profile photo"
              >
                <Camera size={17} />
              </button>

            </div>

            {/* ACTIONS */}

            <div className="space-y-3 text-center sm:text-left">

              <div>
                <h3 className="text-white font-semibold">
                  Profile Photo
                </h3>

                <p className="text-sm text-slate-400 mt-1">
                  JPG or PNG only. Maximum size 2MB.
                </p>
              </div>

              <div className="flex gap-3 justify-center sm:justify-start">

                <button
                  type="button"
                  onClick={handleImageClick}
                  disabled={imageUploading}
                  className="px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition disabled:opacity-50"
                >
                  {imageUploading
                    ? 'Uploading...'
                    : profileImage
                    ? 'Change Photo'
                    : 'Upload Photo'}
                </button>

                {profileImage && (
                  <button
                    type="button"
                    onClick={handleDeleteImage}
                    disabled={imageUploading}
                    className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/10 transition disabled:opacity-50"
                  >
                    <span className="flex items-center gap-2">
                      <X size={16} />
                      Remove
                    </span>
                  </button>
                )}

              </div>

            </div>

            {/* HIDDEN INPUT */}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/jpg"
              onChange={handleImageChange}
              className="hidden"
            />

          </div>

        </Card>

        {/* BASIC INFORMATION */}

        <Card
          padding="p-6"
          className="space-y-5"
        >

          <div className="flex items-center gap-3">
            <User className="text-brand-400" />

            <h2 className="text-lg font-bold text-white">
              Basic Information
            </h2>
          </div>

          <Input
            label="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          <Input
            label="Email"
            value={user?.email || ''}
            disabled
          />

          <div>

            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Skills
            </label>

            <textarea
              value={skills}
              onChange={(e) =>
                setSkills(e.target.value)
              }
              placeholder="Java, JavaScript, React, Node.js, SQL"
              rows="3"
              className="w-full rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
            />

            <p className="text-xs text-slate-500 mt-1">
              Separate skills using commas.
            </p>

          </div>

        </Card>

        {/* EDUCATION */}

        <Card
          padding="p-6"
          className="space-y-5"
        >

          <div className="flex items-center justify-between">

            <h2 className="text-lg font-bold text-white">
              Education
            </h2>

            <Button
              type="button"
              size="sm"
              onClick={addEducation}
              icon={Plus}
            >
              Add
            </Button>

          </div>

          {education.map((item, index) => (

            <div
              key={index}
              className="border border-slate-800 rounded-xl p-4 space-y-4"
            >

              <div className="flex justify-between items-center">

                <h3 className="text-sm font-semibold text-slate-300">
                  Education #{index + 1}
                </h3>

                {education.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeEducation(index)
                    }
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={17} />
                  </button>
                )}

              </div>

              <Input
                label="Institution"
                value={item.institution}
                onChange={(e) =>
                  handleEducationChange(
                    index,
                    'institution',
                    e.target.value
                  )
                }
                placeholder="Heritage Institute of Technology"
              />

              <Input
                label="Degree"
                value={item.degree}
                onChange={(e) =>
                  handleEducationChange(
                    index,
                    'degree',
                    e.target.value
                  )
                }
                placeholder="MCA"
              />

              <Input
                label="Field of Study"
                value={item.fieldOfStudy}
                onChange={(e) =>
                  handleEducationChange(
                    index,
                    'fieldOfStudy',
                    e.target.value
                  )
                }
                placeholder="Computer Applications"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <Input
                  label="Start Year"
                  type="number"
                  value={item.startYear}
                  onChange={(e) =>
                    handleEducationChange(
                      index,
                      'startYear',
                      e.target.value
                    )
                  }
                />

                <Input
                  label="End Year"
                  type="number"
                  value={item.endYear}
                  onChange={(e) =>
                    handleEducationChange(
                      index,
                      'endYear',
                      e.target.value
                    )
                  }
                />

              </div>

            </div>

          ))}

        </Card>

        {/* EXPERIENCE */}

        <Card
          padding="p-6"
          className="space-y-5"
        >

          <div className="flex items-center justify-between">

            <h2 className="text-lg font-bold text-white">
              Experience
            </h2>

            <Button
              type="button"
              size="sm"
              onClick={addExperience}
              icon={Plus}
            >
              Add
            </Button>

          </div>

          {experience.map((item, index) => (

            <div
              key={index}
              className="border border-slate-800 rounded-xl p-4 space-y-4"
            >

              <div className="flex justify-between items-center">

                <h3 className="text-sm font-semibold text-slate-300">
                  Experience #{index + 1}
                </h3>

                {experience.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      removeExperience(index)
                    }
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={17} />
                  </button>
                )}

              </div>

              <Input
                label="Job Title"
                value={item.title}
                onChange={(e) =>
                  handleExperienceChange(
                    index,
                    'title',
                    e.target.value
                  )
                }
                placeholder="Software Developer"
              />

              <Input
                label="Company"
                value={item.company}
                onChange={(e) =>
                  handleExperienceChange(
                    index,
                    'company',
                    e.target.value
                  )
                }
                placeholder="Company Name"
              />

              <Input
                label="Location"
                value={item.location}
                onChange={(e) =>
                  handleExperienceChange(
                    index,
                    'location',
                    e.target.value
                  )
                }
                placeholder="Kolkata / Remote"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <Input
                  label="Start Date"
                  type="date"
                  value={
                    item.startDate?.slice(0, 10) || ''
                  }
                  onChange={(e) =>
                    handleExperienceChange(
                      index,
                      'startDate',
                      e.target.value
                    )
                  }
                />

                <Input
                  label="End Date"
                  type="date"
                  value={
                    item.endDate?.slice(0, 10) || ''
                  }
                  onChange={(e) =>
                    handleExperienceChange(
                      index,
                      'endDate',
                      e.target.value
                    )
                  }
                />

              </div>

              <div>

                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Description
                </label>

                <textarea
                  value={item.description || ''}
                  onChange={(e) =>
                    handleExperienceChange(
                      index,
                      'description',
                      e.target.value
                    )
                  }
                  rows="4"
                  placeholder="Describe your responsibilities..."
                  className="w-full rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                />

              </div>

            </div>

          ))}

        </Card>

        {/* SAVE BUTTON */}

        <div className="flex justify-end">

          <Button
            type="submit"
            loading={saving}
            icon={Save}
          >
            Save Profile
          </Button>

        </div>

      </form>
    </div>
  );
};

export default Profile;