const { User } = require('../models');
const { signToken } = require('../helpers/jwt');
const { compare, hashPassword } = require('../helpers/bcrypt');

class AuthController {
    static async Register(req, res, next) {
        try {
            const { name, email, password } = req.body;
            const newUser = await User.create({ name, email, password });
            
            res.status(201).json({
                message: "Berhasil membuat akun",
                data: { id: newUser.id, email: newUser.email }
            });
        } catch (error) {
            next(error);
        }
    }

    static async Login(req, res, next) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                throw { name: 'InvalidInput', message: 'Email dan password wajib diisi' };
            }

            const user = await User.findOne({ where: { email } });

            if (!user) {
                throw { name: 'InvalidUser', message: 'Invalid email or password' };
            }

            const isPasswordValid = compare(password, user.password);

            if (!isPasswordValid) {
                throw { name: 'InvalidUser', message: 'Invalid email or password' };
            }

            const payload = { id: user.id, name: user.name, email: user.email, role: user.role };
            const access_token = signToken(payload);

            res.status(200).json({ 
                access_token,
                role: user.role,
                name: user.name
            });
        } catch (error) {
            next(error);
        }
    }

    static async getProfile(req, res, next) {
        try {
           
            const userId = req.user.id; 

            const user = await User.findByPk(userId, {
                attributes: ['id', 'name', 'email', 'role', 'leaveQuota']
            });

            if (!user) throw { name: "NotFound", message: "User Tidak ditemukan" };

            res.status(200).json({
                message: "Profil pengguna berhasil diambil",
                data: user
            });
        } catch (error) {
            next(error);
        }
    }

    static async resetPasswordDirect(req, res, next) {
    try {
        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            throw { name: 'InvalidInput', message: 'Email dan Password baru wajib diisi' };
        }

        const user = await User.findOne({ where: { email } });

        if (!user) {
            throw { name: 'NotFound', message: 'Email tidak terdaftar dalam sistem' };
        }

       
        const hashedPassword = hashPassword(newPassword); 

        await user.update({
            password: hashedPassword
        });

        res.status(200).json({
            message: 'Password berhasil diperbarui. Silakan login kembali.'
        });
    } catch (error) {
        next(error);
    }
}
}

module.exports = AuthController;