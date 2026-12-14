const express = require('express');

const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} = require('../controllers/jobController');

const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Candidate/Admin can view jobs
router.get('/', protect, getJobs);

// Admin can create jobs
router.post('/', protect, authorize('admin'), createJob);

// Get single job
router.get('/:id', protect, getJobById);

// Admin can update job
router.put('/:id', protect, authorize('admin'), updateJob);

// Admin can delete job
router.delete('/:id', protect, authorize('admin'), deleteJob);

module.exports = router;