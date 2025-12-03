const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Technology = sequelize.define('Technology', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  category: {
    type: DataTypes.STRING(50),
    allowNull: true
  },
  usage_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'technologies',
  timestamps: true,
  updatedAt: false
});

module.exports = Technology;
