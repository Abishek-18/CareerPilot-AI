const express = require('express');

const {
  applyForJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus,
} = require('../controllers/applicationController');

const {
  protect,
  authorize,
} = require('../middleware/authMiddleware');

const router = express.Router();

// ==========================================
// Candidate Routes
// ==========================================

// Apply for a job
router.post(
  '/job/:jobId',
  protect,
  applyForJob
);

// Get logged-in candidate's applications
router.get(
  '/my',
  protect,
  getMyApplications
);

// ==========================================
// Admin Routes
// ==========================================

// Get all applications
router.get(
  '/',
  protect,
  authorize('admin'),
  getAllApplications
);

// Update application status
router.patch(
  '/:id/status',
  protect,
  authorize('admin'),
  updateApplicationStatus
);

module.exports = router;