const { verifyToken } = require('../helpers/jwt')
const { User } = require('../models')

const authentication = async (req, res, next) => {
    try {
        const { authorization } = req.headers

     
        if (!authorization || !authorization.startsWith('Bearer ')) {
            throw { name: "Unauthorized" }
        }

        const access_token = authorization.split(" ")[1]

  
        const payload = verifyToken(access_token)

        const user = await User.findOne({
            where: {
                email: payload.email
            }
        })

        if (!user) {
            throw { name: "Unauthorized" }
        }

        req.loginInfo = {
            userId: user.id,
            email: user.email,
            role: user.role
        }

        next()
    } catch (error) {
        console.log(error);
  
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return next({ name: "Unauthorized" });
        }
        
        next(error)
    }
}

module.exports = authentication