'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class TodoList extends Model {
    static associate(models) {
      TodoList.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }

  TodoList.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    todoistTaskId: {
      type: DataTypes.STRING,
      allowNull: false 
    },
    taskName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    isCompleted: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    syncDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'TodoList',
  });

  return TodoList;
};