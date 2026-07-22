const { Attendance } = require('../models');
const analyzeDailyFeedback = require('../helpers/gemini');
const { where } = require('sequelize');
const { isColString } = require('sequelize/lib/utils');
class AttendanceController {
    static async clockIn(req, res, next) {
        try {
            const { userId } = req.loginInfo;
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
            const { userId } = req.loginInfo;
            const { dailyFeedback } = req.body;

            if (!dailyFeedback) throw { name: "BadRequest", message: "Feedback harian wajib dikirim." };
            const today = new Date().toISOString().split('T')[0];

            const attendanceRecord = await Attendance.findOne({ where: { userId, date: today } });

            if (!attendanceRecord) throw { name: "BadRequest", message: "Anda belum melakukan clock-in hari ini." };

            if (attendanceRecord.clockOut) throw { name: "BadRequest", message: "Anda sudah melakukan clock-out hari ini." };

            const aiAnalysis = await analyzeDailyFeedback(dailyFeedback);

            const now = new Date();
            const clockOutTime = now.toTimeString().split(' ')[0];

            await attendanceRecord.update({ 
                clockOut: clockOutTime, 
                dailyFeedback: dailyFeedback,
                aiSentiment: aiAnalysis.sentiment,
                aiSummary: aiAnalysis.summary
             });

            res.status(200).json({ message: "Clock-out berhasil.", data: attendanceRecord, aiAnalysis: aiAnalysis });
        } catch (error) {
            next(error);
        }
    }
    static async getAttendanceByUser(req, res, next) {
        try {
            const { userId } = req.loginInfo;
            const attendanceRecords = await Attendance.findAll({ where: { userId }, order: [['date', 'DESC']] });
            res.status(200).json({ message: "Data kehadiran berhasil diambil.", data: attendanceRecords });
        } catch (error) {
            next(error);
        }
    }

    static async getTodayAttendance(req, res, next){
        try {
            const { userId } = req.loginInfo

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
}

module.exports = AttendanceController;