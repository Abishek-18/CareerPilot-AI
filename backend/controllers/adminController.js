const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

const getAnalytics = async (req, res) => {
  try {
    const [
      totalUsers,
      totalJobs,
      totalApplications,
      shortlisted,
      interviews,
      selected,
      rejected,
    ] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),

      Application.countDocuments({
        status: 'Shortlisted',
      }),

      Application.countDocuments({
        status: 'Interview',
      }),

      Application.countDocuments({
        status: 'Selected',
      }),

      Application.countDocuments({
        status: 'Rejected',
      }),
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalJobs,
        totalApplications,
        shortlisted,
        interviews,
        selected,
        rejected,
      },
    });
  } catch (error) {
    console.error('[Analytics Error]', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics',
    });
  }
};

module.exports = {
  getAnalytics,
};