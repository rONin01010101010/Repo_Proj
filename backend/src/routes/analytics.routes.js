const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

// All analytics routes require authentication
router.use(authenticateToken);

/**
 * @route   GET /api/analytics/overview
 * @desc    Get dashboard overview statistics
 * @access  Admin, Supervisor
 */
router.get('/overview', authorizeRoles('admin', 'supervisor'), analyticsController.getOverview);

/**
 * @route   GET /api/analytics/projects-by-faculty
 * @desc    Get projects grouped by faculty
 * @access  Admin, Supervisor
 */
router.get('/projects-by-faculty', authorizeRoles('admin', 'supervisor'), analyticsController.getProjectsByFaculty);

/**
 * @route   GET /api/analytics/projects-by-category
 * @desc    Get projects grouped by category
 * @access  Admin, Supervisor
 */
router.get('/projects-by-category', authorizeRoles('admin', 'supervisor'), analyticsController.getProjectsByCategory);

/**
 * @route   GET /api/analytics/trending-technologies
 * @desc    Get most used technologies
 * @access  Admin, Supervisor
 */
router.get('/trending-technologies', authorizeRoles('admin', 'supervisor'), analyticsController.getTrendingTechnologies);

/**
 * @route   GET /api/analytics/top-innovators
 * @desc    Get users with most approved projects
 * @access  Admin, Supervisor
 */
router.get('/top-innovators', authorizeRoles('admin', 'supervisor'), analyticsController.getTopInnovators);

/**
 * @route   GET /api/analytics/projects-timeline
 * @desc    Get projects by month
 * @access  Admin, Supervisor
 */
router.get('/projects-timeline', authorizeRoles('admin', 'supervisor'), analyticsController.getProjectsTimeline);

/**
 * @route   GET /api/analytics/faculty/:facultyId
 * @desc    Get faculty-specific analytics
 * @access  Admin, Supervisor
 */
router.get('/faculty/:facultyId', authorizeRoles('admin', 'supervisor'), analyticsController.getFacultyAnalytics);

/**
 * @route   GET /api/analytics/recent-activity
 * @desc    Get recent activity feed
 * @access  Admin, Supervisor
 */
router.get('/recent-activity', authorizeRoles('admin', 'supervisor'), analyticsController.getRecentActivity);

module.exports = router;
