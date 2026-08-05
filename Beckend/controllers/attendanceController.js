const { Attendance, User, Permit } = require('../models');
const analyzeDailyFeedback = require('../helpers/gemini');
const { where } = require('sequelize');
const { isColString } = require('sequelize/lib/utils');
class AttendanceController {
    static async clockIn(req, res, next) {
        try {
            const { id: userId } = req.user;
            const { latitude, longitude, formattedAddress } = req.body;  

            if (!latitude || !longitude || !formattedAddress)  throw { name: "BadRequest", message: "Koordinat lokasi dan alamat wajib dikirim." };

            const today = new Date().toISOString().split('T')[0];

            const alreadyClockedIn = await Attendance.findOne({ where: { userId, date: today } });

            if (alreadyClockedIn) {
                throw { name: "BadRequest", message: "Anda sudah melakukan clock-in hari ini." };
            }

            const now = new Date();
            const clockInTime = now.toTimeString().split(' ')[0];
            const newAttendance = await Attendance.create({
                userId,
                date: today,
                clockIn: clockInTime,
                latitude,
                longitude,
                formattedAddress
            });

            res.status(201).json({ message: "Clock-in berhasil.", data: newAttendance });
       }catch (error) {
            next(error);
        }
    }
    static async clockOut(req, res, next) {
        try {
            const { id: userId } = req.user;
            const { dailyFeedback } = req.body;

            if (!dailyFeedback) throw { name: "BadRequest", message: "Feedback harian wajib dikirim." };
            const today = new Date().toISOString().split('T')[0];

            const attendanceRecord = await Attendance.findOne({ where: { userId, date: today } });

            if (!attendanceRecord) throw { name: "BadRequest", message: "Anda belum melakukan clock-in hari ini." };

            if (attendanceRecord.clockOut) throw { name: "BadRequest", message: "Anda sudah melakukan clock-out hari ini." };

            const aiAnalysis = await analyzeDailyFeedback(dailyFeedback);

            const now = new Date();
            const clockOutTime = now.toTimeString().split(' ')[0];

            const updatedAttendance = await attendanceRecord.update({ 
                clockOut: clockOutTime, 
                dailyFeedback: dailyFeedback,
                aiSentiment: aiAnalysis.sentiment,
                aiSummary: aiAnalysis.summary
             });

            res.status(200).json({ message: "Clock-out berhasil.", data: updatedAttendance, aiAnalysis: aiAnalysis });
        } catch (error) {
            next(error);
        }
    }
   
    static async getAttendanceByUser(req, res, next) {
    try {
        const { id: userId } = req.user;
        
   
        const permits = await Permit.findAll({ 
            where: { userId }, 
            order: [['createdAt', 'DESC']] 
        });

        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');

        res.status(200).json({ 
            message: "Data pengajuan izin berhasil diambil.", 
            data: permits 
        });
    } catch (error) {
        next(error);
    }
}

    static async getTodayAttendance(req, res, next){
        try {
            const { id: userId } = req.user;

            const today = new Date().toISOString().split('T')[0]

            const attendance  = await Attendance.findOne({
                where: {userId, date: today }

            })

            if(!attendance) {
                return res.status(200).json({
                    message: "Belum melakukan absen hari ini",
                    status: "NOT_CHECKED_IN",
                    data: null
                })
            }

            let status = "CHECKED_IN";
            if(attendance.clockOut){
                status = "COMPLETED"
            }  
            
            res.status(200).json({
                    message: "Status absensi  hari ini berhasil di muat.",
                    status: status,
                    data: attendance
            })
            
        } catch (error) {
            console.log(error);
            next(error)
            
        }
    }
    
static async createPermit(req, res, next) {
    try {
        const { id: userId } = req.user;
        const { permitType, startDate, endDate, reason, attachmentUrl } = req.body;

        const type = permitType?.toLowerCase();
        const validTypes = ['sakit', 'izin', 'cuti'];
        
        if (!type || !validTypes.includes(type)) {
            throw { name: "BadRequest", message: "Tipe izin harus berupa sakit, izin, atau cuti." };
        }

        if (!startDate || !endDate || !reason) {
            throw { name: "BadRequest", message: "Tanggal mulai, tanggal selesai, dan alasan wajib diisi." };
        }

        const user = await User.findByPk(userId);
        if (!user) {
            throw { name: "NotFound", message: "User tidak ditemukan." };
        }

  
        if (type === 'cuti') {
            const start = new Date(startDate);
            const end = new Date(endDate);
            const daysRequested = Math.ceil((end - start) / (1000 * 3600 * 24)) + 1;

            if (daysRequested <= 0) {
                throw { name: "BadRequest", message: "Tanggal selesai tidak boleh sebelum tanggal mulai." };
            }

            
            if (user.leaveQuota < daysRequested) {
                throw { 
                    name: "BadRequest", 
                    message: `Sisa kuota cuti Anda (${user.leaveQuota} hari) tidak mencukupi untuk pengajuan ${daysRequested} hari.` 
                };
            }
         
        }

       
        const newPermit = await Permit.create({
            userId,
            permitType: type,
            startDate,
            endDate,
            reason,
            attachmentUrl: attachmentUrl || null,
            status: 'pending'
        });

        res.status(201).json({
            message: `Pengajuan ${type.toUpperCase()} berhasil dikirim. Menunggu persetujuan Admin/HRD.`,
            remainingLeaveQuota: user.leaveQuota,
            data: newPermit
        });

    } catch (error) {
        next(error);
    }
}

   static async getUserPermits(req, res, next) {
    try {
      const { id: userId } = req.user;
      
      const permits = await Permit.findAll({
        where: { userId },
        order: [['createdAt', 'DESC']]
      });

    
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');

      res.status(200).json({
        message: "Data pengajuan izin berhasil diambil.",
        data: permits
      });
    } catch (error) {
      next(error);
    }
}
}

module.exports = AttendanceController;