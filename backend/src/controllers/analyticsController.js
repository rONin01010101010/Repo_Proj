const { User, Project, Faculty, Category, Technology, Comment, ProjectTechnology, sequelize } = require('../models');
const { Op } = require('sequelize');

/**
 * Get dashboard overview statistics
 */
exports.getOverview = async (req, res, next) => {
  try {
    // Total counts
    const totalUsers = await User.count();
    const totalProjects = await Project.count();
    const totalComments = await Comment.count();

    // Projects by status
    const approvedProjects = await Project.count({ where: { status: 'approved' } });
    const pendingProjects = await Project.count({ where: { status: 'pending' } });
    const rejectedProjects = await Project.count({ where: { status: 'rejected' } });

    // Users by role
    const students = await User.count({ where: { role: 'student' } });
    const supervisors = await User.count({ where: { role: 'supervisor' } });
    const admins = await User.count({ where: { role: 'admin' } });

    // Total views across all projects
    const viewsResult = await Project.findOne({
      attributes: [[sequelize.fn('SUM', sequelize.col('views')), 'totalViews']],
      raw: true
    });
    const totalViews = parseInt(viewsResult.totalViews) || 0;

    // Recent projects (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentProjects = await Project.count({
      where: {
        createdAt: { [Op.gte]: thirtyDaysAgo }
      }
    });

    res.json({
      success: true,
      data: {
        overview: {
          totalUsers,
          totalProjects,
          totalComments,
          totalViews,
          recentProjects
        },
        projectsByStatus: {
          approved: approvedProjects,
          pending: pendingProjects,
          rejected: rejectedProjects
        },
        usersByRole: {
          students,
          supervisors,
          admins
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get projects by faculty
 */
exports.getProjectsByFaculty = async (req, res, next) => {
  try {
    const projectsByFaculty = await Project.findAll({
      attributes: [
        'facultyId',
        [sequelize.fn('COUNT', sequelize.col('Project.id')), 'count']
      ],
      include: [{
        model: Faculty,
        as: 'faculty',
        attributes: ['name']
      }],
      group: ['facultyId', 'faculty.id'],
      raw: true
    });

    // Format response
    const formattedData = projectsByFaculty.map(item => ({
      facultyId: item.facultyId,
      facultyName: item['faculty.name'],
      count: parseInt(item.count)
    }));

    res.json({
      success: true,
      data: formattedData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get projects by category
 */
exports.getProjectsByCategory = async (req, res, next) => {
  try {
    const projectsByCategory = await Project.findAll({
      attributes: [
        'categoryId',
        [sequelize.fn('COUNT', sequelize.col('Project.id')), 'count']
      ],
      include: [{
        model: Category,
        as: 'category',
        attributes: ['name']
      }],
      group: ['categoryId', 'category.id'],
      raw: true
    });

    // Format response
    const formattedData = projectsByCategory.map(item => ({
      categoryId: item.categoryId,
      categoryName: item['category.name'],
      count: parseInt(item.count)
    }));

    res.json({
      success: true,
      data: formattedData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get trending technologies (most used)
 */
exports.getTrendingTechnologies = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const trendingTechs = await ProjectTechnology.findAll({
      attributes: [
        'technologyId',
        [sequelize.fn('COUNT', sequelize.col('projectId')), 'count']
      ],
      include: [{
        model: Technology,
        as: 'technology',
        attributes: ['name', 'category']
      }],
      group: ['technologyId', 'technology.id'],
      order: [[sequelize.literal('count'), 'DESC']],
      limit: parseInt(limit),
      raw: true
    });

    // Format response
    const formattedData = trendingTechs.map(item => ({
      technologyId: item.technologyId,
      name: item['technology.name'],
      category: item['technology.category'],
      projectCount: parseInt(item.count)
    }));

    res.json({
      success: true,
      data: formattedData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get top innovators (users with most approved projects)
 */
exports.getTopInnovators = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const topInnovators = await Project.findAll({
      attributes: [
        'userId',
        [sequelize.fn('COUNT', sequelize.col('Project.id')), 'projectCount'],
        [sequelize.fn('SUM', sequelize.col('views')), 'totalViews']
      ],
      where: { status: 'approved' },
      include: [{
        model: User,
        as: 'user',
        attributes: ['firstName', 'lastName', 'faculty', 'department']
      }],
      group: ['userId', 'user.id'],
      order: [[sequelize.literal('projectCount'), 'DESC']],
      limit: parseInt(limit),
      raw: true
    });

    // Format response
    const formattedData = topInnovators.map(item => ({
      userId: item.userId,
      firstName: item['user.firstName'],
      lastName: item['user.lastName'],
      faculty: item['user.faculty'],
      department: item['user.department'],
      projectCount: parseInt(item.projectCount),
      totalViews: parseInt(item.totalViews) || 0
    }));

    res.json({
      success: true,
      data: formattedData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get projects timeline (by month)
 */
exports.getProjectsTimeline = async (req, res, next) => {
  try {
    const { months = 12 } = req.query;

    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - parseInt(months));

    const timeline = await Project.findAll({
      attributes: [
        [sequelize.fn('DATE_FORMAT', sequelize.col('createdAt'), '%Y-%m'), 'month'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      where: {
        createdAt: { [Op.gte]: startDate }
      },
      group: [sequelize.fn('DATE_FORMAT', sequelize.col('createdAt'), '%Y-%m')],
      order: [[sequelize.fn('DATE_FORMAT', sequelize.col('createdAt'), '%Y-%m'), 'ASC']],
      raw: true
    });

    // Format response
    const formattedData = timeline.map(item => ({
      month: item.month,
      count: parseInt(item.count)
    }));

    res.json({
      success: true,
      data: formattedData
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get faculty-specific analytics (for faculty admins)
 */
exports.getFacultyAnalytics = async (req, res, next) => {
  try {
    const { facultyId } = req.params;

    // Verify faculty exists
    const faculty = await Faculty.findByPk(facultyId);
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    // Get total projects in faculty
    const totalProjects = await Project.count({ where: { facultyId } });

    // Projects by status
    const approvedProjects = await Project.count({
      where: { facultyId, status: 'approved' }
    });
    const pendingProjects = await Project.count({
      where: { facultyId, status: 'pending' }
    });

    // Total students in faculty
    const totalStudents = await User.count({
      where: { faculty: faculty.name, role: 'student' }
    });

    // Projects by category in this faculty
    const projectsByCategory = await Project.findAll({
      attributes: [
        'categoryId',
        [sequelize.fn('COUNT', sequelize.col('Project.id')), 'count']
      ],
      where: { facultyId },
      include: [{
        model: Category,
        as: 'category',
        attributes: ['name']
      }],
      group: ['categoryId', 'category.id'],
      raw: true
    });

    const categoryData = projectsByCategory.map(item => ({
      categoryName: item['category.name'],
      count: parseInt(item.count)
    }));

    res.json({
      success: true,
      data: {
        facultyName: faculty.name,
        overview: {
          totalProjects,
          approvedProjects,
          pendingProjects,
          totalStudents
        },
        projectsByCategory: categoryData
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get recent activity feed
 */
exports.getRecentActivity = async (req, res, next) => {
  try {
    const { limit = 20 } = req.query;

    // Get recent projects
    const recentProjects = await Project.findAll({
      attributes: ['id', 'title', 'status', 'createdAt'],
      include: [{
        model: User,
        as: 'user',
        attributes: ['firstName', 'lastName']
      }],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit) / 2,
      raw: true
    });

    // Get recent comments
    const recentComments = await Comment.findAll({
      attributes: ['id', 'content', 'createdAt'],
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['firstName', 'lastName']
        },
        {
          model: Project,
          as: 'project',
          attributes: ['title']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit) / 2,
      raw: true
    });

    // Combine and format activities
    const activities = [
      ...recentProjects.map(p => ({
        type: 'project',
        id: p.id,
        title: p.title,
        status: p.status,
        user: `${p['user.firstName']} ${p['user.lastName']}`,
        timestamp: p.createdAt
      })),
      ...recentComments.map(c => ({
        type: 'comment',
        id: c.id,
        content: c.content.substring(0, 100) + (c.content.length > 100 ? '...' : ''),
        project: c['project.title'],
        user: `${c['user.firstName']} ${c['user.lastName']}`,
        timestamp: c.createdAt
      }))
    ];

    // Sort by timestamp
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json({
      success: true,
      data: activities.slice(0, parseInt(limit))
    });
  } catch (error) {
    next(error);
  }
};
