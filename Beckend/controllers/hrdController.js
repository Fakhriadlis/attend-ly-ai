const { Attendance, User, Permit } = require('../models');

class HrdController {

    static async getTodayMonitoring(req, res, next) {
        try {
            const today = new Date().toISOString().split('T')[0];

            const employees = await User.findAll({
                where: { role: 'karyawan' },
                attributes: ['id', 'name', 'email', 'role'],
                include: [
                    {
                        model: Attendance,
                        as: 'attendances',
                        where: { date: today },
                        required: false 
                    }
                ],
                order: [['name', 'ASC']]
            });

            res.status(200).json({
                message: "Data monitoring kehadiran hari ini berhasil diambil.",
                data: employees
            });
        } catch (error) {
            next(error);
        }
    }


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
                order: [['date', 'DESC'], ['clockIn', 'DESC']]
            });
            res.status(200).json({ message: "Data kehadiran berhasil diambil.", data: attendanceRecords });
        } catch (error) {
            next(error);
        }
    }

    static async getAttendanceById(req, res, next){
        try {
            const { id } = req.params;
            const attendance = await Attendance.findByPk(id, {
                include: [
                    {
                        model: User,
                        as: 'user',
                        attributes: ['id', 'name', 'email', 'role']
                    }
                ]
            });

            if (!attendance) throw { name: "NotFound", message: "Data tidak ditemukan" };
            
            res.status(200).json({ message: "Detail", data: attendance });
        } catch (error) {
            next(error);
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
                    if (sentiment.includes('positif') || sentiment.includes('positive')) sentimentStats.positif++;
                    else if (sentiment.includes('negatif') || sentiment.includes('stres') || sentiment.includes('negative')) sentimentStats.negatif++;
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

            if (user.role.toLowerCase() === 'hrd') {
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

    static async getAllPermits(req, res, next) {
        try {
            const permits = await Permit.findAll({
                include: [
                    {
                        model: User,
                        as: 'user',
                        attributes: ['id', 'name', 'email', 'leaveQuota']
                    }
                ],
                order: [['createdAt', 'DESC']]
            });

            res.status(200).json({
                message: "Daftar pengajuan permohonan berhasil diambil.",
                data: permits
            });
        } catch (error) {
            next(error);
        }
    }

static async updatePermitStatus(req, res, next) {
    try {
    
        const targetId = req.params.id || req.params.permitId;
        const { status } = req.body; 

        if (!status) {
            throw { name: "BadRequest", message: "Status persetujuan wajib dikirim." };
        }

        const normalizedStatus = status.toLowerCase();

        const permit = await Permit.findByPk(targetId);
        if (!permit) {
            throw { name: "NotFound", message: "Pengajuan tidak ditemukan." };
        }

        if (permit.status !== 'pending') {
            throw { name: "BadRequest", message: "Pengajuan ini sudah diproses sebelumnya." };
        }

   
        if (permit.permitType === 'cuti' && normalizedStatus === 'approved') {
            const user = await User.findByPk(permit.userId);
            if (!user) {
                throw { name: "NotFound", message: "Karyawan pemilik pengajuan tidak ditemukan." };
            }
            
            const start = new Date(permit.startDate);
            const end = new Date(permit.endDate);
            const daysRequested = Math.ceil((end - start) / (1000 * 3600 * 24)) + 1;

            if (user.leaveQuota < daysRequested) {
                throw { 
                    name: "BadRequest", 
                    message: `Kuota cuti karyawan (${user.leaveQuota} hari) tidak mencukupi untuk menyetujui ${daysRequested} hari.` 
                };
            }

         
            await user.decrement('leaveQuota', { by: daysRequested });
        }

        await permit.update({ 
            status: normalizedStatus,
            reviewedBy: req.user?.id || null
        });

   
        if (req.io) {
            req.io.to(`user_${permit.userId}`).emit('permit_status_updated', {
                permitId: permit.id,
                permitType: permit.permitType,
                status: normalizedStatus,
                message: `Pengajuan ${permit.permitType.toUpperCase()} Anda telah di-${normalizedStatus.toUpperCase()} oleh HRD.`
            });
        }

        res.status(200).json({
            message: `Pengajuan berhasil di-update menjadi ${normalizedStatus.toUpperCase()}.`,
            data: permit
        });

    } catch (error) {
        next(error);
    }
}
}

module.exports = HrdController;