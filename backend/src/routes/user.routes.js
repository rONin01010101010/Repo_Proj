const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

// All routes require authentication
router.use(authenticateToken);

/**
 * @route   GET /api/users
 * @desc    Get all users (Admin only)
 * @access  Admin
 */
router.get('/', authorizeRoles('admin'), userController.getAllUsers);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Private (own profile) or Admin
 */
router.get('/:id', userController.getUserById);

/**
 * @route   PATCH /api/users/:id
 * @desc    Update user profile
 * @access  Private (own profile) or Admin
 */
router.patch('/:id', userController.updateUser);

/**
 * @route   PATCH /api/users/:id/password
 * @desc    Update user password
 * @access  Private (own password only)
 */
router.patch('/:id/password', userController.updatePassword);

/**
 * @route   PATCH /api/users/:id/role
 * @desc    Update user role
 * @access  Admin
 */
router.patch('/:id/role', authorizeRoles('admin'), userController.updateUserRole);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Admin
 */
router.delete('/:id', authorizeRoles('admin'), userController.deleteUser);

/**
 * @route   GET /api/users/:id/stats
 * @desc    Get user statistics
 * @access  Private (own stats) or Admin
 */
router.get('/:id/stats', userController.getUserStats);

module.exports = router;
