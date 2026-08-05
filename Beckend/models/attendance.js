'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Attendance extends Model {
    static associate(models) {
     
      Attendance.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }

  Attendance.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: { msg: 'User ID wajib diisi.' }
      }
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        notNull: { msg: 'Tanggal absensi wajib diisi.' },
        isDate: { msg: 'Format tanggal tidak valid.' }
      }
    },
    clockIn: {
      type: DataTypes.TIME,
      allowNull: false,
      validate: {
        notNull: { msg: 'Jam masuk wajib diisi.' }
      }
    },
    clockOut: {
      type: DataTypes.TIME,
      allowNull: true 
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: false,
      validate: {
        notNull: { msg: 'Koordinat Latitude wajib direkam.' }
      }
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: false,
      validate: {
        notNull: { msg: 'Koordinat Longitude wajib direkam.' }
      }
    },
    formattedAddress: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Alamat lokasi tidak boleh kosong.' }
      }
    },
    dailyFeedback: {
      type: DataTypes.TEXT,
      allowNull: true 
    },
    aiSentiment: {
      type: DataTypes.STRING,
      allowNull: true
    },
    aiSummary: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Attendance',
  });

  return Attendance;
};