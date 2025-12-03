const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ProjectTechnology = sequelize.define('ProjectTechnology', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  project_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  technology_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'project_technologies',
  timestamps: true,
  updatedAt: false
});

module.exports = ProjectTechnology;
