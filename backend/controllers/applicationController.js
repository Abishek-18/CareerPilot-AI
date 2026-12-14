const Application = require('../models/Application');
const Job = require('../models/Job');

// ==========================================
// Apply for a Job
// POST /api/applications/job/:jobId
// ==========================================
const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check job exists
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    // Check duplicate application
    const existingApplication =
      await Application.findOne({
        job: jobId,
        candidate: req.user._id,
      });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job',
      });
    }

    // Create application
    const application = await Application.create({
      job: jobId,
      candidate: req.user._id,
      status: 'Applied',
    });

    const populatedApplication =
      await Application.findById(application._id)
        .populate(
          'job',
          'title company location employmentType salaryRange'
        )
        .populate(
          'candidate',
          'name email'
        );

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: populatedApplication,
    });
  } catch (error) {
    console.error('[Apply Job Error]', error);

    res.status(500).json({
      success: false,
      message: 'Failed to submit application',
    });
  }
};

// ==========================================
// Get My Applications
// GET /api/applications/my
// ==========================================
const getMyApplications = async (req, res) => {
  try {
    const applications =
      await Application.find({
        candidate: req.user._id,
      })
        .populate(
          'job',
          'title company location employmentType salaryRange'
        )
        .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error(
      '[Get My Applications Error]',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Failed to fetch applications',
    });
  }
};

// ==========================================
// Get All Applications
// GET /api/applications
// Admin only
// ==========================================
const getAllApplications = async (req, res) => {
  try {
    const applications =
      await Application.find()
        .populate(
          'job',
          'title company location employmentType'
        )
        .populate(
          'candidate',
          'name email phone'
        )
        .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error(
      '[Get All Applications Error]',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Failed to fetch applications',
    });
  }
};

// ==========================================
// Update Application Status
// PATCH /api/applications/:id/status
// Admin only
// ==========================================
const updateApplicationStatus = async (
  req,
  res
) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      'Applied',
      'Shortlisted',
      'Interview',
      'Rejected',
      'Selected',
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application status',
      });
    }

    const application =
      await Application.findById(
        req.params.id
      );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found',
      });
    }

    application.status = status;

    await application.save();

    const updatedApplication =
      await Application.findById(
        application._id
      )
        .populate(
          'job',
          'title company location'
        )
        .populate(
          'candidate',
          'name email phone'
        );

    res.status(200).json({
      success: true,
      message: 'Application status updated',
      data: updatedApplication,
    });
  } catch (error) {
    console.error(
      '[Update Application Status Error]',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Failed to update application status',
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus,
};