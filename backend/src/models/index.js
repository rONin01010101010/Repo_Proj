const { sequelize } = require('../config/database');
const User = require('./User');
const Faculty = require('./Faculty');
const Category = require('./Category');
const Technology = require('./Technology');
const Project = require('./Project');
const ProjectTechnology = require('./ProjectTechnology');
const Comment = require('./Comment');

// Define Associations

// Faculty has many Users
Faculty.hasMany(User, {
  foreignKey: 'faculty_id',
  as: 'users'
});
User.belongsTo(Faculty, {
  foreignKey: 'faculty_id',
  as: 'faculty'
});

// Faculty has many Projects
Faculty.hasMany(Project, {
  foreignKey: 'faculty_id',
  as: 'projects'
});
Project.belongsTo(Faculty, {
  foreignKey: 'faculty_id',
  as: 'faculty'
});

// Category has many Projects
Category.hasMany(Project, {
  foreignKey: 'category_id',
  as: 'projects'
});
Project.belongsTo(Category, {
  foreignKey: 'category_id',
  as: 'category'
});

// User has many Projects (as owner)
User.hasMany(Project, {
  foreignKey: 'user_id',
  as: 'projects'
});
Project.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'owner'
});

// User can approve many Projects (as supervisor)
User.hasMany(Project, {
  foreignKey: 'approved_by',
  as: 'approvedProjects'
});
Project.belongsTo(User, {
  foreignKey: 'approved_by',
  as: 'approver'
});

// Project and Technology - Many to Many
Project.belongsToMany(Technology, {
  through: ProjectTechnology,
  foreignKey: 'project_id',
  otherKey: 'technology_id',
  as: 'technologies'
});
Technology.belongsToMany(Project, {
  through: ProjectTechnology,
  foreignKey: 'technology_id',
  otherKey: 'project_id',
  as: 'projects'
});

// Project has many Comments
Project.hasMany(Comment, {
  foreignKey: 'project_id',
  as: 'comments',
  onDelete: 'CASCADE'
});
Comment.belongsTo(Project, {
  foreignKey: 'project_id',
  as: 'project'
});

// User has many Comments
User.hasMany(Comment, {
  foreignKey: 'user_id',
  as: 'comments'
});
Comment.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// Sync database
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('✅ Database synchronized successfully.');
  } catch (error) {
    console.error('❌ Error synchronizing database:', error.message);
  }
};

module.exports = {
  sequelize,
  User,
  Faculty,
  Category,
  Technology,
  Project,
  ProjectTechnology,
  Comment,
  syncDatabase
};
