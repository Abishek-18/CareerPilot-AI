const express = require('express');

const {
  getProfile,
  updateProfile,
  uploadProfileImage,
  deleteProfileImage,
} = require('../controllers/profileController');

const {
  protect,
} = require('../middleware/authMiddleware');

const uploadProfile =
  require('../middleware/profileImageUpload');

const router = express.Router();

router.get(
  '/',
  protect,
  getProfile
);

router.put(
  '/',
  protect,
  updateProfile
);

router.post(
  '/image',
  protect,
  uploadProfile.single('profileImage'),
  uploadProfileImage
);

router.delete(
  '/image',
  protect,
  deleteProfileImage
);

module.exports = router;