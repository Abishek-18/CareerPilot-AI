const express = require('express');

const {
  saveJob,
  removeSavedJob,
  getSavedJobs,
} = require('../controllers/savedjobController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getSavedJobs);

router.post('/:jobId', protect, saveJob);

router.delete('/:jobId', protect, removeSavedJob);

module.exports = router;