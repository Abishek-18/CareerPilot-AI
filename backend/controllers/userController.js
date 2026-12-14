const User = require('../models/User');

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
    });
  }
};

// Get single user
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user)
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user',
    });
  }
};

// Change user role
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!['seeker', 'admin'].includes(role))
      return res.status(400).json({
        success: false,
        message: 'Invalid role',
      });

    if (req.params.id === req.user._id.toString())
      return res.status(400).json({
        success: false,
        message: 'You cannot change your own role',
      });

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user)
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });

    res.json({
      success: true,
      message: 'Role updated',
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update role',
    });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString())
      return res.status(400).json({
        success: false,
        message: 'You cannot delete yourself',
      });

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user)
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });

    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete user',
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
};