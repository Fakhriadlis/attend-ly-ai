'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MonthlyAiAnalytic extends Model {
    static associate(models) {
      MonthlyAiAnalytic.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }

  MonthlyAiAnalytic.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    periodMonth: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 12
      }
    },
    periodYear: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    burnoutRisk: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      allowNull: false
    },
    aiSummaryReport: {
      type: DataTypes.TEXT,
      allowNull: false 
    }
  }, {
    sequelize,
    modelName: 'MonthlyAiAnalytic',
  });

  return MonthlyAiAnalytic;
};