const Job = require('../models/Job');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res) => {
  try {
    const { search, location, experienceLevel, employmentType } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { requiredSkills: { $regex: search, $options: 'i' } },
      ];
    }

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    if (experienceLevel) {
      filter.experienceLevel = experienceLevel;
    }

    if (employmentType) {
      filter.employmentType = employmentType;
    }

    const jobs = await Job.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error('[Get Jobs Error]', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch jobs',
    });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Private
// const getJobById = async (req, res) => {
//   try {
//     const job = await Job.findById(req.params.id)
//       .populate('createdBy', 'name email');

//     if (!job) {
//       return res.status(404).json({
//         success: false,
//         message: 'Job not found',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: job,
//     });
//   } catch (error) {
//     console.error('[Get Job Error]', error);

//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch job',
//     });
//   }
// };

const getJobById = async (req, res) => {
  try {
    console.log('GET JOB ID:', req.params.id);

    const job = await Job.findById(req.params.id)
      .populate('createdBy', 'name email');

    console.log('FOUND JOB:', job);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: job,
    });

  } catch (error) {
    console.error('[Get Job Error]', error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create job
// @route   POST /api/jobs
// @access  Admin
const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      description,
      employmentType,
      experienceLevel,
      salaryRange,
      requiredSkills,
      applicationDeadline,
    } = req.body;

    if (!title || !company || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title, company and description are required',
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      description,
      employmentType,
      experienceLevel,
      salaryRange,
      requiredSkills: Array.isArray(requiredSkills)
        ? requiredSkills
        : [],
      applicationDeadline,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      data: job,
    });
  } catch (error) {
    console.error('[Create Job Error]', error);

    res.status(500).json({
      success: false,
      message: 'Failed to create job',
    });
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Admin
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    const {
      title,
      company,
      location,
      description,
      employmentType,
      experienceLevel,
      salaryRange,
      requiredSkills,
      applicationDeadline,
    } = req.body;

    job.title = title ?? job.title;
    job.company = company ?? job.company;
    job.location = location ?? job.location;
    job.description = description ?? job.description;
    job.employmentType = employmentType ?? job.employmentType;
    job.experienceLevel = experienceLevel ?? job.experienceLevel;
    job.salaryRange = salaryRange ?? job.salaryRange;
    job.requiredSkills = Array.isArray(requiredSkills)
      ? requiredSkills
      : job.requiredSkills;
    job.applicationDeadline =
      applicationDeadline ?? job.applicationDeadline;

    const updatedJob = await job.save();

    res.status(200).json({
      success: true,
      message: 'Job updated successfully',
      data: updatedJob,
    });
  } catch (error) {
    console.error('[Update Job Error]', error);

    res.status(500).json({
      success: false,
      message: 'Failed to update job',
    });
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Admin
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Job deleted successfully',
    });
  } catch (error) {
    console.error('[Delete Job Error]', error);

    res.status(500).json({
      success: false,
      message: 'Failed to delete job',
    });
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
};