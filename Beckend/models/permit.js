'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Permit extends Model {
    static associate(models) {

      Permit.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
     
      Permit.belongsTo(models.User, { foreignKey: 'reviewedBy', as: 'reviewer' });
    }
  }

  Permit.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    permitType: {
      type: DataTypes.ENUM('sakit', 'izin', 'cuti'),
      allowNull: false,
      validate: {
        isIn: {
          args: [['sakit', 'izin', 'cuti']],
          msg: 'Tipe izin harus berupa sakit atau izin.'
        }
      }
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notNull: { msg: 'Tanggal mulai wajib diisi.' }
      }
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notNull: { msg: 'Tanggal selesai wajib diisi.' }
      }
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Alasan pengajuan wajib diisi.' }
      }
    },
    attachmentUrl: {
      type: DataTypes.STRING,
      allowNull: true 
    },
    aiAnalysis: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    aiRecommendation: {
      type: DataTypes.ENUM('approve', 'need_review'),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      allowNull: false,
      defaultValue: 'pending'
    },
    reviewedBy: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Permit',
  });

  return Permit;
};