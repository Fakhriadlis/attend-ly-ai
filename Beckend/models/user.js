'use strict';
const {hashPassword} = require('../helpers/bcrypt');
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.hasMany(models.Attendance, { foreignKey: 'userId', as: 'attendances' });
      User.hasMany(models.Permit, { foreignKey: 'userId', as: 'permits' });
      User.hasMany(models.TodoList, { foreignKey: 'userId', as: 'todolists' });
      User.hasMany(models.MonthlyAiAnalytic, { foreignKey: 'userId', as: 'AiAnalytics' });
      User.hasMany(models.Permit, { foreignKey: "reviewedBy", as: "reviewedPermits" });
    }
  }
  User.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Name is required.' }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: 'email is required' },
        notEmpty: { msg: 'email is required' }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'password is required' }
      }
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'karyawan',
      validate: {
        isIn: {
          args: [['karyawan', 'hrd']],
          msg: 'Role harus berupa karyawan atau hrd.'
        },
      }
    
    },
    leaveQuota: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 12,
        validate: {
          min: {
            args: [0],
            msg: 'Kuota cuti tidak boleh kurang dari 0.',
          },
        },
      },
    

}, {
    sequelize,
    modelName: 'User',
  });
  User.beforeCreate((user) => {
    return user.password = hashPassword(user.password)
  })
  return User;
};