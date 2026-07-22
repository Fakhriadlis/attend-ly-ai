const { Attendance, User } = require('../models');

class HrdController {
    static async getAllAttendance(req, res, next) {
        try {
            const attendanceRecords = await Attendance.findAll({
                include: [
                    {
                        model: User,
                        as: 'user',
                        attributes: ['name', 'email']
                    }
                ],
                    order: [['date', 'DESC'], ['clockIn', 'DESC']
            ]
            });
            res.status(200).json({ message: "Data kehadiran berhasil diambil.", data: attendanceRecords });
        } catch (error) {
            next(error);
        }
    }

    static async getAttendanceById(req, res, next){
        try {
            const { id } = req.params
            const attendance = await Attendance.findByPk(id, {
                                                            include: [
                                                                {
                                                                    model: User,
                                                                    as: 'user',
                                                                    attributes: ['id', 'name', 'email', 'role']
                                                                }
                                                            ]
                                                        })

            if(!attendance) throw { name: "NotFound", message: "Data tidak ditemukan"}
            
            res.status(200).json({message: "Detail", data: attendance})
        } catch (error) {
            next(error)
        }
    }

    static async getDashboardStats(req, res, next) {
        try {
            const today = new Date().toISOString().split('T')[0];

            const totalEmployees = await User.count({
                where: { role: 'karyawan' }
            });

      
            const todayAttendances = await Attendance.findAll({
                where: { date: today }
            });

            const todayPresent = todayAttendances.length;

        
            const sentimentStats = {
                positif: 0,
                netral: 0,
                negatif: 0
            };

            todayAttendances.forEach(att => {
                if (att.aiSentiment) {
                    const sentiment = att.aiSentiment.toLowerCase();
                    if (sentiment.includes('positif')) sentimentStats.positif++;
                    else if (sentiment.includes('negatif') || sentiment.includes('stres')) sentimentStats.negatif++;
                    else sentimentStats.netral++;
                }
            });

            res.status(200).json({
                message: "Statistik dashboard HRD berhasil diambil.",
                data: {
                    totalEmployees,
                    todayPresent,
                    todayAbsent: totalEmployees - todayPresent,
                    sentimentStats
                }
            });
        } catch (error) {
            next(error);
        }
    }

    static async getEmployees(req, res, next) {
    try {
      const employees = await User.findAll({
        where: { role: 'karyawan' },
        attributes: { exclude: ['password'] },
        order: [['createdAt', 'DESC']]
      });

      res.status(200).json({
        message: "Daftar karyawan berhasil diambil.",
        data: employees
      });
    } catch (error) {
      next(error);
    }
  }


  static async deleteEmployee(req, res, next) {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);

      if (!user) {
        throw { name: "NotFound", message: "Karyawan tidak ditemukan." };
      }


      if (user.role === 'hrd') {
        throw { name: "Forbidden", message: "Tidak dapat menghapus akun HRD." };
      }

      await user.destroy();

      res.status(200).json({
        message: `Akun karyawan ${user.name} berhasil dihapus.`
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = HrdController;