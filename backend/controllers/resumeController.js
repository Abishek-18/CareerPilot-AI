const fs = require('fs');
const path = require('path');
const User = require('../models/User');

// Upload / Replace Resume
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Please upload a PDF file',
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    // Delete old resume file
    if (user.resume?.fileName) {
      const oldFilePath = path.join(
        __dirname,
        '../uploads/resumes',
        user.resume.fileName
      );

      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    user.resume = {
      fileName: req.file.filename,
      fileUrl: `/uploads/resumes/${req.file.filename}`,
      uploadedAt: new Date(),
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Resume uploaded successfully',
      resume: user.resume,
    });
  } catch (error) {
    console.error('[Upload Resume Error]', error);

    res.status(500).json({
      success: false,
      error: 'Failed to upload resume',
    });
  }
};

// Get Resume
const getResume = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('resume');

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      resume: user.resume || null,
    });
  } catch (error) {
    console.error('[Get Resume Error]', error);

    res.status(500).json({
      success: false,
      error: 'Failed to fetch resume',
    });
  }
};

// Delete Resume
const deleteResume = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    if (user.resume?.fileName) {
      const filePath = path.join(
        __dirname,
        '../uploads/resumes',
        user.resume.fileName
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    user.resume = {
      fileName: '',
      fileUrl: '',
      uploadedAt: null,
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Resume deleted successfully',
    });
  } catch (error) {
    console.error('[Delete Resume Error]', error);

    res.status(500).json({
      success: false,
      error: 'Failed to delete resume',
    });
  }
};

module.exports = {
  uploadResume,
  getResume,
  deleteResume,
};