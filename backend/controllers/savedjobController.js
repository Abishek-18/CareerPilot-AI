
const User = require('../models/User');
const Job = require('../models/Job');

// Save a job
const saveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: 'Job not found',
      });
    }

    const user = await User.findById(req.user.id);

    const alreadySaved = user.savedJobs.some(
      (id) => id.toString() === jobId
    );

    if (alreadySaved) {
      return res.status(400).json({
        message: 'Job already saved',
      });
    }

    user.savedJobs.push(jobId);
    await user.save();

    res.status(200).json({
      message: 'Job saved successfully',
      saved: true,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Failed to save job',
    });
  }
};

// Remove saved job
const removeSavedJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const user = await User.findById(req.user.id);

    user.savedJobs = user.savedJobs.filter(
      (id) => id.toString() !== jobId
    );

    await user.save();

    res.status(200).json({
      message: 'Job removed from saved jobs',
      saved: false,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Failed to remove saved job',
    });
  }
};

// Get all saved jobs
const getSavedJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('savedJobs');

    res.status(200).json({
      success: true,
      data: user.savedJobs || [],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Failed to fetch saved jobs',
    });
  }
};

module.exports = {
  saveJob,
  removeSavedJob,
  getSavedJobs,
};