const { User } = require('../models');
const { signToken } = require('../helpers/jwt');
const { compare } = require('../helpers/bcrypt');

class AuthController {
    static async Register(req, res, next) {
        try {
            const { name, email, password } = req.body;
            const newUser = await User.create({ name, email, password });
            res.status(201).json("berhasil membuat akun");
        } catch (error) {
            next(error);
        }
    }

    static async Login(req, res, next) {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ where: { email } });

            if(!user) throw new Error('Invalid email or password');

            const isPasswordValid = compare(password, user.password);

            if(!isPasswordValid) throw new Error('Invalid email or password');

            const payload = { id: user.id, name: user.name, email: user.email, role: user.role };
            const access_token = signToken(payload);

            res.status(200).json({ access_token });
        } catch (error) {
            next(error);
        }
    }

    static async getProfile(req, res, next){
        try {
            const { userId } = req.loginInfo;

            const user = await User.findByPk(userId, {
                attributes: { exclude: ['password'] }
            })

            if(!user) throw { name: "NotFound", message: "User Tidak ditemukan" }

            res.status(200).json({
                message: "Profil pengguna berhasil di ambil",
                data: user
            })
        } catch (error) {
            next (error)
        }
    }
}

module.exports = AuthController;