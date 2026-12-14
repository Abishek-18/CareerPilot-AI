// const express = require('express');

// const {
//   getAllUsers,
//   getUserById,
//   updateUserRole,
//   deleteUser,
// } = require('../controllers/userController');

// const { protect, authorize } = require('../middleware/authMiddleware');

// const router = express.Router();

// router.get('/', protect, authorize('admin'), getAllUsers);

// router.get('/:id', protect, authorize('admin'), getUserById);

// router.patch('/:id/role', protect, authorize('admin'), updateUserRole);

// router.delete('/:id', protect, authorize('admin'), deleteUser);

// module.exports = router;

const express = require('express');

const {
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
} = require('../controllers/userController');

const {
  protect,
  authorize,
} = require('../middleware/authMiddleware');

const router = express.Router();

router.get(
  '/',
  protect,
  authorize('admin'),
  getAllUsers
);

router.get(
  '/:id',
  protect,
  authorize('admin'),
  getUserById
);

router.patch(
  '/:id/role',
  protect,
  authorize('admin'),
  updateUserRole
);

router.delete(
  '/:id',
  protect,
  authorize('admin'),
  deleteUser
);

module.exports = router;