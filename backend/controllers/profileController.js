const fs = require('fs');
const path = require('path');
const User = require('../models/User');

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(
      req.user._id
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('[Get Profile Error]', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile',
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const {
      name,
      skills,
      education,
      experience,
    } = req.body;

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (name !== undefined) {
      user.name = name;
    }

    if (skills !== undefined) {
      user.skills = skills;
    }

    if (education !== undefined) {
      user.education = education;
    }

    if (experience !== undefined) {
      user.experience = experience;
    }

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        skills: updatedUser.skills,
        education: updatedUser.education,
        experience: updatedUser.experience,
        profileImage: updatedUser.profileImage,
        resume: updatedUser.resume,
      },
    });
  } catch (error) {
    console.error(
      '[Update Profile Error]',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
    });
  }
};

// Upload profile image
const uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select an image',
      });
    }

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Delete old image
    if (user.profileImage) {
      const oldImagePath = path.join(
        __dirname,
        '../uploads/profile-images',
        path.basename(user.profileImage)
      );

      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    user.profileImage =
      `/uploads/profile-images/${req.file.filename}`;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile image uploaded successfully',
      profileImage: user.profileImage,
    });
  } catch (error) {
    console.error(
      '[Upload Profile Image Error]',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Failed to upload profile image',
    });
  }
};

// Delete profile image
const deleteProfileImage = async (req, res) => {
  try {
    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (user.profileImage) {
      const imagePath = path.join(
        __dirname,
        '../uploads/profile-images',
        path.basename(user.profileImage)
      );

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    user.profileImage = '';

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile image deleted successfully',
    });
  } catch (error) {
    console.error(
      '[Delete Profile Image Error]',
      error
    );

    res.status(500).json({
      success: false,
      message: 'Failed to delete profile image',
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfileImage,
  deleteProfileImage,
};